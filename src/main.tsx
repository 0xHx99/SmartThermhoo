import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import App from './App';
import { queryClient } from './lib/queryClient';
import './index.css';

function render() {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <BrowserRouter>
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </BrowserRouter>
    </React.StrictMode>
  );
}

async function startMockApi() {
  const { worker } = await import('./mocks/browser');
  await worker.start({ onUnhandledRequest: 'bypass' });
}

async function bootstrap() {
  // อย่าให้ service worker ที่ค้าง/ล้มเหลวทำให้หน้าว่าง — mount ภายใน 4 วินาทีเสมอ
  await Promise.race([
    startMockApi().catch((err) => console.error('[MSW] start failed:', err)),
    new Promise((resolve) => setTimeout(resolve, 4000)),
  ]);
  render();
}

bootstrap();
