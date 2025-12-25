import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { customerFormSchema, CustomerFormData, Measurement } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Ruler, User, Phone, MapPin } from 'lucide-react';

interface CustomerFormProps {
  defaultValues?: CustomerFormData;
  onSubmit: (data: CustomerFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const measurementFields: { key: keyof Measurement; label: string; group: string }[] = [
  // Shirt measurements
  { key: 'chest', label: 'Chest', group: 'shirt' },
  { key: 'waist', label: 'Waist', group: 'shirt' },
  { key: 'shoulder', label: 'Shoulder', group: 'shirt' },
  { key: 'sleeveLength', label: 'Sleeve Length', group: 'shirt' },
  { key: 'shirtLength', label: 'Shirt Length', group: 'shirt' },
  { key: 'neck', label: 'Neck', group: 'shirt' },
  // Trouser measurements
  { key: 'trouserLength', label: 'Length', group: 'trouser' },
  { key: 'trouserWaist', label: 'Waist', group: 'trouser' },
  { key: 'thigh', label: 'Thigh', group: 'trouser' },
  { key: 'bottom', label: 'Bottom', group: 'trouser' },
  // Shalwar measurements
  { key: 'shalwarLength', label: 'Length', group: 'shalwar' },
  { key: 'shalwarWaist', label: 'Waist', group: 'shalwar' },
  // Coat measurements
  { key: 'coatLength', label: 'Length', group: 'coat' },
  { key: 'coatChest', label: 'Chest', group: 'coat' },
];

export function CustomerForm({ defaultValues, onSubmit, onCancel, isLoading }: CustomerFormProps) {
  const form = useForm<CustomerFormData>({
    resolver: zodResolver(customerFormSchema),
    defaultValues: defaultValues || {
      name: '',
      phone: '',
      address: '',
      measurements: {},
    },
  });

  const renderMeasurementFields = (group: string) => {
    return measurementFields
      .filter((field) => field.group === group)
      .map((field) => (
        <FormField
          key={field.key}
          control={form.control}
          name={`measurements.${field.key}`}
          render={({ field: formField }) => (
            <FormItem>
              <FormLabel className="text-xs text-muted-foreground">{field.label}</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input
                    type="number"
                    placeholder="0"
                    className="input-luxury pr-10"
                    {...formField}
                    value={formField.value || ''}
                    onChange={(e) => formField.onChange(e.target.value ? Number(e.target.value) : undefined)}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                    in
                  </span>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      ));
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic Info */}
        <div className="luxury-card p-6">
          <div className="mb-4 flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-semibold">Basic Information</h3>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter customer name" className="input-luxury" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input placeholder="03XX-XXXXXXX" className="input-luxury pl-10" {...field} />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem className="md:col-span-2">
                  <FormLabel>Address (Optional)</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input placeholder="Enter address" className="input-luxury pl-10" {...field} />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* Measurements */}
        <div className="luxury-card p-6">
          <div className="mb-4 flex items-center gap-2">
            <Ruler className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-semibold">Measurements</h3>
          </div>
          <Tabs defaultValue="shirt" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-secondary/50">
              <TabsTrigger value="shirt" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Shirt
              </TabsTrigger>
              <TabsTrigger value="trouser" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Trouser
              </TabsTrigger>
              <TabsTrigger value="shalwar" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Shalwar
              </TabsTrigger>
              <TabsTrigger value="coat" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Coat
              </TabsTrigger>
            </TabsList>
            <TabsContent value="shirt" className="mt-4">
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {renderMeasurementFields('shirt')}
              </div>
            </TabsContent>
            <TabsContent value="trouser" className="mt-4">
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {renderMeasurementFields('trouser')}
              </div>
            </TabsContent>
            <TabsContent value="shalwar" className="mt-4">
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {renderMeasurementFields('shalwar')}
              </div>
            </TabsContent>
            <TabsContent value="coat" className="mt-4">
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {renderMeasurementFields('coat')}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={onCancel} className="border-border">
            Cancel
          </Button>
          <Button type="submit" className="gold-glow" disabled={isLoading}>
            {isLoading ? 'Saving...' : defaultValues ? 'Update Customer' : 'Add Customer'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
