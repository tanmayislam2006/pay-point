import React from 'react';

const PaymentGateWay = () => {
    return (
        <div className="p-6">
            <h3 className="text-3xl font-bold  text-center mb-6">
                We support the most flexible payment systems
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6 ">
                {/* Card 1 */}
                <div className=" rounded-lg shadow-md p-4 text-center">
                    <h4 className="text-xl font-semibold mb-2">Credit Cards</h4>
                    <p className="text-gray-600">Visa, MasterCard, and more</p>
                </div>
                {/* Card 2 */}
                <div className=" rounded-lg shadow-md p-4 text-center">
                    <h4 className="text-xl font-semibold mb-2">Digital Wallets</h4>
                    <p className="text-gray-600">PayPal, Google Pay, Apple Pay</p>
                </div>
                {/* Card 3 */}
                <div className=" rounded-lg shadow-md p-4 text-center">
                    <h4 className="text-xl font-semibold mb-2">Bank Transfers</h4>
                    <p className="text-gray-600">Secure and fast transactions</p>
                </div>
            </div>
        </div>
    );
};

export default PaymentGateWay;