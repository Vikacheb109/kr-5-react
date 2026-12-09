import { Routes, Route } from 'react-router-dom';

import './App.css';
import './styles/style.css';
import './styles/responsive.css';
import './styles/dark-theme.css';

import Header from './components/Header.jsx';

import HomePage from './pages/HomePage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import OrderPage from './pages/OrderPage.jsx';
import CartPage from './pages/CartPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

import { useState, useEffect } from 'react';
import OrderModal from './components/OrderModal.jsx';

const FAVORITES_STORAGE_KEY = 'shop-spa-favorites';
const THEME_STORAGE_KEY = 'shop-spa-theme';

function App() {

  const [selectedProduct, setSelectedProduct] = useState(null);

    // Текущая тема сайта
    const [theme, setTheme] = useState(function() {

        const savedTheme = localStorage.getItem(
            THEME_STORAGE_KEY
        );

        return savedTheme === 'dark' ? 'dark' : 'light';
    });


    // Применяем тему и сохраняем выбор
    useEffect(function() {

        document.documentElement.setAttribute(
            'data-theme',
            theme
        );

        localStorage.setItem(
            THEME_STORAGE_KEY,
            theme
        );

    }, [theme]);


    // Переключаем светлую и темную тему
    function handleToggleTheme() {

        setTheme(function(previousTheme) {

            return previousTheme === 'light'
                ? 'dark'
                : 'light';

        });
    }

  // Избранные товары
    const [favoriteIds, setFavoriteIds] = useState(function() {

        try {
            const savedFavorites = localStorage.getItem(
                FAVORITES_STORAGE_KEY
            );

            const parsedFavorites = savedFavorites
                ? JSON.parse(savedFavorites)
                : [];

            return Array.isArray(parsedFavorites)
                ? parsedFavorites
                : [];

        } catch {
            return [];
        }
    });


    // Сохранение избранного
    useEffect(function() {

        localStorage.setItem(
            FAVORITES_STORAGE_KEY,
            JSON.stringify(favoriteIds)
        );

    }, [favoriteIds]);


    // Добавить или убрать товар из избранного
    function handleToggleFavorite(productId) {

        setFavoriteIds(function(previousIds) {

            if (previousIds.includes(productId)) {

                return previousIds.filter(function(id) {
                    return id !== productId;
                });
            }

            return [...previousIds, productId];
        });
    }

    

    function handleOrder(product) {
        setSelectedProduct(product);
    }


    function closeOrder() {
        setSelectedProduct(null);
    }

    return (
        <div className="app">

            <Header
                theme={theme}
                onToggleTheme={handleToggleTheme}
            />

            {/*все маршруты приложения */}
            <Routes>

{/* каждый route связывает опр url с компонентом */}
                <Route
                    path="/"
                    element={
                        <HomePage
                            onOrder={handleOrder}
                            favoriteIds={favoriteIds}
                            onToggleFavorite={handleToggleFavorite}
                        />
                    }
                />

                <Route
                    path="/catalog"
                    element={
                        <CatalogPage
                            onOrder={handleOrder}
                            favoriteIds={favoriteIds}
                            onToggleFavorite={handleToggleFavorite}
                        />
                    }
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