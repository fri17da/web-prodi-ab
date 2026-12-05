import React from 'react';
import { createRoot } from 'react-dom/client';
import MainApp from './components/MainApp';

const container = document.getElementById('app');
if (container) {
  const root = createRoot(container);
  root.render(<MainApp />);
}
