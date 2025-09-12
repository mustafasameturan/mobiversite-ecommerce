'use client';

import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { useEffect, useState } from 'react';
import { getOrderById } from '@/app/(protected)/profile/actions';

export default function OrderDetailsModal({ isOpen, onClose, orderId }) {
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen && orderId) {
            fetchOrderDetails();
        }
    }, [isOpen, orderId]);

    const fetchOrderDetails = async () => {
        setLoading(true);
        try {
            const result = await getOrderById(orderId);
            if (result.success) {
                setOrder(result.order);
            } else {
                console.error('Failed to fetch order details:', result.error);
                setOrder(null);
            }
        } catch (error) {
            console.error('Error fetching order details:', error);
            setOrder(null);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'completed':
                return 'bg-green-100 text-green-800';
            case 'shipped':
                return 'bg-blue-100 text-blue-800';
            case 'delivered':
                return 'bg-green-100 text-green-800';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'cancelled':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Order Details" size="lg">
            <div className="p-6 space-y-6">
                {loading ? (
                    <div className="animate-pulse space-y-4">
                        <div className="bg-gray-200 h-4 rounded w-3/4"></div>
                        <div className="bg-gray-200 h-4 rounded w-1/2"></div>
                        <div className="space-y-2">
                            <div className="bg-gray-200 h-16 rounded"></div>
                            <div className="bg-gray-200 h-16 rounded"></div>
                        </div>
                    </div>
                ) : order ? (
                    <>
                        {/* Order Header */}
                        <div className="border-b border-gray-200 pb-4">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                                <h3 className="text-lg font-semibold text-slate-900">
                                    Order #{order.id}
                                </h3>
                                <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full capitalize self-start ${getStatusColor(order.status)}`}>
                                    {order.status}
                                </span>
                            </div>
                            <p className="text-sm text-gray-600">
                                Placed on {formatDate(order.date)}
                            </p>
                        </div>

                        {/* Order Items */}
                        <div>
                            <h4 className="text-base font-medium text-slate-900 mb-3">Items Ordered</h4>
                            <div className="space-y-3">
                                {order.items.map((item, index) => (
                                    <div key={index} className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 p-4 bg-gray-50 rounded-lg">
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-slate-900 truncate" title={item.title}>
                                                {item.title}
                                            </p>
                                            <p className="text-sm text-gray-600 mt-1">
                                                Quantity: {item.quantity}
                                            </p>
                                        </div>
                                        <div className="text-right flex-shrink-0">
                                            <p className="text-sm font-semibold text-slate-900">
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </p>
                                            <p className="text-xs text-gray-600">
                                                ${item.price.toFixed(2)} each
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Order Total */}
                        <div className="border-t border-gray-200 pt-4">
                            <div className="flex justify-between items-center">
                                <span className="text-base font-medium text-slate-900">Total Amount</span>
                                <span className="text-lg font-bold text-slate-900">
                                    ${order.totalAmount.toFixed(2)}
                                </span>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="text-center py-8">
                        <p className="text-gray-500">Failed to load order details.</p>
                        <Button variant="outline" onClick={onClose} className="mt-4">
                            Close
                        </Button>
                    </div>
                )}
            </div>
        </Modal>
    );
}
