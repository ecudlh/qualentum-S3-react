import './index.css'
import App from './App.jsx';

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import { LoginProvider } from './context/LoginContext';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { store } from './store/store';
import { Provider } from 'react-redux';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <CartProvider>
          <LoginProvider>
              <RouterProvider router={router} />
          </LoginProvider>
        </CartProvider>
      </ThemeProvider>
    </Provider>
  </StrictMode>,
)
