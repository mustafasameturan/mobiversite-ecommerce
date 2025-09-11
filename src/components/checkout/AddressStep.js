'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { handleGetUserAddresses, handleCreateAddress, handleDeleteAddress as deleteAddressAction } from '@/app/checkout/client-actions';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import toast from 'react-hot-toast';

export default function AddressStep({ onAddressSelect, selectedAddress }) {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    name: '',
    address: '',
    city: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user?.id) {
      fetchAddresses();
    }
  }, [user?.id]);

  const fetchAddresses = async () => {
    if (!user?.id) return;

    setLoading(true);
    const result = await handleGetUserAddresses(user.id);

    if (result.success) {
      setAddresses(result.addresses);
      if (result.addresses.length > 0 && !selectedAddress) {
        onAddressSelect(result.addresses[0]);
      }
    }

    setLoading(false);
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();

    if (!newAddress.name || !newAddress.address || !newAddress.city) {
      toast.error('Please fill in all fields');
      return;
    }

    setSubmitting(true);
    const result = await handleCreateAddress(newAddress);

    if (result.success) {
      setAddresses(prev => [...prev, result.address]);
      setNewAddress({ name: '', address: '', city: '' });
      setShowAddForm(false);
      onAddressSelect(result.address);
    }

    setSubmitting(false);
  };

  const handleDeleteAddress = async (addressId) => {
    const result = await deleteAddressAction(addressId);

    if (result.success) {
      setAddresses(prev => prev.filter(addr => addr.id !== addressId));

      if (selectedAddress?.id === addressId) {
        const remaining = addresses.filter(addr => addr.id !== addressId);
        onAddressSelect(remaining.length > 0 ? remaining[0] : null);
      }
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded mb-2"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Existing Addresses */}
      {addresses.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-gray-900">Select an address</h4>
          {addresses.map((address) => (
            <div
              key={address.id}
              className={`p-4 border rounded-lg cursor-pointer transition-colors ${selectedAddress?.id === address.id
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
                }`}
              onClick={() => onAddressSelect(address)}
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center space-x-2">
                    <div className={`w-4 h-4 rounded-full border-2 ${selectedAddress?.id === address.id
                        ? 'border-blue-600 bg-blue-600'
                        : 'border-gray-300'
                      }`}>
                      {selectedAddress?.id === address.id && (
                        <div className="w-full h-full rounded-full bg-white scale-50"></div>
                      )}
                    </div>
                    <p className="font-medium text-gray-900">{address.name}</p>
                  </div>
                  <p className="text-sm text-gray-600 mt-1 ml-6">{address.address}</p>
                  <p className="text-sm text-gray-600 ml-6">{address.city}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteAddress(address.id);
                  }}
                  className="text-red-600 hover:text-red-700 border-red-200 hover:border-red-300 flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-sm">delete</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add New Address */}
      {!showAddForm ? (
        <Button
          variant="outline"
          onClick={() => setShowAddForm(true)}
          className="w-full flex items-center justify-center"
        >
          <span className="material-symbols-outlined mr-2">add</span>
          Add New Address
        </Button>
      ) : (
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-900 mb-4">Add New Address</h4>
          <form onSubmit={handleAddAddress} className="space-y-4">
            <Input
              label="Address Name"
              placeholder="e.g., Home, Work"
              value={newAddress.name}
              onChange={(e) => setNewAddress(prev => ({ ...prev, name: e.target.value }))}
              required
            />
            <Input
              label="Address"
              placeholder="Street address, apartment, etc."
              value={newAddress.address}
              onChange={(e) => setNewAddress(prev => ({ ...prev, address: e.target.value }))}
              required
            />
            <Input
              label="City"
              placeholder="City"
              value={newAddress.city}
              onChange={(e) => setNewAddress(prev => ({ ...prev, city: e.target.value }))}
              required
            />

            <div className="flex space-x-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowAddForm(false);
                  setNewAddress({ name: '', address: '', city: '' });
                }}
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                disabled={submitting}
              >
                {submitting ? 'Adding...' : 'Add Address'}
              </Button>
            </div>
          </form>
        </div>
      )}

      {addresses.length === 0 && !showAddForm && (
        <div className="text-center py-8">
          <div className="text-gray-400 mb-4">
            <span className="material-symbols-outlined text-6xl">location_on</span>
          </div>
          <p className="text-gray-600">No addresses found</p>
          <p className="text-sm text-gray-500 mt-2">Click "Add New Address" button above to get started</p>
        </div>
      )}
    </div>
  );
}
