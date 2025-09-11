'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Modal from '@/components/ui/Modal';
import AddressStep from './AddressStep';
import PaymentStep from './PaymentStep';
import SuccessStep from './SuccessStep';
import Button from '@/components/ui/Button';
import { handleCreateOrder } from '@/app/checkout/client-actions';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';

export default function CheckoutModal({ isOpen, onClose, cartItems, totalAmount }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentData, setPaymentData] = useState(null);
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();
  const { clearCart } = useCart();
  const { user } = useAuth();

  const handleNext = () => {
    setCurrentStep(2);
  };

  const handleBack = () => {
    setCurrentStep(1);
  };

  const handleAddressSelect = (address) => {
    setSelectedAddress(address);
  };

  const handlePaymentComplete = async (payment) => {
    setPaymentData(payment);
    await handleCompleteOrder(payment);
  };

  const handleModalClose = () => {
    setCurrentStep(1);
    setSelectedAddress(null);
    setPaymentData(null);
    setOrderData(null);
    setLoading(false);
    onClose();
  };

  const handleCompleteOrder = async (payment = paymentData) => {
    if (!selectedAddress || !payment || !user) return;

    setLoading(true);
    try {
      const orderPayload = {
        userId: user.id,
        items: cartItems.map(item => ({
          productId: item.id,
          title: item.title,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        totalAmount,
        address: selectedAddress,
        payment: {
          method: 'credit_card',
          cardNumber: payment.displayNumber,
          cardHolder: payment.name
        },
        status: 'pending',
        orderDate: new Date().toISOString()
      };

      const result = await handleCreateOrder(orderPayload);
      
      if (result.success) {
        setOrderData({
          order: result.order,
          items: cartItems,
          totalAmount,
          address: selectedAddress
        });
        setCurrentStep(3);
        
        clearCart();
      }
    } catch (error) {
      console.error('Order creation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const stepTitles = {
    1: 'Delivery Address',
    2: 'Payment Information',
    3: 'Order Complete'
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={handleModalClose} 
      title={stepTitles[currentStep]}
      size="lg"
    >
      <div className="p-6">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
              currentStep >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              {currentStep > 1 ? (
                <span className="material-symbols-outlined text-sm">check</span>
              ) : (
                <span className="text-sm font-medium">1</span>
              )}
            </div>
            <div className={`h-0.5 w-16 ${currentStep >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`} />
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
              currentStep >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              {currentStep > 2 ? (
                <span className="material-symbols-outlined text-sm">check</span>
              ) : (
                <span className="text-sm font-medium">2</span>
              )}
            </div>
            <div className={`h-0.5 w-16 ${currentStep >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`} />
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
              currentStep >= 3 ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              {currentStep >= 3 ? (
                <span className="material-symbols-outlined text-sm">check</span>
              ) : (
                <span className="text-sm font-medium">3</span>
              )}
            </div>
          </div>
        </div>

        {/* Step Content */}
        {currentStep === 1 && (
          <AddressStep 
            onAddressSelect={handleAddressSelect}
            selectedAddress={selectedAddress}
          />
        )}

        {currentStep === 2 && (
          <PaymentStep 
            onPaymentComplete={handlePaymentComplete}
            paymentData={paymentData}
            orderSummary={{
              items: cartItems,
              totalAmount
            }}
          />
        )}

        {currentStep === 3 && (
          <SuccessStep 
            orderData={orderData}
          />
        )}

        {/* Footer Actions */}
        {currentStep < 3 && (
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
            <div className="flex space-x-3">
              {currentStep > 1 && (
                <Button 
                  variant="outline" 
                  onClick={handleBack}
                  disabled={loading}
                >
                  Back
                </Button>
              )}
            </div>

            <div className="flex space-x-3">
              <Button 
                variant="outline" 
                onClick={handleModalClose}
                disabled={loading}
              >
                Cancel
              </Button>
              
              {currentStep === 1 && (
                <Button 
                  variant="primary" 
                  onClick={handleNext}
                  disabled={!selectedAddress}
                >
                  Continue to Payment
                </Button>
              )}

              {currentStep === 2 && (
                <Button 
                  variant="primary" 
                  disabled={loading}
                  form="payment-form"
                  type="submit"
                >
                  {loading ? 'Processing...' : `Pay $${totalAmount.toFixed(2)}`}
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Success Footer Actions */}
        {currentStep === 3 && (
          <div className="flex justify-center items-center mt-8 pt-6 border-t border-gray-200">
            <div className="flex space-x-4">
              <Button 
                variant="outline" 
                onClick={() => router.push('/')}
              >
                Continue Shopping
              </Button>
              <Button 
                variant="primary" 
                onClick={handleModalClose}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
