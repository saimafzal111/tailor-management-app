import { Order, dressTypeLabels, statusLabels, OrderStatus } from '@/types';
import { useCustomerStore } from '@/store/customerStore';
import { useOrderStore } from '@/store/orderStore';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Clock, CreditCard, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface OrderCardProps {
  order: Order;
  onDelete: (id: string) => void;
}

export function OrderCard({ order, onDelete }: OrderCardProps) {
  const { getCustomer } = useCustomerStore();
  const { updateOrderStatus } = useOrderStore();
  const customer = getCustomer(order.customerId);

  const getStatusClass = (status: OrderStatus) => {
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

  const handleStatusChange = (status: OrderStatus) => {
    updateOrderStatus(order.id, status);
  };

  return (
    <div className="luxury-card group overflow-hidden transition-all duration-300 hover:border-primary/30 animate-scale-in">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/30 bg-gradient-to-r from-primary/5 to-transparent p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 font-display text-lg font-bold text-primary">
            {customer?.name.charAt(0).toUpperCase() || '?'}
          </div>
          <div>
            <p className="font-medium text-foreground">{customer?.name || 'Unknown Customer'}</p>
            <p className="text-xs text-muted-foreground">{customer?.phone}</p>
          </div>
        </div>
        <Badge className={cn('border', getStatusClass(order.status))}>
          {statusLabels[order.status]}
        </Badge>
      </div>

      {/* Body */}
      <div className="p-4">
        {/* Order Info */}
        <div className="mb-4">
          <h4 className="font-display text-lg font-semibold text-foreground">
            {dressTypeLabels[order.dressType]}
          </h4>
          <p className="text-sm text-muted-foreground">Quantity: {order.quantity}</p>
          {order.description && (
            <p className="mt-2 text-sm text-muted-foreground italic">"{order.description}"</p>
          )}
        </div>

        {/* Dates */}
        <div className="mb-4 grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Order: {format(order.orderDate, 'MMM dd')}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Delivery: {format(order.deliveryDate, 'MMM dd')}</span>
          </div>
        </div>

        {/* Billing Summary */}
        <div className="mb-4 rounded-lg bg-secondary/50 p-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Stitching:</span>
            <span className="font-medium text-foreground">Rs {order.stitchingCharge.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Advance:</span>
            <span className="font-medium text-success">- Rs {order.advancePayment.toLocaleString()}</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-border/30 pt-2">
            <span className="font-medium text-foreground">Remaining:</span>
            <span className="font-display text-lg font-bold text-primary">
              Rs {order.remainingAmount.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <Select value={order.status} onValueChange={handleStatusChange}>
            <SelectTrigger className="w-36 input-luxury">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="ready">Ready</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
            </SelectContent>
          </Select>
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 hover:bg-destructive/20 hover:text-destructive"
            onClick={() => onDelete(order.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
