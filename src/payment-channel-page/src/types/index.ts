export interface PaymentDetails {
    amount: number;
    currency: string;
    paymentMethod: string;
    transactionId?: string;
}

export interface ChannelProps {
    onPaymentSuccess: (details: PaymentDetails) => void;
    onPaymentFailure: (error: string) => void;
}