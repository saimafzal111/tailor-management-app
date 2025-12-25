import { useState } from 'react';
import { MainLayout } from '@/components/layout';
import { OrderForm, OrderCard } from '@/components/orders';
import { useOrderStore } from '@/store/orderStore';
import { OrderFormData } from '@/types';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Plus, ClipboardList } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Orders = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { orders, addOrder, deleteOrder } = useOrderStore();
  const { toast } = useToast();

  const handleSubmit = (data: OrderFormData) => {
    addOrder(data);
    toast({ title: 'Order created successfully!' });
    setIsOpen(false);
  };

  const handleDelete = (id: string) => {
    deleteOrder(id);
    toast({ title: 'Order deleted', variant: 'destructive' });
  };

  const sortedOrders = [...orders].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  return (
    <MainLayout title="Orders" subtitle="Track and manage all orders">
      <div className="mb-6 flex items-center justify-between">
        <p className="text-muted-foreground">{orders.length} orders</p>
        <Button onClick={() => setIsOpen(true)} className="gold-glow">
          <Plus className="mr-2 h-4 w-4" /> New Order
        </Button>
      </div>

      {orders.length === 0 ? (
        <div className="luxury-card flex flex-col items-center justify-center py-16">
          <ClipboardList className="h-16 w-16 text-muted-foreground/50" />
          <h3 className="mt-4 font-display text-xl font-semibold">No orders yet</h3>
          <p className="mt-2 text-muted-foreground">Create your first order</p>
          <Button onClick={() => setIsOpen(true)} className="mt-4 gold-glow">
            <Plus className="mr-2 h-4 w-4" /> New Order
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {sortedOrders.map((order) => (
            <OrderCard key={order.id} order={order} onDelete={handleDelete} />
          ))}
        </div>
      )}

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">Create New Order</DialogTitle>
          </DialogHeader>
          <OrderForm onSubmit={handleSubmit} onCancel={() => setIsOpen(false)} />
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
};

export default Orders;
