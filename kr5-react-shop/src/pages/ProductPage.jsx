import { Link, useParams } from 'react-router-dom';

import { products } from '../data/products.js';


function ProductPage({ onOrder }) {

    const { productId } = useParams();

    const product = products.find(function(item) {
        return item.id === Number(productId);
    });


    if (!product) {
        return (
            <main className="app-main">

                <section className="product-page">

                    <h2>Товар не найден</h2>

                    <p>
                        Такого товара нет в нашем каталоге.
                    </p>

                    <Link to="/catalog" className="button-link">
                        Вернуться в каталог
                    </Link>

                </section>

            </main>
        );
    }


    return (
        <main className="app-main">

            <section className="product-page">

                <Link to="/catalog" className="back-link">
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