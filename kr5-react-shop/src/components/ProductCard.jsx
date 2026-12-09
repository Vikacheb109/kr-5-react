import { Link } from 'react-router-dom';

function ProductCard({ product, onAddToCart, onOrder,
    isFavorite, onToggleFavorite
 }) {

    const formattedPrice =
        product.price.toLocaleString('ru-RU') + ' ₽';

    return (
        <article className="product-cards">


        <button
            type="button"
            className={
                isFavorite
                    ? 'favorite-button active'
                    : 'favorite-button'
            }
            aria-label={
                isFavorite
                    ? 'Убрать из избранного'
                    : 'Добавить в избранное'
            }
            aria-pressed={isFavorite}
            onClick={function() {
                onToggleFavorite(product.id);
            }}
        >
            <i
                className={
                    isFavorite
                        ? 'fa-solid fa-heart'
                        : 'fa-regular fa-heart'
                }
                aria-hidden="true"
            ></i>
        </button>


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