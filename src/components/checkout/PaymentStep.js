'use client';

import Dropdown from '@/components/ui/Dropdown';
import Input from '@/components/ui/Input';
import { useState } from 'react';

export default function PaymentStep({ onPaymentComplete, orderSummary }) {
  const [cardData, setCardData] = useState({
    number: '',
    month: '',
    year: '',
    cvv: '',
    name: ''
  });

  const [errors, setErrors] = useState({});

  const monthOptions = Array.from({ length: 12 }, (_, i) => {
    const month = (i + 1).toString().padStart(2, '0');
    return {
      value: month,
      label: month
    };
  });

  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 10 }, (_, i) => {
    const year = currentYear + i;
    return {
      value: year.toString(),
      label: year.toString()
    };
  });

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const maskCardNumber = (number) => {
    const cleaned = number.replace(/\s/g, '');
    if (cleaned.length < 4) return number;

    const last4 = cleaned.slice(-4);
    const masked = '*'.repeat(cleaned.length - 4);
    return formatCardNumber(masked + last4);
  };

  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    if (formatted.replace(/\s/g, '').length <= 16) {
      setCardData(prev => ({ ...prev, number: formatted }));

      if (errors.number) {
        setErrors(prev => ({ ...prev, number: '' }));
      }
    }
  };

  const handleCvvChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    if (value.length <= 4) {
      setCardData(prev => ({ ...prev, cvv: value }));

      if (errors.cvv) {
        setErrors(prev => ({ ...prev, cvv: '' }));
      }
    }
  };

  const handleNameChange = (e) => {
    const value = e.target.value.replace(/[^a-zA-Z\s]/g, '');
    setCardData(prev => ({ ...prev, name: value }));

    if (errors.name) {
      setErrors(prev => ({ ...prev, name: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    const cleanNumber = cardData.number.replace(/\s/g, '');
    if (!cleanNumber) {
      newErrors.number = 'Card number is required';
    } else if (cleanNumber.length < 13 || cleanNumber.length > 19) {
      newErrors.number = 'Please enter a valid card number';
    }

    if (!cardData.month) {
      newErrors.month = 'Month is required';
    }
    if (!cardData.year) {
      newErrors.year = 'Year is required';
    }

    if (cardData.month && cardData.year) {
      const expiry = new Date(parseInt(cardData.year), parseInt(cardData.month) - 1);
      const now = new Date();
      now.setDate(1);

      if (expiry < now) {
        newErrors.month = 'Card is expired';
        newErrors.year = 'Card is expired';
      }
    }

    if (!cardData.cvv) {
      newErrors.cvv = 'CVV is required';
    } else if (cardData.cvv.length < 3) {
      newErrors.cvv = 'CVV must be at least 3 digits';
    }

    if (!cardData.name.trim()) {
      newErrors.name = 'Cardholder name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      const maskedPayment = {
        ...cardData,
        number: maskCardNumber(cardData.number),
        displayNumber: `**** **** **** ${cardData.number.slice(-4)}`
      };

      onPaymentComplete(maskedPayment);
    }
  };

  return (
    <div className="space-y-6">
      {/* Order Summary */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="font-medium text-gray-900 mb-3">Order Summary</h4>
        <div className="space-y-2">
          {orderSummary.items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span className="text-gray-600">
                {item.title} × {item.quantity}
              </span>
              <span className="text-gray-900">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
          <div className="border-t border-gray-200 pt-2 mt-3">
            <div className="flex justify-between font-medium">
              <span>Total</span>
              <span>${orderSummary.totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Form */}
      <form id="payment-form" onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Input
            label="Card Number"
            placeholder="1234 5678 9012 3456"
            value={cardData.number}
            onChange={handleCardNumberChange}
            error={errors.number}
            required
            autoComplete="cc-number"
          />
        </div>

        <div>
          <Input
            label="Cardholder Name"
            placeholder="John Doe"
            value={cardData.name}
            onChange={handleNameChange}
            error={errors.name}
            required
            autoComplete="cc-name"
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <Dropdown
              label="Month"
              options={monthOptions}
              selectedValue={cardData.month}
              onSelect={(month) => {
                setCardData(prev => ({ ...prev, month }));
                if (errors.month) {
                  setErrors(prev => ({ ...prev, month: '' }));
                }
              }}
              placeholder="Month"
              error={errors.month}
              required
              maxHeight="120px"
            />
          </div>

          <div>
            <Dropdown
              label="Year"
              options={yearOptions}
              selectedValue={cardData.year}
              onSelect={(year) => {
                setCardData(prev => ({ ...prev, year }));
                if (errors.year) {
                  setErrors(prev => ({ ...prev, year: '' }));
                }
              }}
              placeholder="Year"
              error={errors.year}
              required
              maxHeight="120px"
            />
          </div>

          <div>
            <Input
              label="CVV"
              placeholder="123"
              value={cardData.cvv}
              onChange={handleCvvChange}
              error={errors.cvv}
              type="text"
              maxLength={4}
              required
              autoComplete="cc-csc"
            />
          </div>
        </div>

      </form>
    </div>
  );
}
