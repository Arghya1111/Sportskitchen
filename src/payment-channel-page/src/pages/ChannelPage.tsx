import React from 'react';
import PaymentChannel from '../components/PaymentChannel';
import './channel.css';

const ChannelPage: React.FC = () => {
    return (
        <div className="channel-page">
            <h1>Payment Channel</h1>
            <PaymentChannel />
        </div>
    );
};

export default ChannelPage;