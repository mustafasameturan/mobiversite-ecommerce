'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

export default function Profile() {
    const searchParams = useSearchParams();
    const [activeTab, setActiveTab] = useState('orders');

    useEffect(() => {
        const tab = searchParams.get('tab');
        if (tab && (tab === 'orders' || tab === 'settings')) {
            setActiveTab(tab);
        }
    }, [searchParams]);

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
                        className={`flex flex-col items-center justify-center border-b-2 pb-3 pt-2 px-4 transition-colors ${
                            activeTab === 'orders' 
                                ? 'border-b-blue-600 text-blue-600' 
                                : 'border-b-transparent text-slate-600 hover:text-blue-600 hover:border-b-blue-600'
                        }`}
                    >
                        <p className="text-sm font-bold leading-normal tracking-wide">Order History</p>
                    </button>
                    <button 
                        onClick={() => setActiveTab('settings')}
                        className={`flex flex-col items-center justify-center border-b-2 pb-3 pt-2 px-4 transition-colors ${
                            activeTab === 'settings' 
                                ? 'border-b-blue-600 text-blue-600' 
                                : 'border-b-transparent text-slate-600 hover:text-blue-600 hover:border-b-blue-600'
                        }`}
                    >
                        <p className="text-sm font-bold leading-normal tracking-wide">Account Settings</p>
                    </button>
                </div>
                <div className="py-6 px-2 sm:px-4">
                    {activeTab === 'orders' && (
                        <div className="overflow-x-auto">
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
                                    <tr>
                                        <td className="px-4 py-4 whitespace-nowrap text-slate-900 text-sm font-medium">July 15, 2024</td>
                                        <td className="px-4 py-4 whitespace-nowrap text-slate-600 text-sm">ORD-20240715-001</td>
                                        <td className="px-4 py-4 whitespace-nowrap text-slate-600 text-sm">$125.00</td>
                                        <td className="px-4 py-4 whitespace-nowrap">
                                            <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">Shipped</span>
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <Link href="#" className="text-blue-600 hover:text-blue-800 transition-colors">View Details</Link>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-4 whitespace-nowrap text-slate-900 text-sm font-medium">June 22, 2024</td>
                                        <td className="px-4 py-4 whitespace-nowrap text-slate-600 text-sm">ORD-20240622-002</td>
                                        <td className="px-4 py-4 whitespace-nowrap text-slate-600 text-sm">$75.50</td>
                                        <td className="px-4 py-4 whitespace-nowrap">
                                            <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Delivered</span>
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <Link href="#" className="text-blue-600 hover:text-blue-800 transition-colors">View Details</Link>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-4 whitespace-nowrap text-slate-900 text-sm font-medium">May 10, 2024</td>
                                        <td className="px-4 py-4 whitespace-nowrap text-slate-600 text-sm">ORD-20240510-003</td>
                                        <td className="px-4 py-4 whitespace-nowrap text-slate-600 text-sm">$200.00</td>
                                        <td className="px-4 py-4 whitespace-nowrap">
                                            <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">Completed</span>
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <Link href="#" className="text-blue-600 hover:text-blue-800 transition-colors">View Details</Link>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}
                    
                    {activeTab === 'settings' && (
                        <div className="space-y-6 max-w-2xl mx-auto">
                            <div className="space-y-6">
                                <Input
                                    type="text"
                                    id="firstName"
                                    name="firstName"
                                    label="First Name"
                                    placeholder="Enter your first name"
                                    width="full"
                                    defaultValue="John"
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
                                    defaultValue="Doe"
                                    variant="form"
                                    required
                                />
                                <Input
                                    type="email"
                                    id="email"
                                    name="email"
                                    label="Email Address"
                                    placeholder="Enter your email address"
                                    width="full"
                                    defaultValue="john.doe@example.com"
                                    variant="form"
                                    required
                                />
                            </div>
                            
                            <div className="flex justify-center pt-4">
                                <Button variant="primary" size="lg" className="px-12">
                                    Save Changes
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}