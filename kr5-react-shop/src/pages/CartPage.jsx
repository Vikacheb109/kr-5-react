import { Link } from 'react-router-dom';

function CartPage() {
    return (
        <main className="app-main">

            <section className="cart-page">

                <h2>Корзина</h2>

                <p>
                    Здесь скоро появится корзина
                    нашего магазина Shop SPA.
                </p>

                <p>
                    Пока товары добавляются
                    только в учебный счётчик.
                </p>

                <Link
                    className="button-link"
                    to="/catalog"
                >
                    Вернуться в каталог
                </Link>

            </section>

        </main>
    );
}

export default CartPage;