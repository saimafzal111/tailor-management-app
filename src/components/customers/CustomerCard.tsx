import { Customer } from '@/types';
import { useOrderStore } from '@/store/orderStore';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Phone, MapPin, Calendar, Edit, Trash2, ShoppingBag } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface CustomerCardProps {
  customer: Customer;
  onEdit: (customer: Customer) => void;
  onDelete: (id: string) => void;
  onViewOrders: (customerId: string) => void;
}

export function CustomerCard({ customer, onEdit, onDelete, onViewOrders }: CustomerCardProps) {
  const { getCustomerOrders } = useOrderStore();
  const orders = getCustomerOrders(customer.id);
  const pendingOrders = orders.filter((o) => o.status !== 'delivered').length;

  return (
    <div className="luxury-card group overflow-hidden transition-all duration-300 hover:border-primary/30 animate-scale-in">
      {/* Header */}
      <div className="relative border-b border-border/30 bg-gradient-to-r from-primary/5 to-transparent p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/20 font-display text-2xl font-bold text-primary">
              {customer.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-foreground">
                {customer.name}
              </h3>
              <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-3.5 w-3.5" />
                <span>{customer.phone}</span>
              </div>
            </div>
          </div>
          {pendingOrders > 0 && (
            <Badge className="bg-warning/20 text-warning border border-warning/30">
              {pendingOrders} Pending
            </Badge>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute right-4 top-4 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 hover:bg-primary/20 hover:text-primary"
            onClick={() => onEdit(customer)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 hover:bg-destructive/20 hover:text-destructive"
            onClick={() => onDelete(customer.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        {customer.address && (
          <div className="mb-4 flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{customer.address}</span>
          </div>
        )}

        {/* Stats */}
        <div className="mb-4 grid grid-cols-2 gap-4">
          <div className="rounded-lg bg-secondary/50 p-3 text-center">
            <p className="text-2xl font-bold text-foreground">{orders.length}</p>
            <p className="text-xs text-muted-foreground">Total Orders</p>
          </div>
          <div className="rounded-lg bg-secondary/50 p-3 text-center">
            <p className="text-2xl font-bold text-primary">
              Rs {orders.reduce((acc, o) => acc + o.stitchingCharge, 0).toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">Total Spent</p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" />
            <span>Added {format(customer.createdAt, 'MMM dd, yyyy')}</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-primary/30 text-primary hover:bg-primary/10"
            onClick={() => onViewOrders(customer.id)}
          >
            <ShoppingBag className="mr-2 h-4 w-4" />
            Orders
          </Button>
        </div>
      </div>
    </div>
  );
}
