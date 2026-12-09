import { useState, useEffect } from 'react';

import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';

import { products } from '../data/products.js';

import { getPreparedProducts } from '../utils/productUtils.js';

const ADDED_COUNT_STORAGE_KEY = 'shop-spa-added-count';
function CatalogPage({ onOrder }) {

    const [searchQuery, setSearchQuery] = useState('');

    const [selectedCategory, setSelectedCategory] = useState('all');

    const [sortType, setSortType] = useState('default');

    const [addedCount, setAddedCount] = useState(function() {

    const savedCount = localStorage.getItem(ADDED_COUNT_STORAGE_KEY);

    return Number(savedCount) || 0;

    });


    const visibleProducts = getPreparedProducts(
        products,
        searchQuery,
        selectedCategory,
        sortType
    );


    function handleAddToCart(product) {

        console.log('Товар добавлен: ' + product.name);

        setAddedCount(function(previousCount) {
            return previousCount + 1;
        });
    }

    useEffect(function() {

        localStorage.setItem(
            ADDED_COUNT_STORAGE_KEY,
            String(addedCount)
        );

    }, [addedCount]);


    return (
        <section className="main-catalog-section" id="catalog">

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
                    Найдено товаров: <strong>{visibleProducts.length}</strong>
                </p>

                <p>
                    Добавлено товаров: <strong>{addedCount}</strong>
                </p>
            </div>

            <ProductList
                products={visibleProducts}
                onAddToCart={handleAddToCart}
                onOrder={onOrder}
            />

        </section>
    );
}

export default CatalogPage;