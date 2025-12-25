import { Scissors, Users, ClipboardList, LayoutDashboard, Receipt, Settings, Ruler } from 'lucide-react';
import { NavLink } from '@/components/NavLink';

const navItems = [
  { title: 'Dashboard', url: '/', icon: LayoutDashboard },
  { title: 'Customers', url: '/customers', icon: Users },
  { title: 'Orders', url: '/orders', icon: ClipboardList },
  { title: 'Measurements', url: '/measurements', icon: Ruler },
  { title: 'Billing', url: '/billing', icon: Receipt },
  { title: 'Settings', url: '/settings', icon: Settings },
];

export function AppSidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border/50 bg-sidebar">
      {/* Logo */}
      <div className="flex h-20 items-center gap-3 border-b border-border/50 px-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 animate-pulse-gold">
          <Scissors className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="font-display text-xl font-bold gold-text">Tailor Pro</h1>
          <p className="text-xs text-muted-foreground">Management System</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2 p-4">
        {navItems.map((item) => (
          <NavLink
            key={item.url}
            to={item.url}
            end={item.url === '/'}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sidebar-foreground transition-all duration-300 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            activeClassName="bg-primary/10 text-primary border border-primary/20 gold-glow"
          >
            <item.icon className="h-5 w-5" />
            <span className="font-medium">{item.title}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-border/50 p-4">
        <div className="luxury-card p-4">
          <p className="text-xs text-muted-foreground">Today's Orders</p>
          <p className="font-display text-2xl font-bold text-primary">12</p>
          <p className="text-xs text-success">+3 from yesterday</p>
        </div>
      </div>
    </aside>
  );
}
