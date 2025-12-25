import { useState } from 'react';
import { MainLayout } from '@/components/layout';
import { CustomerForm, CustomerCard } from '@/components/customers';
import { useCustomerStore } from '@/store/customerStore';
import { Customer, CustomerFormData } from '@/types';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Plus, Users } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

const Customers = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const { customers, addCustomer, updateCustomer, deleteCustomer } = useCustomerStore();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (data: CustomerFormData) => {
    if (editingCustomer) {
      updateCustomer(editingCustomer.id, data);
      toast({ title: 'Customer updated successfully!' });
    } else {
      addCustomer(data);
      toast({ title: 'Customer added successfully!' });
    }
    setIsOpen(false);
    setEditingCustomer(null);
  };

  const handleEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setIsOpen(true);
  };

  const handleDelete = (id: string) => {
    deleteCustomer(id);
    toast({ title: 'Customer deleted', variant: 'destructive' });
  };

  return (
    <MainLayout title="Customers" subtitle="Manage your customer database">
      <div className="mb-6 flex items-center justify-between">
        <p className="text-muted-foreground">{customers.length} customers</p>
        <Button onClick={() => setIsOpen(true)} className="gold-glow">
          <Plus className="mr-2 h-4 w-4" /> Add Customer
        </Button>
      </div>

      {customers.length === 0 ? (
        <div className="luxury-card flex flex-col items-center justify-center py-16">
          <Users className="h-16 w-16 text-muted-foreground/50" />
          <h3 className="mt-4 font-display text-xl font-semibold">No customers yet</h3>
          <p className="mt-2 text-muted-foreground">Add your first customer to get started</p>
          <Button onClick={() => setIsOpen(true)} className="mt-4 gold-glow">
            <Plus className="mr-2 h-4 w-4" /> Add Customer
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {customers.map((customer) => (
            <CustomerCard key={customer.id} customer={customer} onEdit={handleEdit} onDelete={handleDelete} onViewOrders={(id) => navigate(`/orders?customer=${id}`)} />
          ))}
        </div>
      )}

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">{editingCustomer ? 'Edit Customer' : 'Add New Customer'}</DialogTitle>
          </DialogHeader>
          <CustomerForm defaultValues={editingCustomer || undefined} onSubmit={handleSubmit} onCancel={() => { setIsOpen(false); setEditingCustomer(null); }} />
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
};

export default Customers;
