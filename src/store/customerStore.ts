import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Customer, CustomerFormData } from '@/types';

interface CustomerState {
  customers: Customer[];
  addCustomer: (data: CustomerFormData) => Customer;
  updateCustomer: (id: string, data: Partial<CustomerFormData>) => void;
  deleteCustomer: (id: string) => void;
  getCustomer: (id: string) => Customer | undefined;
}

export const useCustomerStore = create<CustomerState>()(
  persist(
    (set, get) => ({
      customers: [],
      
      addCustomer: (data) => {
        const newCustomer: Customer = {
          ...data,
          id: crypto.randomUUID(),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set((state) => ({
          customers: [...state.customers, newCustomer],
        }));
        return newCustomer;
      },
      
      updateCustomer: (id, data) => {
        set((state) => ({
          customers: state.customers.map((customer) =>
            customer.id === id
              ? { ...customer, ...data, updatedAt: new Date() }
              : customer
          ),
        }));
      },
      
      deleteCustomer: (id) => {
        set((state) => ({
          customers: state.customers.filter((customer) => customer.id !== id),
        }));
      },
      
      getCustomer: (id) => {
        return get().customers.find((customer) => customer.id === id);
      },
    }),
    {
      name: 'tailor-customers',
      partialize: (state) => ({
        customers: state.customers.map((c) => ({
          ...c,
          createdAt: c.createdAt.toISOString(),
          updatedAt: c.updatedAt.toISOString(),
        })),
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.customers = state.customers.map((c: any) => ({
            ...c,
            createdAt: new Date(c.createdAt),
            updatedAt: new Date(c.updatedAt),
          }));
        }
      },
    }
  )
);
