import { Order, dressTypeLabels, statusLabels } from '@/types';
import { useCustomerStore } from '@/store/customerStore';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface RecentOrdersProps {
  orders: Order[];
}

export function RecentOrders({ orders }: RecentOrdersProps) {
  const { getCustomer } = useCustomerStore();

  const getStatusClass = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'status-pending';
      case 'in_progress':
        return 'status-progress';
      case 'ready':
        return 'status-ready';
      case 'delivered':
        return 'status-delivered';
    }
  };

  return (
    <div className="luxury-card overflow-hidden">
      <div className="border-b border-border/50 p-6">
        <h2 className="font-display text-xl font-semibold">Recent Orders</h2>
        <p className="text-sm text-muted-foreground">Latest orders from your customers</p>
      </div>
      <div className="divide-y divide-border/30">
        {orders.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            No orders yet. Start by adding a customer and creating an order.
          </div>
        ) : (
          orders.slice(0, 5).map((order, index) => {
            const customer = getCustomer(order.customerId);
            return (
              <div
                key={order.id}
                className="flex items-center justify-between p-4 transition-colors hover:bg-secondary/30 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <span className="font-display text-lg font-bold text-primary">
                      {customer?.name.charAt(0).toUpperCase() || '?'}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{customer?.name || 'Unknown'}</p>
                    <p className="text-sm text-muted-foreground">
                      {dressTypeLabels[order.dressType]} × {order.quantity}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className={cn('border', getStatusClass(order.status))}>
                    {statusLabels[order.status]}
                  </Badge>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {format(order.deliveryDate, 'MMM dd')}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
