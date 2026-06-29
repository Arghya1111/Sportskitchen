const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const authenticateUser = require('../middleware/auth');

// Generate a unique human-readable order ID
const generateOrderId = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `SK${y}${m}${d}${rand}`;
};

// Helper: fetch a full order with items + timeline
const getFullOrder = async (orderId) => {
  const { data: order, error: orderErr } = await supabase
    .from('orders')
    .select('*')
    .eq('id', orderId)
    .maybeSingle();

  if (orderErr || !order) return null;

  const { data: items } = await supabase
    .from('order_items')
    .select('*, meal:meals(id, name, image, price, macros)')
    .eq('order_id', orderId);

  const { data: timeline } = await supabase
    .from('order_timeline')
    .select('*')
    .eq('order_id', orderId)
    .order('created_at', { ascending: true });

  return { ...order, items: items || [], timeline: timeline || [] };
};

// POST /api/orders — place a new order
router.post('/', authenticateUser, async (req, res) => {
  try {
    const { items, deliveryAddress, paymentMethod, specialInstructions } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item' });
    }

    let totalAmount = 0;
    const nutritionSummary = { totalProtein: 0, totalCarbs: 0, totalFat: 0, totalCalories: 0 };
    const validatedItems = [];

    for (const item of items) {
      const { data: meal, error } = await supabase
        .from('meals')
        .select('id, name, price, availability, macros')
        .eq('id', item.mealId)
        .maybeSingle();

      if (error || !meal || !meal.availability) {
        return res.status(400).json({ error: `Meal ${meal?.name || item.mealId} is not available` });
      }

      const macros = meal.macros || {};
      totalAmount += meal.price * item.quantity;
      nutritionSummary.totalProtein  += (macros.protein  || 0) * item.quantity;
      nutritionSummary.totalCarbs    += (macros.carbs    || 0) * item.quantity;
      nutritionSummary.totalFat      += (macros.fat      || 0) * item.quantity;
      nutritionSummary.totalCalories += (macros.calories || 0) * item.quantity;

      validatedItems.push({
        meal_id: meal.id,
        quantity: item.quantity,
        price: meal.price,
        customizations: item.customizations || []
      });
    }

    // Insert order record
    const { data: order, error: orderErr } = await supabase
      .from('orders')
      .insert({
        order_id: generateOrderId(),
        user_id: req.userId,
        total_amount: totalAmount,
        delivery_address: deliveryAddress || {},
        payment_method: paymentMethod || 'cod',
        special_instructions: specialInstructions,
        nutrition_summary: nutritionSummary,
        estimated_delivery_time: new Date(Date.now() + 30 * 60 * 1000).toISOString()
      })
      .select()
      .single();

    if (orderErr) throw orderErr;

    // Insert order items
    await supabase.from('order_items').insert(
      validatedItems.map(item => ({ ...item, order_id: order.id }))
    );

    // Insert initial timeline entry
    await supabase.from('order_timeline').insert({
      order_id: order.id,
      status: 'pending',
      note: 'Order placed successfully'
    });

    const fullOrder = await getFullOrder(order.id);
    res.status(201).json({ message: 'Order placed successfully', order: fullOrder });
  } catch (error) {
    console.error('Create order error:', error.message);
    res.status(500).json({ error: 'Server error creating order' });
  }
});

// GET /api/orders/my-orders
router.get('/my-orders', authenticateUser, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;

    let query = supabase
      .from('orders')
      .select('*', { count: 'exact' })
      .eq('user_id', req.userId)
      .order('created_at', { ascending: false })
      .range(from, to);

    if (status) query = query.eq('status', status);

    const { data: orders, error, count } = await query;
    if (error) throw error;

    res.json({
      orders: orders || [],
      pagination: {
        current: pageNum,
        pages: Math.ceil((count || 0) / limitNum),
        total: count || 0
      }
    });
  } catch (error) {
    console.error('Get orders error:', error.message);
    res.status(500).json({ error: 'Server error fetching orders' });
  }
});

// GET /api/orders/:orderId
router.get('/:orderId', authenticateUser, async (req, res) => {
  try {
    const { data: order, error } = await supabase
      .from('orders')
      .select('id')
      .eq('order_id', req.params.orderId)
      .eq('user_id', req.userId)
      .maybeSingle();

    if (error) throw error;
    if (!order) return res.status(404).json({ error: 'Order not found' });

    const fullOrder = await getFullOrder(order.id);
    res.json({ order: fullOrder });
  } catch (error) {
    console.error('Get order error:', error.message);
    res.status(500).json({ error: 'Server error fetching order' });
  }
});

// PATCH /api/orders/:orderId/status (admin / delivery partner)
router.patch('/:orderId/status', async (req, res) => {
  try {
    const { status, note, location } = req.body;

    const validStatuses = ['pending','confirmed','preparing','ready','picked-up','in-transit','delivered','cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    const { data: order, error } = await supabase
      .from('orders')
      .select('id, order_id, delivery_partner')
      .eq('order_id', req.params.orderId)
      .maybeSingle();

    if (error) throw error;
    if (!order) return res.status(404).json({ error: 'Order not found' });

    const updates = { status };
    if (status === 'delivered') {
      updates.actual_delivery_time = new Date().toISOString();
      updates.payment_status = 'paid';
    }
    if (location && order.delivery_partner) {
      updates.delivery_partner = {
        ...order.delivery_partner,
        currentLocation: { ...location, timestamp: new Date().toISOString() }
      };
    }

    await supabase.from('orders').update(updates).eq('id', order.id);
    await supabase.from('order_timeline').insert({ order_id: order.id, status, note });

    const fullOrder = await getFullOrder(order.id);

    const io = req.app.get('io');
    if (io) {
      io.to(`order-${order.order_id}`).emit('order-status-update', {
        orderId: order.order_id,
        status,
        timeline: fullOrder.timeline,
        deliveryPartner: fullOrder.delivery_partner
      });
    }

    res.json({ message: 'Order status updated successfully', order: fullOrder });
  } catch (error) {
    console.error('Update status error:', error.message);
    res.status(500).json({ error: 'Server error updating order status' });
  }
});

// PATCH /api/orders/:orderId/cancel
router.patch('/:orderId/cancel', authenticateUser, async (req, res) => {
  try {
    const { reason } = req.body;

    const { data: order, error } = await supabase
      .from('orders')
      .select('id, status')
      .eq('order_id', req.params.orderId)
      .eq('user_id', req.userId)
      .maybeSingle();

    if (error) throw error;
    if (!order) return res.status(404).json({ error: 'Order not found' });

    if (['delivered', 'cancelled'].includes(order.status)) {
      return res.status(400).json({ error: 'Order cannot be cancelled at this stage' });
    }

    await supabase.from('orders').update({ status: 'cancelled' }).eq('id', order.id);
    await supabase.from('order_timeline').insert({
      order_id: order.id,
      status: 'cancelled',
      note: reason || 'Cancelled by customer'
    });

    const fullOrder = await getFullOrder(order.id);
    res.json({ message: 'Order cancelled successfully', order: fullOrder });
  } catch (error) {
    console.error('Cancel order error:', error.message);
    res.status(500).json({ error: 'Server error cancelling order' });
  }
});

// PATCH /api/orders/:orderId/rate
router.patch('/:orderId/rate', authenticateUser, async (req, res) => {
  try {
    const { food, delivery, overall, review } = req.body;

    const { data: order, error } = await supabase
      .from('orders')
      .select('id, status')
      .eq('order_id', req.params.orderId)
      .eq('user_id', req.userId)
      .maybeSingle();

    if (error) throw error;
    if (!order) return res.status(404).json({ error: 'Order not found' });
    if (order.status !== 'delivered') {
      return res.status(400).json({ error: 'Can only rate delivered orders' });
    }

    await supabase.from('orders').update({ rating: { food, delivery, overall, review } }).eq('id', order.id);

    const fullOrder = await getFullOrder(order.id);
    res.json({ message: 'Order rated successfully', order: fullOrder });
  } catch (error) {
    console.error('Rate order error:', error.message);
    res.status(500).json({ error: 'Server error rating order' });
  }
});

module.exports = router;
