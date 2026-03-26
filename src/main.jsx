import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// Polyfill window.storage (Claude artifact API) with localStorage
if (!window.storage) {
  window.storage = {
    async get(key) {
      const val = localStorage.getItem('bpx_' + key);
      if (val === null) throw new Error('Key not found');
      return { key, value: val, shared: false };
    },
    async set(key, value) {
      localStorage.setItem('bpx_' + key, value);
      return { key, value, shared: false };
    },
    async delete(key) {
      localStorage.removeItem('bpx_' + key);
      return { key, deleted: true, shared: false };
    },
    async list(prefix) {
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k.startsWith('bpx_' + (prefix || ''))) {
          keys.push(k.replace('bpx_', ''));
        }
      }
      return { keys, shared: false };
    }
  };
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
