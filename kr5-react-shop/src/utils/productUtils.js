// Поиск товаров по названию
export function searchProducts(products, query) {

    const searchText = query.trim().toLowerCase();

    if (searchText === '') {
        return products;
    }

    return products.filter(function(product) {
        return product.name.toLowerCase().includes(searchText);
    });
}


// Фильтрация товаров по категории
export function filterProductsByCategory(products, category) {

    if (category === 'all') {
        return products;
    }

    return products.filter(function(product) {
        return product.category === category;
    });
}


// Сортировка товаров
export function sortProducts(products, sortType) {

    const productsCopy = [...products];

    if (sortType === 'price-asc') {
        return productsCopy.sort(function(a, b) {
            return a.price - b.price;
        });
    }

    if (sortType === 'price-desc') {
        return productsCopy.sort(function(a, b) {
            return b.price - a.price;
        });
    }

    if (sortType === 'title-asc') {
        return productsCopy.sort(function(a, b) {
            return a.name.localeCompare(b.name, 'ru');
        });
    }

    return productsCopy;
}


// Объединяем поиск, фильтрацию и сортировку
export function getPreparedProducts(products, query, category, sortType) {

    let result = [...products];

    result = searchProducts(result, query);

    result = filterProductsByCategory(result, category);

    result = sortProducts(result, sortType);

    return result;
}