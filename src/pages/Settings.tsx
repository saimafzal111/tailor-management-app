import { useState } from 'react';
import { MainLayout } from '@/components/layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Store, Bell, Palette, Database, Save, Trash2, Download, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useOrderStore } from '@/store/orderStore';
import { useCustomerStore } from '@/store/customerStore';

const Settings = () => {
  const { toast } = useToast();
  const { orders } = useOrderStore();
  const { customers } = useCustomerStore();
  
  const [shopSettings, setShopSettings] = useState({
    shopName: 'Tailor Pro',
    ownerName: '',
    phone: '',
    address: '',
    whatsappEnabled: false,
    smsEnabled: false,
  });

  const [notificationSettings, setNotificationSettings] = useState({
    orderReady: true,
    paymentReminder: true,
    deliveryReminder: true,
  });

  const handleSaveShopSettings = () => {
    localStorage.setItem('tailor-shop-settings', JSON.stringify(shopSettings));
    toast({ title: 'Shop settings saved successfully!' });
  };

  const handleSaveNotifications = () => {
    localStorage.setItem('tailor-notification-settings', JSON.stringify(notificationSettings));
    toast({ title: 'Notification preferences saved!' });
  };

  const handleExportData = () => {
    const data = {
      customers,
      orders,
      shopSettings,
      exportDate: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tailor-pro-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: 'Data exported successfully!' });
  };

  const handleClearAllData = () => {
    if (window.confirm('Are you sure you want to delete ALL data? This action cannot be undone!')) {
      localStorage.removeItem('tailor-customers');
      localStorage.removeItem('tailor-orders');
      localStorage.removeItem('tailor-shop-settings');
      localStorage.removeItem('tailor-notification-settings');
      toast({ title: 'All data cleared', description: 'Please refresh the page', variant: 'destructive' });
    }
  };

  return (
    <MainLayout title="Settings" subtitle="Configure your tailor shop">
      <Tabs defaultValue="shop" className="space-y-6">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="shop" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
            <Store className="h-4 w-4 mr-2" /> Shop
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
            <Bell className="h-4 w-4 mr-2" /> Notifications
          </TabsTrigger>
          <TabsTrigger value="data" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
            <Database className="h-4 w-4 mr-2" /> Data
          </TabsTrigger>
        </TabsList>

        {/* Shop Settings */}
        <TabsContent value="shop">
          <Card className="luxury-card">
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                <Store className="h-5 w-5 text-primary" /> Shop Information
              </CardTitle>
              <CardDescription>Update your shop details for invoices and customer communication</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="shopName">Shop Name</Label>
                  <Input
                    id="shopName"
                    value={shopSettings.shopName}
                    onChange={(e) => setShopSettings({ ...shopSettings, shopName: e.target.value })}
                    className="bg-background border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ownerName">Owner Name</Label>
                  <Input
                    id="ownerName"
                    value={shopSettings.ownerName}
                    onChange={(e) => setShopSettings({ ...shopSettings, ownerName: e.target.value })}
                    className="bg-background border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={shopSettings.phone}
                    onChange={(e) => setShopSettings({ ...shopSettings, phone: e.target.value })}
                    className="bg-background border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Shop Address</Label>
                  <Input
                    id="address"
                    value={shopSettings.address}
                    onChange={(e) => setShopSettings({ ...shopSettings, address: e.target.value })}
                    className="bg-background border-border"
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Messaging Integration</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>WhatsApp Notifications</Label>
                    <p className="text-sm text-muted-foreground">Send order updates via WhatsApp</p>
                  </div>
                  <Switch
                    checked={shopSettings.whatsappEnabled}
                    onCheckedChange={(checked) => setShopSettings({ ...shopSettings, whatsappEnabled: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>SMS Notifications</Label>
                    <p className="text-sm text-muted-foreground">Send order updates via SMS</p>
                  </div>
                  <Switch
                    checked={shopSettings.smsEnabled}
                    onCheckedChange={(checked) => setShopSettings({ ...shopSettings, smsEnabled: checked })}
                  />
                </div>
              </div>

              <Button onClick={handleSaveShopSettings} className="gold-glow">
                <Save className="h-4 w-4 mr-2" /> Save Shop Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notification Settings */}
        <TabsContent value="notifications">
          <Card className="luxury-card">
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                <Bell className="h-5 w-5 text-primary" /> Notification Preferences
              </CardTitle>
              <CardDescription>Choose which notifications to send to customers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Order Ready Notification</Label>
                    <p className="text-sm text-muted-foreground">"Your suit is ready for pickup"</p>
                  </div>
                  <Switch
                    checked={notificationSettings.orderReady}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, orderReady: checked })}
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Payment Reminder</Label>
                    <p className="text-sm text-muted-foreground">Remind customers about pending payments</p>
                  </div>
                  <Switch
                    checked={notificationSettings.paymentReminder}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, paymentReminder: checked })}
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Delivery Reminder</Label>
                    <p className="text-sm text-muted-foreground">Notify when delivery date is approaching</p>
                  </div>
                  <Switch
                    checked={notificationSettings.deliveryReminder}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, deliveryReminder: checked })}
                  />
                </div>
              </div>

              <Button onClick={handleSaveNotifications} className="gold-glow">
                <Save className="h-4 w-4 mr-2" /> Save Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Data Management */}
        <TabsContent value="data">
          <Card className="luxury-card">
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                <Database className="h-5 w-5 text-primary" /> Data Management
              </CardTitle>
              <CardDescription>Backup, restore, and manage your data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="luxury-card p-4">
                  <h4 className="font-medium mb-1">Customers</h4>
                  <p className="font-display text-3xl font-bold text-primary">{customers.length}</p>
                </div>
                <div className="luxury-card p-4">
                  <h4 className="font-medium mb-1">Orders</h4>
                  <p className="font-display text-3xl font-bold text-primary">{orders.length}</p>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Export All Data</h4>
                    <p className="text-sm text-muted-foreground">Download a backup of all your data</p>
                  </div>
                  <Button variant="outline" onClick={handleExportData}>
                    <Download className="h-4 w-4 mr-2" /> Export
                  </Button>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-destructive">Clear All Data</h4>
                    <p className="text-sm text-muted-foreground">Permanently delete all customers and orders</p>
                  </div>
                  <Button variant="destructive" onClick={handleClearAllData}>
                    <Trash2 className="h-4 w-4 mr-2" /> Clear Data
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </MainLayout>
  );
};

export default Settings;
