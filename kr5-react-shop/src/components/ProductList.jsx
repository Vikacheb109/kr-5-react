
import ProductCard from './ProductCard.jsx';


function ProductList({
    products,
    onAddToCart,
    onOrder,
    favoriteIds,
    onToggleFavorite
}) {

    if (products.length === 0) {
        return (
            <p className="catalog-empty">
                товары не найдены
            </p>
        );
    }

    return (
        <div className="catalog-product-cards">

            {products.map(function(product) {
                return (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={onAddToCart}
                        onOrder={onOrder}
                        isFavorite={favoriteIds.includes(product.id)}
                        onToggleFavorite={onToggleFavorite}
                    />
                );
            })}

        </div>
    );
}


export default ProductList;
