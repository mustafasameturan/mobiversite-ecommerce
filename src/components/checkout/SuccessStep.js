'use client';

import successAnimation from '/public/animations/success.json';
import Lottie from 'lottie-react';

export default function SuccessStep({ orderData }) {
  return (
    <div className="text-center py-8">
      <div className="mb-8">
        <Lottie
          animationData={successAnimation}
          loop={true}
          className="w-48 h-48 mx-auto"
        />
      </div>

      <div>
        <h3 className="text-3xl font-bold text-green-600 mb-4">
          Payment Successful!
        </h3>
        <p className="text-lg text-gray-600 mb-6">
          Your order has been placed successfully.
        </p>
        {orderData?.order?.id && (
          <p className="text-base text-gray-500">
            Order ID: <span className="font-medium text-gray-700">#{orderData.order.id}</span>
          </p>
        )}
      </div>
    </div>
  );
}
