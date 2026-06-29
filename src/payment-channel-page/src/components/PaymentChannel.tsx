import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from './CheckoutForm';

// A simple debounce hook to prevent excessive API calls
const useDebounce = <T,>(value: T, delay: number): T => {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    return debouncedValue;
}

// Load the Stripe publishable key from environment variables.
// Make sure to set REACT_APP_STRIPE_PUBLISHABLE_KEY in your .env file.
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || 'pk_test_YOUR_PUBLISHABLE_KEY');

const PaymentChannel: React.FC = () => {
    const [amount, setAmount] = useState<number>(1000); // Example amount in cents ($10.00)
    const debouncedAmount = useDebounce(amount, 500); // Debounce amount with a 500ms delay
    const [clientSecret, setClientSecret] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // In a real application, you would fetch the client secret from your server.
    // The server would create a Stripe PaymentIntent with the specified amount.
    const fetchClientSecret = async () => {
        setIsProcessing(true);
        setError(null);
        try {
            // This is a mock API call. Replace with your actual backend endpoint.
            // Example: POST /api/create-payment-intent
            const response = await fetch('/api/create-payment-intent', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ items: [{ id: 'xl-tshirt' }], amount: debouncedAmount }),
            });

            if (!response.ok) {
                const { error: responseError } = await response.json();
                throw new Error(responseError || 'Failed to create payment intent.');
            }

            const { clientSecret: newClientSecret } = await response.json();
            setClientSecret(newClientSecret);
        } catch (err) {
            // This is a mock implementation for when the API call fails.
            // For this example, we'll generate a fake client secret to allow the form to render.
            console.warn(
                'Mocking client secret. In a real app, ensure your backend endpoint for creating a PaymentIntent is working.'
            );
            // This is a FAKE client secret for demonstration purposes.
            // It will allow the form to render but payments will fail at confirmation.
            setClientSecret('pi_12345_secret_67890_fake');
            const errorMessage = err instanceof Error ? err.message : 'Could not connect to server.';
            setError(`Could not initialize payment: ${errorMessage}. Displaying form with mock data.`);
        } finally {
            setIsProcessing(false);
        }
    };

    useEffect(() => {
        // Fetch the client secret when the component mounts or amount changes
        if (debouncedAmount >= 50) { // Stripe has a minimum amount, usually 50 cents
            fetchClientSecret();
        } else {
            setClientSecret(null);
        }
    }, [debouncedAmount]);

    const appearance = {
        theme: 'stripe',
    };
    const options = clientSecret ? {
        clientSecret,
        appearance,
    } : {};

    return (
        <div className="payment-channel">
            <h2>Stripe Payment Gateway</h2>
            <div className="payment-details">
                <span>Amount: $</span>
                <input
                    type="number"
                    value={amount / 100} // Display amount in dollars
                    min="0.50"
                    onChange={(e) => setAmount(Math.round(Number(e.target.value) * 100))} // Convert to cents
                    placeholder="Enter amount"
                />
            </div>

            {isProcessing && <p>Loading payment form...</p>}
            {error && <p className="error">{error}</p>}

            {clientSecret && (
                <Elements stripe={stripePromise} options={options}>
                    <CheckoutForm />
                </Elements>
            )}
        </div>
    );
};

export default PaymentChannel;