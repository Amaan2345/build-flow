import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order, Product } from './types';
import { useNotifications } from './NotificationContext';

interface OrderContextType {
  orders: Order[];
  addOrder: (product: Product, quantity: number) => void;
  confirmOrders: (customerName: string) => void;
  removeOrder: (orderId: string) => void;
  clearOrders: () => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const { addNotification } = useNotifications();

  useEffect(() => {
    const savedOrders = localStorage.getItem('buildflow_orders');
    if (savedOrders) setOrders(JSON.parse(savedOrders));
  }, []);

  useEffect(() => {
    localStorage.setItem('buildflow_orders', JSON.stringify(orders));
  }, [orders]);

  const addOrder = (product: Product, quantity: number) => {
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'product',
      itemId: product.id,
      quantity,
      status: 'pending',
      date: new Date().toISOString(),
    };

    setOrders(prev => [newOrder, ...prev]);

    // Add a notification for the user
    addNotification({
      userId: 'current-user', // In a real app, this would be the current user's ID
      title: 'Item Added',
      message: `${quantity}x ${product.name} added to your order list.`,
      type: 'system',
    });
  };

  const confirmOrders = (customerName: string) => {
    // In a real app, we would update the status of pending orders to 'confirmed'
    // and notify the contractor.
    setOrders(prev => prev.map(o => o.status === 'pending' ? { ...o, status: 'confirmed' } : o));

    // Notify the contractor (mock ID)
    addNotification({
      userId: 'contractor-1', // Mock contractor ID
      title: 'New Material Order',
      message: `${customerName} has placed a new order for materials.`,
      type: 'system',
    });
  };

  const removeOrder = (orderId: string) => {
    setOrders(prev => prev.filter(o => o.id !== orderId));
  };

  const clearOrders = () => {
    setOrders([]);
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, confirmOrders, removeOrder, clearOrders, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};
