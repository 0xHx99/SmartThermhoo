import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { MobileTabBar } from './MobileTabBar';

export function AppLayout() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 pb-28 md:pb-12">
        <Outlet />
      </main>
      <MobileTabBar />
    </div>
  );
}
