//работа с сервером
const PRODUCTS_URL = '/products.json'; //адрес файла с товарами


//асинхронная функция которая загружает json
async function requestJson(url, options = {}) {

    //дожидается ответа не блокируя остальные процессы
    //fetch отправляет запрос серверу 

    const response = await fetch(url, options);

    //проверка успешно ли загрузился файл
    if (!response.ok) {
        throw new Error(
            `Ошибка HTTP: ${response.status}`
        );
    }

    //преобр json из ответа в данные джс
    return response.json();
}


// Получение всех товаров
export async function getProducts(options = {}) {
    return requestJson(PRODUCTS_URL, options);
}


//получение одного товара по ID (открытие страницы)
export async function getProductById(productId, options = {}) {
    const products = await getProducts(options); //загрузка всех товаров
    const numericProductId = Number(productId);

    return products.find(function(product) {
        return product.id === numericProductId;
    }) || null; //сопоставление с айди товара
}
