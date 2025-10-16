// src/main.tsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import App from './App.tsx';
import OrderListPage from './pages/OrderListPage.tsx';
import OrderDetailPage from './pages/OrderDetailPage.tsx';
import './index.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: 'customer/:customer_uuid/orders',
        element: <OrderListPage />,
      },
      {
        path: 'order/:order_uuid',
        element: <OrderDetailPage />,
      },
    ],
  },
]);


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);