import { NavLink } from 'react-router-dom';
import { Users, Stethoscope, LayoutDashboard } from 'lucide-react';
import { cn } from '../../lib/utils';

const items = [
  { to: '/', label: 'ผู้ป่วย', icon: Users },
  { to: '/check', label: 'เช็กด่วน', icon: Stethoscope },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
];

export function MobileTabBar() {
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-slate-200 pb-safe">
      <div className="grid grid-cols-3">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center justify-center gap-1 min-h-[52px] pt-2 text-[11px] font-medium transition-colors',
                isActive ? 'text-[color:var(--accent)]' : 'text-slate-500 active:text-slate-800'
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={22} strokeWidth={isActive ? 2.4 : 2} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
