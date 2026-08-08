"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Bell, Package, MessageSquare, X } from 'lucide-react';
import { io, Socket } from 'socket.io-client';
import { useAdmin } from '../context/AdminContext';

interface Notification {
  id: string;
  type: 'order' | 'inquiry';
  message: string;
  time: Date;
  isRead: boolean;
}

export default function NotificationBell() {
  const { orders, inquiries } = useAdmin();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  // Also include the context's unread counts as a base
  const contextPendingCount = orders.filter(o => o.orderStatus === 'Pending').length + inquiries.filter(i => i.status === 'Unread').length;

  useEffect(() => {
    // Connect to Socket.io backend
    const socket: Socket = io('http://localhost:5000'); // Adjust to correct backend URL in production

    socket.on('new-order', (data) => {
      const newNotif: Notification = {
        id: Math.random().toString(36).substring(7),
        type: 'order',
        message: data.message,
        time: new Date(data.time),
        isRead: false,
      };
      setNotifications(prev => [newNotif, ...prev]);
    });

    socket.on('new-inquiry', (data) => {
      const newNotif: Notification = {
        id: Math.random().toString(36).substring(7),
        type: 'inquiry',
        message: data.message,
        time: new Date(data.time),
        isRead: false,
      };
      setNotifications(prev => [newNotif, ...prev]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const unreadCount = contextPendingCount + notifications.filter(n => !n.isRead).length;

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div 
        className="p-2 text-stone-600 hover:text-[#4a1b1b] hover:bg-stone-100 rounded-full transition-colors cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Bell className="w-5 h-5" />
      </div>
      
      {unreadCount > 0 && (
        <span className="absolute top-1 right-1 w-4 h-4 bg-[#b33d3d] text-white text-[9px] font-bold flex items-center justify-center rounded-full border-2 border-white pointer-events-none">
          {unreadCount}
        </span>
      )}

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-80 bg-white border border-stone-200 shadow-xl rounded-md overflow-hidden z-50">
          <div className="bg-stone-50 px-4 py-3 border-b border-stone-200 flex justify-between items-center">
            <h3 className="font-bold text-stone-800 text-sm">Notifications</h3>
            {unreadCount > 0 && (
              <button 
                onClick={markAllAsRead}
                className="text-[10px] text-[#4a1b1b] font-medium hover:underline"
              >
                Mark all read
              </button>
            )}
          </div>
          
          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-stone-500 text-xs">
                No new notifications.
              </div>
            ) : (
              notifications.map((notif) => (
                <div 
                  key={notif.id} 
                  className={`p-3 border-b border-stone-100 flex gap-3 hover:bg-stone-50 transition-colors ${!notif.isRead ? 'bg-stone-50/50' : ''}`}
                  onClick={() => markAsRead(notif.id)}
                >
                  <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${notif.type === 'order' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'}`}>
                    {notif.type === 'order' ? <Package className="w-4 h-4" /> : <MessageSquare className="w-4 h-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs ${!notif.isRead ? 'font-bold text-stone-800' : 'text-stone-600'}`}>
                      {notif.message}
                    </p>
                    <p className="text-[10px] text-stone-400 mt-1">
                      {notif.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  {!notif.isRead && (
                    <div className="w-2 h-2 bg-[#b33d3d] rounded-full mt-1.5 shrink-0"></div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
