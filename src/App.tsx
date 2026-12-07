import { Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { HomePage } from './pages/HomePage';
import { PatientPage } from './pages/PatientPage';
import { DashboardPage } from './pages/DashboardPage';
import { CheckPage } from './pages/CheckPage';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/patient/:id" element={<PatientPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/check" element={<CheckPage />} />
        <Route path="*" element={<div className="py-16 text-center text-slate-500">ไม่พบหน้านี้</div>} />
      </Route>
    </Routes>
  );
}
