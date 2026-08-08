"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  ShoppingCart, 
  Search, 
  Filter, 
  Eye, 
  Truck, 
  CheckCircle, 
  Clock, 
  XCircle, 
  Printer, 
  X, 
  MapPin, 
  User, 
  CreditCard,
  Building
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { Order } from '../../types/admin';

export default function OrdersPage() {
  const { orders, updateOrderStatus, updateOrderTracking } = useAdmin();

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'All' | Order['orderStatus']>('All');

  // Selected Order Modal
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [trackingInput, setTrackingInput] = useState('');

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          o.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          o.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          o.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'All' || o.orderStatus === activeTab;
    return matchesSearch && matchesTab;
  });

  const handleOpenDetailModal = (order: Order) => {
    setSelectedOrder(order);
    setTrackingInput(order.trackingNumber || '');
  };

  const handleSaveTracking = () => {
    if (selectedOrder) {
      updateOrderTracking(selectedOrder.id, trackingInput);
      setSelectedOrder({ ...selectedOrder, trackingNumber: trackingInput });
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#2b0f0f] flex items-center gap-2">
            <ShoppingCart className="w-6 h-6 text-[#e2c076]" /> Orders & Fulfillment Center
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Track customer orders, manage shipping labels, update status, and generate delivery tracking codes.
          </p>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Status Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 custom-scrollbar">
          {(['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'] as const).map(tab => {
            const count = tab === 'All' ? orders.length : orders.filter(o => o.orderStatus === tab).length;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition-colors ${
                  activeTab === tab
                    ? 'bg-[#4a1b1b] text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                <span>{tab}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  activeTab === tab ? 'bg-[#e2c076] text-[#2b0f0f]' : 'bg-stone-200 text-stone-700'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search Order # or Customer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-stone-50 border border-stone-200 rounded text-xs focus:outline-none focus:border-[#4a1b1b]"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white border border-stone-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#fdfaf6] border-b border-stone-200 text-[#4a1b1b] font-serif font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Order #</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Customer Info</th>
                <th className="py-3.5 px-4">Payment Method</th>
                <th className="py-3.5 px-4">Order Total</th>
                <th className="py-3.5 px-4">Order Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 font-medium">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-stone-500 text-xs">
                    No orders found in this status tab.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-stone-50 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-[#2b0f0f] font-mono">
                      {order.orderNumber}
                    </td>

                    <td className="py-3.5 px-4 text-stone-500 text-[11px]">
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric', month: 'short', year: 'numeric'
                      })}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-stone-900">{order.customerName}</div>
                      <div className="text-[10px] text-stone-400">{order.city}, {order.state}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                        order.paymentMethod === 'Prepaid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {order.paymentMethod} ({order.paymentStatus})
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-bold text-[#8e3a3a] text-sm">
                      Rs. {order.total.toLocaleString()}
                    </td>

                    <td className="py-3.5 px-4">
                      <select
                        value={order.orderStatus}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                        className={`text-[10px] font-bold px-2.5 py-1 rounded border focus:outline-none cursor-pointer ${
                          order.orderStatus === 'Delivered' ? 'bg-emerald-50 text-emerald-700 border-emerald-300' :
                          order.orderStatus === 'Shipped' ? 'bg-blue-50 text-blue-700 border-blue-300' :
                          order.orderStatus === 'Processing' ? 'bg-purple-50 text-purple-700 border-purple-300' :
                          order.orderStatus === 'Cancelled' ? 'bg-red-50 text-red-700 border-red-300' :
                          'bg-amber-50 text-amber-700 border-amber-300'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleOpenDetailModal(order)}
                        className="bg-stone-100 hover:bg-[#2b0f0f] hover:text-[#e2c076] text-stone-700 font-bold px-3 py-1.5 rounded transition-all flex items-center justify-center gap-1.5 ml-auto text-[11px]"
                      >
                        <Eye className="w-3.5 h-3.5" /> View Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200">
            {/* Header */}
            <div className="bg-[#2b0f0f] text-white px-6 py-4 flex items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <span className="font-serif font-bold text-lg text-[#e2c076]">Order #{selectedOrder.orderNumber}</span>
                <span className="bg-[#4a1b1b] border border-[#e2c076]/40 text-[#e2c076] text-[10px] font-bold px-2 py-0.5 rounded">
                  {selectedOrder.orderStatus}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => window.print()}
                  className="text-[#e2c076] hover:text-white text-xs flex items-center gap-1 bg-[#4a1b1b] px-2.5 py-1 rounded"
                >
                  <Printer className="w-3.5 h-3.5" /> Print Invoice
                </button>
                <button onClick={() => setSelectedOrder(null)} className="text-stone-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 text-xs">
              {/* Customer & Address Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#fdfaf6] p-4 rounded-lg border border-[#e2c076]/30">
                <div>
                  <h4 className="font-bold text-[#2b0f0f] flex items-center gap-1.5 mb-2 font-serif text-sm">
                    <User className="w-4 h-4 text-[#e2c076]" /> Customer Details
                  </h4>
                  <p className="font-bold text-stone-900">{selectedOrder.customerName}</p>
                  <p className="text-stone-600">{selectedOrder.customerEmail}</p>
                  <p className="text-stone-600 font-mono mt-1">{selectedOrder.customerPhone}</p>
                </div>

                <div>
                  <h4 className="font-bold text-[#2b0f0f] flex items-center gap-1.5 mb-2 font-serif text-sm">
                    <MapPin className="w-4 h-4 text-[#e2c076]" /> Delivery Address
                  </h4>
                  <p className="text-stone-800 font-medium">{selectedOrder.address}</p>
                  <p className="text-stone-600">{selectedOrder.city}, {selectedOrder.state} - {selectedOrder.pincode}</p>
                </div>
              </div>

              {/* Items List */}
              <div>
                <h4 className="font-serif font-bold text-sm text-[#2b0f0f] mb-3">Order Items ({selectedOrder.items.length})</h4>
                <div className="border border-stone-200 rounded-lg overflow-hidden divide-y divide-stone-100">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="p-3 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-14 bg-stone-100 rounded overflow-hidden shrink-0">
                          <Image src={item.image} alt={item.name} fill className="object-cover" />
                        </div>
                        <div>
                          <h5 className="font-bold text-stone-900">{item.name}</h5>
                          <span className="text-[10px] text-stone-400">Qty: {item.quantity} x Rs. {item.price.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="font-bold text-[#8e3a3a]">
                        Rs. {(item.price * item.quantity).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tracking Code Assignment */}
              <div className="bg-stone-50 p-4 rounded-lg border border-stone-200 space-y-3">
                <h4 className="font-serif font-bold text-sm text-[#2b0f0f] flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#8e3a3a]" /> Courier Tracking Number
                </h4>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Enter AWB / Airway Bill # (e.g. TRK94820194IN)"
                    value={trackingInput}
                    onChange={(e) => setTrackingInput(e.target.value)}
                    className="flex-1 border border-stone-300 p-2 rounded text-xs font-mono focus:outline-none focus:border-[#4a1b1b]"
                  />
                  <button
                    onClick={handleSaveTracking}
                    className="bg-[#2b0f0f] text-[#e2c076] px-4 py-2 rounded font-bold uppercase tracking-wider text-[11px]"
                  >
                    Save Tracking
                  </button>
                </div>
              </div>

              {/* Order Summary Breakdown */}
              <div className="border-t border-stone-200 pt-4 flex flex-col items-end gap-1 text-xs font-medium">
                <div className="flex justify-between w-64 text-stone-600">
                  <span>Subtotal:</span>
                  <span>Rs. {selectedOrder.subtotal.toLocaleString()}</span>
                </div>
                {selectedOrder.discount > 0 && (
                  <div className="flex justify-between w-64 text-emerald-700 font-semibold">
                    <span>Prepaid Discount:</span>
                    <span>- Rs. {selectedOrder.discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between w-64 text-stone-600">
                  <span>Shipping Fee:</span>
                  <span className="text-emerald-700 font-bold">FREE</span>
                </div>
                <div className="flex justify-between w-64 text-base font-bold text-[#2b0f0f] pt-2 border-t border-stone-200">
                  <span>Total Paid:</span>
                  <span className="text-[#8e3a3a]">Rs. {selectedOrder.total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
