const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

// GET /api/meals  — list with filters, search, pagination
router.get('/', async (req, res) => {
  try {
    const {
      category,
      tags,
      search,
      minPrice,
      maxPrice,
      isVegan,
      isVegetarian,
      isGlutenFree,
      isKeto,
      page = 1,
      limit = 12,
      sortBy = 'created_at',
      sortOrder = 'desc'
    } = req.query;

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.min(50, Math.max(1, Number(limit)));
    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;

    let query = supabase
      .from('meals')
      .select('*', { count: 'exact' })
      .eq('availability', true)
      .order(sortBy, { ascending: sortOrder === 'asc' })
      .range(from, to);

    if (category) query = query.eq('category', category);
    if (minPrice)  query = query.gte('price', Number(minPrice));
    if (maxPrice)  query = query.lte('price', Number(maxPrice));
    if (isVegan === 'true')       query = query.eq('is_vegan', true);
    if (isVegetarian === 'true')  query = query.eq('is_vegetarian', true);
    if (isGlutenFree === 'true')  query = query.eq('is_gluten_free', true);
    if (isKeto === 'true')        query = query.eq('is_keto', true);

    // Filter by tag (checks if the tags array contains the value)
    if (tags) {
      const tagList = tags.split(',').map(t => t.trim());
      query = query.overlaps('tags', tagList);
    }

    // Full-text search across name and description
    if (search) {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
    }

    const { data: meals, error, count } = await query;
    if (error) throw error;

    const total = count || 0;
    res.json({
      meals,
      pagination: {
        current: pageNum,
        pages: Math.ceil(total / limitNum),
        total,
        hasNext: pageNum < Math.ceil(total / limitNum),
        hasPrev: pageNum > 1
      }
    });
  } catch (error) {
    console.error('Get meals error:', error.message);
    res.status(500).json({ error: 'Server error fetching meals' });
  }
});

// GET /api/meals/popular/list
router.get('/popular/list', async (req, res) => {
  try {
    const { data: meals, error } = await supabase
      .from('meals')
      .select('*')
      .eq('availability', true)
      .order('rating_average', { ascending: false })
      .order('rating_count', { ascending: false })
      .limit(8);

    if (error) throw error;
    res.json({ meals });
  } catch (error) {
    console.error('Get popular meals error:', error.message);
    res.status(500).json({ error: 'Server error fetching popular meals' });
  }
});

// GET /api/meals/categories/list
router.get('/categories/list', async (req, res) => {
  try {
    // Get distinct categories with counts in one query
    const { data, error } = await supabase
      .from('meals')
      .select('category')
      .eq('availability', true);

    if (error) throw error;

    const counts = data.reduce((acc, row) => {
      acc[row.category] = (acc[row.category] || 0) + 1;
      return acc;
    }, {});

    const categories = Object.entries(counts).map(([category, count]) => ({ category, count }));
    res.json({ categories });
  } catch (error) {
    console.error('Get categories error:', error.message);
    res.status(500).json({ error: 'Server error fetching categories' });
  }
});

// GET /api/meals/:id
router.get('/:id', async (req, res) => {
  try {
    const { data: meal, error } = await supabase
      .from('meals')
      .select('*')
      .eq('id', req.params.id)
      .maybeSingle();

    if (error) throw error;
    if (!meal) return res.status(404).json({ error: 'Meal not found' });

    res.json({ meal });
  } catch (error) {
    console.error('Get meal error:', error.message);
    res.status(500).json({ error: 'Server error fetching meal' });
  }
});

module.exports = router;
