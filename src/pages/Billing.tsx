import { useState } from 'react';
import { MainLayout } from '@/components/layout';
import { useOrderStore } from '@/store/orderStore';
import { useCustomerStore } from '@/store/customerStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Receipt, CreditCard, CheckCircle, AlertCircle, Printer, Search, IndianRupee } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { dressTypeLabels, statusLabels, Order } from '@/types';

const Billing = () => {
  const { orders, updateOrder } = useOrderStore();
  const { customers } = useCustomerStore();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [paymentAmount, setPaymentAmount] = useState('');

  const getCustomerName = (customerId: string) => {
    const customer = customers.find((c) => c.id === customerId);
    return customer?.name || 'Unknown Customer';
  };

  const pendingPayments = orders.filter((o) => o.remainingAmount > 0);
  const totalPending = pendingPayments.reduce((acc, o) => acc + o.remainingAmount, 0);
  const totalCollected = orders.reduce((acc, o) => acc + o.advancePayment, 0);
  const totalRevenue = orders.reduce((acc, o) => acc + o.stitchingCharge, 0);

  const filteredOrders = orders.filter((order) => {
    const customerName = getCustomerName(order.customerId).toLowerCase();
    return customerName.includes(searchTerm.toLowerCase()) || order.id.includes(searchTerm);
  });

  const handleCollectPayment = () => {
    if (!selectedOrder) return;
    const amount = parseFloat(paymentAmount);
    if (isNaN(amount) || amount <= 0) {
      toast({ title: 'Invalid amount', variant: 'destructive' });
      return;
    }
    if (amount > selectedOrder.remainingAmount) {
      toast({ title: 'Amount exceeds remaining balance', variant: 'destructive' });
      return;
    }
    updateOrder(selectedOrder.id, {
      advancePayment: selectedOrder.advancePayment + amount,
    });
    toast({ title: `Rs ${amount.toLocaleString()} collected successfully!` });
    setSelectedOrder(null);
    setPaymentAmount('');
  };

  const handlePrintInvoice = (order: Order) => {
    const customer = customers.find((c) => c.id === order.customerId);
    const invoiceContent = `
      ======================================
              TAILOR PRO INVOICE
      ======================================
      
      Customer: ${customer?.name || 'N/A'}
      Phone: ${customer?.phone || 'N/A'}
      Address: ${customer?.address || 'N/A'}
      
      --------------------------------------
      ORDER DETAILS
      --------------------------------------
      Order ID: ${order.id.slice(0, 8)}
      Dress Type: ${dressTypeLabels[order.dressType]}
      Quantity: ${order.quantity}
      Order Date: ${format(order.orderDate, 'dd MMM yyyy')}
      Delivery: ${format(order.deliveryDate, 'dd MMM yyyy')}
      Status: ${statusLabels[order.status]}
      
      --------------------------------------
      BILLING
      --------------------------------------
      Stitching Charge: Rs ${order.stitchingCharge.toLocaleString()}
      Advance Paid: Rs ${order.advancePayment.toLocaleString()}
      Remaining: Rs ${order.remainingAmount.toLocaleString()}
      
      ======================================
              Thank you for your business!
      ======================================
    `;
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`<pre style="font-family: monospace; padding: 20px;">${invoiceContent}</pre>`);
      printWindow.document.close();
      printWindow.print();
    }
    toast({ title: 'Invoice sent to printer' });
  };

  return (
    <MainLayout title="Billing" subtitle="Manage payments and invoices">
      {/* Summary Cards */}
      <div className="grid gap-6 md:grid-cols-3 mb-8">
        <Card className="luxury-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
            <CreditCard className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="font-display text-2xl font-bold gold-text">Rs {totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">{orders.length} total orders</p>
          </CardContent>
        </Card>

        <Card className="luxury-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Amount Collected</CardTitle>
            <CheckCircle className="h-5 w-5 text-success" />
          </CardHeader>
          <CardContent>
            <div className="font-display text-2xl font-bold text-success">Rs {totalCollected.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">{Math.round((totalCollected / totalRevenue) * 100) || 0}% of total</p>
          </CardContent>
        </Card>

        <Card className="luxury-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Payments</CardTitle>
            <AlertCircle className="h-5 w-5 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="font-display text-2xl font-bold text-destructive">Rs {totalPending.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">{pendingPayments.length} orders pending</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by customer name or order ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-card border-border"
          />
        </div>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="luxury-card flex flex-col items-center justify-center py-16">
          <Receipt className="h-16 w-16 text-muted-foreground/50" />
          <h3 className="mt-4 font-display text-xl font-semibold">No billing records</h3>
          <p className="mt-2 text-muted-foreground">Create orders to see billing information</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <Card key={order.id} className="luxury-card hover:border-primary/30 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-display font-semibold text-lg">{getCustomerName(order.customerId)}</h3>
                      <Badge variant={order.remainingAmount > 0 ? 'destructive' : 'default'} className={order.remainingAmount === 0 ? 'bg-success text-success-foreground' : ''}>
                        {order.remainingAmount > 0 ? 'Pending' : 'Paid'}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span>{dressTypeLabels[order.dressType]} × {order.quantity}</span>
                      <span>•</span>
                      <span>Order: {format(order.orderDate, 'dd MMM yyyy')}</span>
                      <span>•</span>
                      <span>Status: {statusLabels[order.status]}</span>
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Total: Rs {order.stitchingCharge.toLocaleString()}</p>
                      <p className="font-display font-bold text-lg">
                        {order.remainingAmount > 0 ? (
                          <span className="text-destructive">Due: Rs {order.remainingAmount.toLocaleString()}</span>
                        ) : (
                          <span className="text-success">Fully Paid</span>
                        )}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      {order.remainingAmount > 0 && (
                        <Button
                          size="sm"
                          onClick={() => setSelectedOrder(order)}
                          className="gold-glow"
                        >
                          <IndianRupee className="h-4 w-4 mr-1" /> Collect
                        </Button>
                      )}
                      <Button size="sm" variant="outline" onClick={() => handlePrintInvoice(order)}>
                        <Printer className="h-4 w-4 mr-1" /> Invoice
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Payment Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">Collect Payment</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div className="luxury-card p-4">
                <div className="flex justify-between mb-2">
                  <span className="text-muted-foreground">Customer</span>
                  <span className="font-medium">{getCustomerName(selectedOrder.customerId)}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-muted-foreground">Total Charge</span>
                  <span>Rs {selectedOrder.stitchingCharge.toLocaleString()}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-muted-foreground">Already Paid</span>
                  <span className="text-success">Rs {selectedOrder.advancePayment.toLocaleString()}</span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between">
                  <span className="font-medium">Remaining Balance</span>
                  <span className="font-display font-bold text-primary">Rs {selectedOrder.remainingAmount.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Payment Amount</label>
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  className="bg-background border-border"
                />
                <Button className="w-full gold-glow mt-4" onClick={handleCollectPayment}>
                  <CheckCircle className="h-4 w-4 mr-2" /> Collect Payment
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
};

export default Billing;
