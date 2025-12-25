import { useState } from 'react';
import { MainLayout } from '@/components/layout';
import { useCustomerStore } from '@/store/customerStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Ruler, Search, Printer, Edit, User } from 'lucide-react';
import { Customer, Measurement } from '@/types';
import { useToast } from '@/hooks/use-toast';

const measurementLabels: Record<keyof Measurement, string> = {
  chest: 'Chest / Chhati',
  waist: 'Waist / Kamar',
  shoulder: 'Shoulder / Kandha',
  sleeveLength: 'Sleeve Length / Bazu',
  shirtLength: 'Shirt Length / Qameez',
  neck: 'Neck / Gardan',
  trouserLength: 'Trouser Length',
  trouserWaist: 'Trouser Waist',
  thigh: 'Thigh / Raan',
  bottom: 'Bottom / Paincha',
  shalwarLength: 'Shalwar Length',
  shalwarWaist: 'Shalwar Waist',
  coatLength: 'Coat Length',
  coatChest: 'Coat Chest',
};

const Measurements = () => {
  const { customers, updateCustomer } = useCustomerStore();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [editingMeasurements, setEditingMeasurements] = useState<Measurement | null>(null);

  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.includes(searchTerm)
  );

  const handleEditMeasurements = (customer: Customer) => {
    setSelectedCustomer(customer);
    setEditingMeasurements({ ...customer.measurements });
  };

  const handleSaveMeasurements = () => {
    if (!selectedCustomer || !editingMeasurements) return;
    updateCustomer(selectedCustomer.id, { measurements: editingMeasurements });
    toast({ title: 'Measurements updated successfully!' });
    setSelectedCustomer(null);
    setEditingMeasurements(null);
  };

  const handlePrintMeasurements = (customer: Customer) => {
    const m = customer.measurements;
    const measurementContent = `
      ======================================
            CUSTOMER MEASUREMENTS
      ======================================
      
      Customer: ${customer.name}
      Phone: ${customer.phone}
      Address: ${customer.address || 'N/A'}
      
      --------------------------------------
      SHIRT / KAMEEZ MEASUREMENTS
      --------------------------------------
      Chest (Chhati): ${m.chest || '-'} inches
      Waist (Kamar): ${m.waist || '-'} inches
      Shoulder (Kandha): ${m.shoulder || '-'} inches
      Sleeve Length (Bazu): ${m.sleeveLength || '-'} inches
      Shirt Length (Qameez): ${m.shirtLength || '-'} inches
      Neck (Gardan): ${m.neck || '-'} inches
      
      --------------------------------------
      TROUSER MEASUREMENTS
      --------------------------------------
      Length: ${m.trouserLength || '-'} inches
      Waist: ${m.trouserWaist || '-'} inches
      Thigh (Raan): ${m.thigh || '-'} inches
      Bottom (Paincha): ${m.bottom || '-'} inches
      
      --------------------------------------
      SHALWAR MEASUREMENTS
      --------------------------------------
      Length: ${m.shalwarLength || '-'} inches
      Waist: ${m.shalwarWaist || '-'} inches
      
      --------------------------------------
      COAT MEASUREMENTS
      --------------------------------------
      Coat Length: ${m.coatLength || '-'} inches
      Coat Chest: ${m.coatChest || '-'} inches
      
      ======================================
              TAILOR PRO
      ======================================
    `;
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`<pre style="font-family: monospace; padding: 20px;">${measurementContent}</pre>`);
      printWindow.document.close();
      printWindow.print();
    }
    toast({ title: 'Measurements sent to printer' });
  };

  const getMeasurementCount = (m: Measurement) => {
    return Object.values(m).filter((v) => v !== undefined && v > 0).length;
  };

  return (
    <MainLayout title="Measurements" subtitle="View and manage customer measurements">
      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by customer name or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-card border-border"
          />
        </div>
      </div>

      {/* Customer List */}
      {filteredCustomers.length === 0 ? (
        <div className="luxury-card flex flex-col items-center justify-center py-16">
          <Ruler className="h-16 w-16 text-muted-foreground/50" />
          <h3 className="mt-4 font-display text-xl font-semibold">No measurements found</h3>
          <p className="mt-2 text-muted-foreground">Add customers to manage their measurements</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredCustomers.map((customer) => (
            <Card key={customer.id} className="luxury-card hover:border-primary/30 transition-all duration-300">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="font-display text-lg">{customer.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{customer.phone}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="border-primary/30 text-primary">
                    {getMeasurementCount(customer.measurements)} saved
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
                  {customer.measurements.chest && (
                    <div className="flex justify-between bg-muted/30 rounded px-2 py-1">
                      <span className="text-muted-foreground">Chest</span>
                      <span className="font-medium">{customer.measurements.chest}"</span>
                    </div>
                  )}
                  {customer.measurements.waist && (
                    <div className="flex justify-between bg-muted/30 rounded px-2 py-1">
                      <span className="text-muted-foreground">Waist</span>
                      <span className="font-medium">{customer.measurements.waist}"</span>
                    </div>
                  )}
                  {customer.measurements.shoulder && (
                    <div className="flex justify-between bg-muted/30 rounded px-2 py-1">
                      <span className="text-muted-foreground">Shoulder</span>
                      <span className="font-medium">{customer.measurements.shoulder}"</span>
                    </div>
                  )}
                  {customer.measurements.shirtLength && (
                    <div className="flex justify-between bg-muted/30 rounded px-2 py-1">
                      <span className="text-muted-foreground">Length</span>
                      <span className="font-medium">{customer.measurements.shirtLength}"</span>
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1" onClick={() => handleEditMeasurements(customer)}>
                    <Edit className="h-4 w-4 mr-1" /> Edit
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handlePrintMeasurements(customer)}>
                    <Printer className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Edit Measurements Dialog */}
      <Dialog open={!!selectedCustomer} onOpenChange={() => setSelectedCustomer(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-display text-xl flex items-center gap-2">
              <Ruler className="h-5 w-5 text-primary" />
              Edit Measurements - {selectedCustomer?.name}
            </DialogTitle>
          </DialogHeader>
          {editingMeasurements && (
            <div className="space-y-6">
              <div>
                <h4 className="font-medium mb-3 text-primary">Shirt / Kameez</h4>
                <div className="grid grid-cols-2 gap-4">
                  {(['chest', 'waist', 'shoulder', 'sleeveLength', 'shirtLength', 'neck'] as const).map((key) => (
                    <div key={key} className="space-y-1">
                      <label className="text-sm text-muted-foreground">{measurementLabels[key]}</label>
                      <Input
                        type="number"
                        value={editingMeasurements[key] || ''}
                        onChange={(e) => setEditingMeasurements({
                          ...editingMeasurements,
                          [key]: e.target.value ? parseFloat(e.target.value) : undefined,
                        })}
                        placeholder="inches"
                        className="bg-background border-border"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3 text-primary">Trouser</h4>
                <div className="grid grid-cols-2 gap-4">
                  {(['trouserLength', 'trouserWaist', 'thigh', 'bottom'] as const).map((key) => (
                    <div key={key} className="space-y-1">
                      <label className="text-sm text-muted-foreground">{measurementLabels[key]}</label>
                      <Input
                        type="number"
                        value={editingMeasurements[key] || ''}
                        onChange={(e) => setEditingMeasurements({
                          ...editingMeasurements,
                          [key]: e.target.value ? parseFloat(e.target.value) : undefined,
                        })}
                        placeholder="inches"
                        className="bg-background border-border"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3 text-primary">Shalwar</h4>
                <div className="grid grid-cols-2 gap-4">
                  {(['shalwarLength', 'shalwarWaist'] as const).map((key) => (
                    <div key={key} className="space-y-1">
                      <label className="text-sm text-muted-foreground">{measurementLabels[key]}</label>
                      <Input
                        type="number"
                        value={editingMeasurements[key] || ''}
                        onChange={(e) => setEditingMeasurements({
                          ...editingMeasurements,
                          [key]: e.target.value ? parseFloat(e.target.value) : undefined,
                        })}
                        placeholder="inches"
                        className="bg-background border-border"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3 text-primary">Coat</h4>
                <div className="grid grid-cols-2 gap-4">
                  {(['coatLength', 'coatChest'] as const).map((key) => (
                    <div key={key} className="space-y-1">
                      <label className="text-sm text-muted-foreground">{measurementLabels[key]}</label>
                      <Input
                        type="number"
                        value={editingMeasurements[key] || ''}
                        onChange={(e) => setEditingMeasurements({
                          ...editingMeasurements,
                          [key]: e.target.value ? parseFloat(e.target.value) : undefined,
                        })}
                        placeholder="inches"
                        className="bg-background border-border"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setSelectedCustomer(null)}>
                  Cancel
                </Button>
                <Button className="flex-1 gold-glow" onClick={handleSaveMeasurements}>
                  Save Measurements
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
};

export default Measurements;
