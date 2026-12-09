
const PRODUCTS_URL = '/products.json';


// Общая функция для загрузки JSON
async function requestJson(url, options = {}) {

    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error(
            `Ошибка HTTP: ${response.status}`
        );
    }

    return response.json();
}


// Получение всех товаров
export async function getProducts(options = {}) {

    return requestJson(PRODUCTS_URL, options);
}


// Получение одного товара по ID
export async function getProductById(productId, options = {}) {

    const products = await getProducts(options);

    const numericProductId = Number(productId);

    return products.find(function(product) {
        return product.id === numericProductId;
    }) || null;
}
