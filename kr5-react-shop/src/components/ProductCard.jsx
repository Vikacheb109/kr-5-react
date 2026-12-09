import { Link } from 'react-router-dom';

function ProductCard({ product, onAddToCart, onOrder }) {

    const formattedPrice =
        product.price.toLocaleString('ru-RU') + ' ₽';

    return (
        <article className="product-cards">

            <span className="favorite-button" aria-hidden="true">
                <i className="fa-regular fa-heart"></i>
            </span>

            <Link
                to={`/catalog/${product.id}`}
                className="product-image-link"
            >
                <img
                    src={product.image}
                    alt={product.name}
                />
            </Link>

            <h3>
                <Link
                    to={`/catalog/${product.id}`}
                    className="product-title-link"
                >
                    {product.name}
                </Link>
            </h3>

            <p>{formattedPrice}</p>

            <div className="product-card__actions">

                <Link
                    to={`/catalog/${product.id}`}
                    className="product-card__link"
                >
                    Подробнее
                </Link>

                <button
                    type="button"
                    className="button product-card__order-button"
                    disabled={!product.inStock}
                    onClick={function() {
                        onOrder(product);
                    }}
                >
                    Заказать
                </button>

                <button
                    type="button"
                    className="button product-card__button"
                    disabled={!product.inStock}
                    onClick={function() {
                        onAddToCart(product);
                    }}
                >
                    {product.inStock ? 'Добавить' : 'Недоступно'}
                </button>

            </div>

        </article>
    );
}

export default ProductCard;