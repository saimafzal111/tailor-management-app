import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Order, OrderFormData, OrderStatus } from '@/types';

interface OrderState {
  orders: Order[];
  addOrder: (data: OrderFormData) => Order;
  updateOrder: (id: string, data: Partial<Order>) => void;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  deleteOrder: (id: string) => void;
  getOrder: (id: string) => Order | undefined;
  getCustomerOrders: (customerId: string) => Order[];
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      
      addOrder: (data) => {
        const remainingAmount = data.stitchingCharge - data.advancePayment;
        const newOrder: Order = {
          ...data,
          id: crypto.randomUUID(),
          orderDate: new Date(),
          status: 'pending',
          remainingAmount: Math.max(0, remainingAmount),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set((state) => ({
          orders: [...state.orders, newOrder],
        }));
        return newOrder;
      },
      
      updateOrder: (id, data) => {
        set((state) => ({
          orders: state.orders.map((order) => {
            if (order.id !== id) return order;
            
            const updatedOrder = { ...order, ...data, updatedAt: new Date() };
            
            // Recalculate remaining amount if charges changed
            if (data.stitchingCharge !== undefined || data.advancePayment !== undefined) {
              const stitchingCharge = data.stitchingCharge ?? order.stitchingCharge;
              const advancePayment = data.advancePayment ?? order.advancePayment;
              updatedOrder.remainingAmount = Math.max(0, stitchingCharge - advancePayment);
            }
            
            return updatedOrder;
          }),
        }));
      },
      
      updateOrderStatus: (id, status) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id
              ? { ...order, status, updatedAt: new Date() }
              : order
          ),
        }));
      },
      
      deleteOrder: (id) => {
        set((state) => ({
          orders: state.orders.filter((order) => order.id !== id),
        }));
      },
      
      getOrder: (id) => {
        return get().orders.find((order) => order.id === id);
      },
      
      getCustomerOrders: (customerId) => {
        return get().orders.filter((order) => order.customerId === customerId);
      },
    }),
    {
      name: 'tailor-orders',
      partialize: (state) => ({
        orders: state.orders.map((o) => ({
          ...o,
          orderDate: o.orderDate.toISOString(),
          deliveryDate: o.deliveryDate.toISOString(),
          createdAt: o.createdAt.toISOString(),
          updatedAt: o.updatedAt.toISOString(),
        })),
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.orders = state.orders.map((o: any) => ({
            ...o,
            orderDate: new Date(o.orderDate),
            deliveryDate: new Date(o.deliveryDate),
            createdAt: new Date(o.createdAt),
            updatedAt: new Date(o.updatedAt),
          }));
        }
      },
    }
  )
);
