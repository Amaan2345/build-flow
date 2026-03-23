import React, { createContext, useContext, useState, useEffect } from 'react';
import { Notification, Booking, BookingStatus, User } from './types';

interface NotificationContextType {
  notifications: Notification[];
  bookings: Booking[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  addBooking: (booking: Omit<Booking, 'id' | 'status' | 'date'>) => void;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  markAsRead: (notificationId: string) => void;
  unreadCount: number;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [user, setUser] = useState<User | null>(null);

  // Sync user state with localStorage
  useEffect(() => {
    const checkUser = () => {
      const savedUser = localStorage.getItem('buildflow_user');
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        if (JSON.stringify(parsed) !== JSON.stringify(user)) {
          setUser(parsed);
        }
      } else if (user) {
        setUser(null);
      }
    };

    checkUser();
    const interval = setInterval(checkUser, 1000); // Poll for changes
    return () => clearInterval(interval);
  }, [user]);

  useEffect(() => {
    const savedNotifications = localStorage.getItem('buildflow_notifications');
    if (savedNotifications) setNotifications(JSON.parse(savedNotifications));

    const savedBookings = localStorage.getItem('buildflow_bookings');
    if (savedBookings) setBookings(JSON.parse(savedBookings));
  }, []);

  useEffect(() => {
    localStorage.setItem('buildflow_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('buildflow_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const addNotification = (notif: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: Notification = {
      ...notif,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const addBooking = (bookingData: Omit<Booking, 'id' | 'status' | 'date'>) => {
    const newBooking: Booking = {
      ...bookingData,
      id: Math.random().toString(36).substr(2, 9),
      status: 'pending',
      date: new Date().toISOString(),
    };
    setBookings(prev => [newBooking, ...prev]);

    // Notify the provider (worker/contractor)
    addNotification({
      userId: bookingData.providerId,
      title: 'New Booking Request',
      message: `${bookingData.customerName} has sent you a booking request.`,
      type: 'booking_request',
      relatedId: newBooking.id,
    });
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus) => {
    let targetBooking: Booking | undefined;
    
    setBookings(prev => {
      const updated = prev.map(b => {
        if (b.id === bookingId) {
          targetBooking = { ...b, status };
          return targetBooking;
        }
        return b;
      });
      
      if (targetBooking) {
        // Notify the customer
        addNotification({
          userId: targetBooking.customerId,
          title: `Booking ${status.charAt(0).toUpperCase() + status.slice(1)}`,
          message: `${targetBooking.providerName} has ${status} your booking request.`,
          type: 'booking_response',
          relatedId: targetBooking.id,
        });
      }
      
      return updated;
    });
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const unreadCount = notifications.filter(n => !n.read && (!user || n.userId === user.id)).length;

  return (
    <NotificationContext.Provider value={{ 
      notifications: notifications.filter(n => !user || n.userId === user.id), 
      bookings, 
      addNotification, 
      addBooking, 
      updateBookingStatus, 
      markAsRead,
      unreadCount
    }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
