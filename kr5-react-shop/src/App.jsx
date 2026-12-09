import { Routes, Route } from 'react-router-dom';

import './App.css';
import './styles/style.css';
import './styles/responsive.css';

import Header from './components/Header.jsx';

import HomePage from './pages/HomePage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import OrderPage from './pages/OrderPage.jsx';
import CartPage from './pages/CartPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

import { useState } from 'react';

import OrderModal from './components/OrderModal.jsx';


function App() {

  const [selectedProduct, setSelectedProduct] = useState(null);


    function handleOrder(product) {
        setSelectedProduct(product);
    }


    function closeOrder() {
        setSelectedProduct(null);
    }

    return (
        <div className="app">

            <Header />

            <Routes>

                <Route
                  path="/"
                  element={<HomePage onOrder={handleOrder} />}
              />

                <Route
                  path="/catalog"
                  element={<CatalogPage onOrder={handleOrder} />}
              />

                <Route
                  path="/catalog/:productId"
                  element={<ProductPage onOrder={handleOrder} />}
              />

                <Route
                    path="/order"
                    element={<OrderPage />}
                />

                <Route
                    path="/cart"
                    element={<CartPage />}
                />

                <Route
                    path="*"
                    element={<NotFoundPage />}
                />

            </Routes>

            {selectedProduct && (
              <OrderModal
                  product={selectedProduct}
                  onClose={closeOrder}
              />
            )}

            <footer id="contacts">
                <p>© 2026 Shop SPA</p>
                <p>Учебный интернет-магазин</p>
            </footer>

        </div>
    );
}

export default App;