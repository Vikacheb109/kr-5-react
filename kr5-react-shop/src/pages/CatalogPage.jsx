
import { useState, useEffect } from 'react';

import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';

import { getProducts } from '../api/productsApi.js';

import { getPreparedProducts } from '../utils/productUtils.js';


const ADDED_COUNT_STORAGE_KEY = 'shop-spa-added-count'; //счетчик товаров в localStorage


function CatalogPage({ 
    onOrder,
    favoriteIds,
    onToggleFavorite

}) {

    // Загруженные товары
    const [products, setProducts] = useState([]);

    // Состояния загрузки
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [reloadKey, setReloadKey] = useState(0);


    // Поиск, фильтрация и сортировка
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortType, setSortType] = useState('default');


    // Счетчик добавленных товаров
    const [addedCount, setAddedCount] = useState(function() {

        const savedCount = localStorage.getItem(
            ADDED_COUNT_STORAGE_KEY
        );

        return Number(savedCount) || 0;
    });


    // Загрузка товаров через API
    useEffect(function() { //когда компонент появится и измкнится

        const controller = new AbortController(); //объект для отмены запроса


        //функция для загрузки 
        async function loadProducts() {
            try {
                setIsLoading(true); //состояние загрузки
                setError(''); //убираем старую ошибку

                const loadedProducts = await getProducts({
                    signal: controller.signal //проверяем отменен ли запрос
                });

                if (!controller.signal.aborted) {
                    setProducts(loadedProducts); //сохраняем товары
                }
            } catch (err) {

                if (err.name === 'AbortError') { //если запрос отменен то просто выходим
                    return;
                }

                if (!controller.signal.aborted) {
                    setError(
                        err.message || 'Не удалось загрузить товары.'
                    );
                }

            } finally {

                if (!controller.signal.aborted) {
                    setIsLoading(false); //выключаем состояние загрузки
                }

            }
        }


        loadProducts();


        return function() { //функция очистки useEffect
            controller.abort();
        };

    }, [reloadKey]); //запуск useEffect если изменится reloadKey


    //повторная загрузка при ошибке (попробовать снова)
    function handleRetry() {

        setReloadKey(function(previousKey) {
            return previousKey + 1;
        });
    }


    // Поиск, фильтрация и сортировка
    const visibleProducts = getPreparedProducts( //готовый массив подходящих товаров
        products,
        searchQuery,
        selectedCategory,
        sortType
    );

    // Добавление товара и их загрузка
    function handleAddToCart(product) {

        setAddedCount(function(previousCount) {
            return previousCount + 1;
        });
    }
    //сохранение счетчика в localStorage
    useEffect(function() {

        localStorage.setItem(
            ADDED_COUNT_STORAGE_KEY,
            String(addedCount)
        );

    }, [addedCount]);

    // Если товары еще загружаются
    if (isLoading) {
        return (
            <section
                className="main-catalog-section"
                id="catalog"
            >

                <h2>Каталог</h2>

                <p className="status-message">
                    Загрузка товаров...
                </p>

            </section>
        );
    }


    // Если произошла ошибка загрузки
    if (error) {

        return (
            <section
                className="main-catalog-section"
                id="catalog"
            >

                <h2>Не удалось загрузить каталог</h2>

                <p className="status-message status-message--error">
                    {error}
                </p>

                <button
                    type="button"
                    className="button-link"
                    onClick={handleRetry}
                >
                    Попробовать снова
                </button>

            </section>
        );
    }


    // Если товары успешно загрузились
    return (
        <section
            className="main-catalog-section"
            id="catalog"
        >

            <h2>Каталог</h2>

            <CatalogControls
                searchQuery={searchQuery}
                selectedCategory={selectedCategory}
                sortType={sortType}
                onSearchChange={setSearchQuery}
                onCategoryChange={setSelectedCategory}
                onSortChange={setSortType}
            />

            <div className="catalog-info">

                <p>
                    Найдено товаров:
                    {' '}
                    <strong>{visibleProducts.length}</strong>
                </p>

                <p>
                    Добавлено товаров:
                    {' '}
                    <strong>{addedCount}</strong>
                </p>

            </div>

            <ProductList
                products={visibleProducts}
                onAddToCart={handleAddToCart}
                onOrder={onOrder}
                favoriteIds={favoriteIds}
                onToggleFavorite={onToggleFavorite}
            />

        </section>
    );
}


export default CatalogPage;
