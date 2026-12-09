//компонент страницы одного товара
import { useState, useEffect } from 'react';

import { Link, useParams } from 'react-router-dom';

import { getProductById } from '../api/productsApi.js';


function ProductPage({ onOrder }) {

    // Получаем ID товара из адреса страницы
    const { productId } = useParams();


    // Состояния товара и загрузки
    const [product, setProduct] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [reloadKey, setReloadKey] = useState(0);


    // Загрузка одного товара
    useEffect(function() {
        const controller = new AbortController();
        
        async function loadProduct() {

            try {

                setIsLoading(true);
                setError('');
                setProduct(null);

                const loadedProduct = await getProductById(
                    productId,
                    {
                        signal: controller.signal
                    }
                );

                if (!controller.signal.aborted) {
                    setProduct(loadedProduct);
                }

            } catch (err) {

                if (err.name === 'AbortError') {
                    return;
                }

                if (!controller.signal.aborted) {
                    setError(
                        err.message || 'Не удалось загрузить товар.'
                    );
                }

            } finally {

                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }

            }
        }


        loadProduct();


        return function() {
            controller.abort();
        };

    }, [productId, reloadKey]);


    // Повторная загрузка
    function handleRetry() {

        setReloadKey(function(previousKey) {
            return previousKey + 1;
        });
    }


    // Пока товар загружается
    if (isLoading) {

        return (
            <main className="app-main">

                <section className="product-page">

                    <h2>Загрузка товара...</h2>

                </section>

            </main>
        );
    }


    // Если запрос завершился с ошибкой
    if (error) {

        return (
            <main className="app-main">

                <section className="product-page">

                    <h2>Не удалось загрузить товар</h2>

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

                    <p>
                        <Link to="/catalog" className="back-link">
                            ← Назад в каталог
                        </Link>
                    </p>

                </section>

            </main>
        );
    }


    // Если товара с таким ID не существует
    if (!product) {

        return (
            <main className="app-main">

                <section className="product-page">

                    <h2>Товар не найден</h2>

                    <p>
                        Такого товара нет в нашем каталоге.
                    </p>

                    <Link
                        to="/catalog"
                        className="button-link"
                    >
                        Вернуться в каталог
                    </Link>

                </section>

            </main>
        );
    }


    // Если товар успешно загрузился
    return (
        <main className="app-main">

            <section className="product-page">

                <Link
                    to="/catalog"
                    className="back-link"
                >
                    ← Назад в каталог
                </Link>

                <article className="product-details">

                    <img
                        className="product-details__image"
                        src={product.image}
                        alt={product.name}
                    />

                    <div className="product-details__content">

                        <h2>{product.name}</h2>

                        <p>{product.description}</p>

                        <p className="detail-rating">
                            Рейтинг: {product.rating} / 5 ⭐
                        </p>

                        <p className="detail-price">
                            {product.price.toLocaleString('ru-RU')} ₽
                        </p>

                        <p className="detail-stock">
                            {product.inStock
                                ? 'В наличии'
                                : 'Нет в наличии'}
                        </p>

                        <button
                            type="button"
                            className="button-link"
                            disabled={!product.inStock}
                            onClick={function() {
                                onOrder(product);
                            }}
                        >
                            Заказать
                        </button>

                    </div>

                </article>

            </section>

        </main>
    );
}


export default ProductPage;
