'use client';

import OrderDetailsModal from '@/components/profile/OrderDetailsModal';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { getCurrentUser, getUserOrders, updateUserProfile } from './actions';

export default function Profile() {

    const searchParams = useSearchParams();
    const { user, refreshUser } = useAuth();

    const [activeTab, setActiveTab] = useState('orders');
    const [orders, setOrders] = useState([]);
    const [ordersLoading, setOrdersLoading] = useState(true);
    const [selectedOrderId, setSelectedOrderId] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: ''
    });
    const [settingsLoading, setSettingsLoading] = useState(false);
    const [formLoading, setFormLoading] = useState(true);

    const loadUserData = async () => {
        setFormLoading(true);
        try {
            const result = await getCurrentUser();
            if (result.success && result.user) {
                const nameParts = result.user.name.split(' ');
                setFormData({
                    firstName: nameParts[0] || '',
                    lastName: nameParts.slice(1).join(' ') || '',
                    email: result.user.email
                });
            } else {
                toast.error('Failed to load user data');
            }
        } catch (error) {
            toast.error('An error occurred while loading user data');
        } finally {
            setFormLoading(false);
        }
    };

    const fetchOrders = async () => {
        if (!user?.id) return;

        setOrdersLoading(true);
        try {
            const result = await getUserOrders(user.id);
            if (result.success) {
                setOrders(result.orders);
            } else {
                setOrders([]);
            }
        } catch (error) {
            setOrders([]);
        } finally {
            setOrdersLoading(false);
        }
    };

    const handleViewDetails = (orderId) => {
        setSelectedOrderId(orderId);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedOrderId(null);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSaveSettings = async (e) => {
        e.preventDefault();

        if (!formData.firstName.trim() || !formData.email.trim()) {
            toast.error('First name and email are required');
            return;
        }

        setSettingsLoading(true);

        try {
            const fullName = `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim();
            const result = await updateUserProfile({
                name: fullName,
                email: formData.email.trim()
            });

            if (result.success) {
                toast.success(result.message || 'Profile updated successfully');
                refreshUser();
            } else {
                toast.error(result.error || 'Failed to update profile');
            }
        } catch (error) {
            toast.error('An error occurred while updating profile');
        } finally {
            setSettingsLoading(false);
        }
    };

    useEffect(() => {
        const tab = searchParams.get('tab');
        if (tab && (tab === 'orders' || tab === 'settings')) {
            setActiveTab(tab);
        }
    }, [searchParams]);

    useEffect(() => {
        if (user?.id && activeTab === 'orders') {
            fetchOrders();
        } else if (activeTab !== 'orders') {
            setOrdersLoading(false);
        }
    }, [user?.id, activeTab]);

    useEffect(() => {
        if (activeTab === 'settings') {
            loadUserData();
        }
    }, [activeTab]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-0">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <p className="text-sm text-gray-500 mb-2">
                        <Link className="hover:text-blue-600" href="/products">Products</Link>
                        <span className="mx-2">/</span>
                        <span className="text-slate-900">My Account</span>
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">My Account</h1>
                </div>
            </div>
            <div className="bg-white rounded-md border border-gray-200 p-2 sm:p-4">
                <div className="flex border-b border-gray-200">
                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`flex flex-col items-center justify-center border-b-2 pb-3 pt-2 px-4 transition-colors ${activeTab === 'orders'
                            ? 'border-b-blue-600 text-blue-600'
                            : 'border-b-transparent text-slate-600 hover:text-blue-600 hover:border-b-blue-600'
                            }`}
                    >
                        <p className="text-sm font-bold leading-normal tracking-wide">Order History</p>
                    </button>
                    <button
                        onClick={() => setActiveTab('settings')}
                        className={`flex flex-col items-center justify-center border-b-2 pb-3 pt-2 px-4 transition-colors ${activeTab === 'settings'
                            ? 'border-b-blue-600 text-blue-600'
                            : 'border-b-transparent text-slate-600 hover:text-blue-600 hover:border-b-blue-600'
                            }`}
                    >
                        <p className="text-sm font-bold leading-normal tracking-wide">Settings</p>
                    </button>
                </div>
                <div className="py-6 px-2 sm:px-4">
                    {activeTab === 'orders' && (
                        <div className="overflow-x-auto">
                            {ordersLoading ? (
                                <div className="animate-pulse space-y-4">
                                    {[...Array(3)].map((_, index) => (
                                        <div key={index} className="flex space-x-4">
                                            <div className="bg-gray-200 h-4 rounded w-24"></div>
                                            <div className="bg-gray-200 h-4 rounded w-32"></div>
                                            <div className="bg-gray-200 h-4 rounded w-20"></div>
                                            <div className="bg-gray-200 h-4 rounded w-16"></div>
                                            <div className="bg-gray-200 h-4 rounded w-20"></div>
                                        </div>
                                    ))}
                                </div>
                            ) : orders.length === 0 ? (
                                <div className="text-center py-12">
                                    <div className="mx-auto text-gray-400 mb-4">
                                        <span className="material-symbols-outlined text-[120px]">receipt_long</span>
                                    </div>
                                    <h3 className="text-lg font-semibold text-slate-900 mb-2">No orders yet</h3>
                                    <p className="text-gray-600 mb-6">
                                        When you place orders, they will appear here.
                                    </p>
                                    <Link href="/products">
                                        <Button variant="primary" size="lg">
                                            Start Shopping
                                        </Button>
                                    </Link>
                                </div>
                            ) : (
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-gray-200">
                                            <th className="px-4 py-3 text-left text-slate-600 text-xs font-medium uppercase tracking-wider">Order Date</th>
                                            <th className="px-4 py-3 text-left text-slate-600 text-xs font-medium uppercase tracking-wider">Order Number</th>
                                            <th className="px-4 py-3 text-left text-slate-600 text-xs font-medium uppercase tracking-wider">Total</th>
                                            <th className="px-4 py-3 text-left text-slate-600 text-xs font-medium uppercase tracking-wider">Status</th>
                                            <th className="px-4 py-3 text-right text-slate-600 text-xs font-medium uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {orders.map((order) => (
                                            <tr key={order.id}>
                                                <td className="px-4 py-4 whitespace-nowrap text-slate-900 text-sm font-medium">
                                                    {formatDate(order.date)}
                                                </td>
                                                <td className="px-4 py-4 whitespace-nowrap text-slate-600 text-sm">
                                                    #{order.id}
                                                </td>
                                                <td className="px-4 py-4 whitespace-nowrap text-slate-600 text-sm">
                                                    ${order.totalAmount.toFixed(2)}
                                                </td>
                                                <td className="px-4 py-4 whitespace-nowrap">
                                                    <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full capitalize bg-green-100 text-green-800`}>
                                                        {order.status}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <Button
                                                        variant="link"
                                                        size="sm"
                                                        onClick={() => handleViewDetails(order.id)}
                                                    >
                                                        View Details
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}

                    {activeTab === 'settings' && (
                        <div className="space-y-6 max-w-2xl mx-auto">
                            {formLoading ? (
                                <div className="animate-pulse space-y-6">
                                    <div className="space-y-2">
                                        <div className="bg-gray-200 h-4 rounded w-24"></div>
                                        <div className="bg-gray-200 h-10 rounded"></div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="bg-gray-200 h-4 rounded w-24"></div>
                                        <div className="bg-gray-200 h-10 rounded"></div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="bg-gray-200 h-4 rounded w-32"></div>
                                        <div className="bg-gray-200 h-10 rounded"></div>
                                    </div>
                                    <div className="flex justify-center pt-4">
                                        <div className="bg-gray-200 h-12 rounded w-32"></div>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSaveSettings} className="space-y-6">
                                    <div className="space-y-6">
                                        <Input
                                            type="text"
                                            id="firstName"
                                            name="firstName"
                                            label="First Name"
                                            placeholder="Enter your first name"
                                            width="full"
                                            value={formData.firstName}
                                            onChange={handleInputChange}
                                            variant="form"
                                            required
                                        />
                                        <Input
                                            type="text"
                                            id="lastName"
                                            name="lastName"
                                            label="Last Name"
                                            placeholder="Enter your last name"
                                            width="full"
                                            value={formData.lastName}
                                            onChange={handleInputChange}
                                            variant="form"
                                        />
                                        <Input
                                            type="email"
                                            id="email"
                                            name="email"
                                            label="Email Address"
                                            placeholder="Enter your email address"
                                            width="full"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            variant="form"
                                            required
                                        />
                                    </div>

                                    <div className="flex justify-center pt-4">
                                        <Button
                                            type="submit"
                                            variant="primary"
                                            size="lg"
                                            className="px-12"
                                            disabled={settingsLoading}
                                        >
                                            {settingsLoading ? 'Saving...' : 'Save Changes'}
                                        </Button>
                                    </div>
                                </form>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Order Details Modal */}
            <OrderDetailsModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                orderId={selectedOrderId}
            />
        </div>
    );
}