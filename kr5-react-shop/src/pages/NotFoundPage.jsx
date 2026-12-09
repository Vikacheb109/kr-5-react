import { Link } from 'react-router-dom';

function NotFoundPage() {
    return (
        <main className="app-main">

            <section className="not-found-page">

                <h2>404 — Страница не найдена</h2>

                <p>
                    Кажется, такой страницы в нашем
                    магазине не существует.
                </p>

                <Link
                    to="/"
                    className="button-link"
                >
                    Вернуться на главную
                </Link>

            </section>

        </main>
    );
}

export default NotFoundPage;