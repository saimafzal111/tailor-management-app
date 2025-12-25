import { MainLayout } from '@/components/layout';
import { StatsCard, RecentOrders } from '@/components/dashboard';
import { useCustomerStore } from '@/store/customerStore';
import { useOrderStore } from '@/store/orderStore';
import { Users, ClipboardList, CreditCard, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const { customers } = useCustomerStore();
  const { orders } = useOrderStore();

  const pendingOrders = orders.filter((o) => o.status === 'pending').length;
  const readyOrders = orders.filter((o) => o.status === 'ready').length;
  const totalRevenue = orders.reduce((acc, o) => acc + o.stitchingCharge, 0);
  const pendingPayments = orders.reduce((acc, o) => acc + o.remainingAmount, 0);

  return (
    <MainLayout title="Dashboard" subtitle="Welcome back! Here's your business overview">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Customers" value={customers.length} icon={Users} change="+2 this week" changeType="positive" />
        <StatsCard title="Active Orders" value={pendingOrders + readyOrders} icon={ClipboardList} change={`${pendingOrders} pending`} changeType="neutral" />
        <StatsCard title="Total Revenue" value={`Rs ${totalRevenue.toLocaleString()}`} icon={CreditCard} change="+12% this month" changeType="positive" />
        <StatsCard title="Pending Payments" value={`Rs ${pendingPayments.toLocaleString()}`} icon={CheckCircle} change="Collect soon" changeType="negative" />
      </div>
      <div className="mt-8">
        <RecentOrders orders={orders.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())} />
      </div>
    </MainLayout>
  );
};

export default Dashboard;
