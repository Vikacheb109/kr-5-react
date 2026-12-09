import { Link } from 'react-router-dom';
import CatalogPage from './CatalogPage.jsx';

function HomePage({ 
    onOrder,
    favoriteIds,
    onToggleFavorite

 }) {
    return (
        <main>

            <section className="main-info-section">

                <div className="main-info-section__title">

                    <h3>
                        Большой каталог товаров
                        для вашего комфорта
                    </h3>

                    <Link
                        to="/catalog"
                        className="main-button-catalog"
                    >
                        Перейти в каталог
                    </Link>

                </div>

                <img
                    src="/images/MainBgCatalog.png"
                    className="main-info-section__image"
                    alt="Каталог товаров Shop SPA"
                />

            </section>
            
            <CatalogPage
                onOrder={onOrder}
                favoriteIds={favoriteIds}
                onToggleFavorite={onToggleFavorite}
            />

            <section className="about-us" id="about">

                <div className="about-info-container">

                    <div className="about-info-image">
                        <img
                            src="/images/AboutUs.jpg"
                            alt="О нашем магазине"
                        />
                    </div>

                    <div className="about-info-container__inner">

                        <h3>О нас</h3>

                        <p>
                            Добро пожаловать в Shop SPA!
                            В нашем каталоге представлены
                            товары для повседневной жизни.
                        </p>

                    </div>

                </div>

            </section>
            

            <aside className="aside-info">
                <h2>Информация для студентов</h2>

                <p>
                    Учебный интернет-магазин Shop SPA,
                    разработанный на React.
                </p>
            </aside>

        </main>
    );
}

export default HomePage;