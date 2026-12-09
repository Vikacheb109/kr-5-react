import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        {/* позволяет перключаться между страницами сайта без полной перезагрузки браузера */}
        <BrowserRouter> 
            <App />
        </BrowserRouter>
    </StrictMode>
);