import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { App } from './App.tsx';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Không tìm thấy phần tử gốc #root để khởi tạo giao diện.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
