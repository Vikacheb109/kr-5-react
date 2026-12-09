import { NavLink } from 'react-router-dom';


//NavLink - ссылка для реакт-приложения
function Header({ theme, onToggleTheme }) {

    function getLinkClassName({ isActive }) {

        return isActive
            ? 'nav-catalog__link nav-catalog__link--active'
            : 'nav-catalog__link';
    }


    return (
        <header className="site-header" id="top">

            <div className="site-header__inner">

                <div className="nav-logo">
                    Shop SPA
                </div>

                <nav aria-label="Основная навигация">

                    <ul className="nav-list__header">

                        <li className="nav-catalog__item">
                            <NavLink
                                to="/"
                                end
                                className={getLinkClassName}
                            >
                                Главная
                            </NavLink>
                        </li>

                        <li className="nav-catalog__item">
                            <NavLink
                                to="/catalog"
                                className={getLinkClassName}
                            >
                                Каталог
                            </NavLink>
                        </li>

                        <li className="nav-catalog__item">
                            <NavLink
                                to="/order"
                                className={getLinkClassName}
                            >
                                Заявка
                            </NavLink>
                        </li>

                        <li className="nav-catalog__item icon">
                            <NavLink
                                to="/cart"
                                className={getLinkClassName}
                                aria-label="Корзина"
                            >
                                <i className="fa fa-shopping-cart"></i>
                            </NavLink>
                        </li>

                    </ul>

                </nav>


                <button
                    type="button"
                    className="theme-toggle"
                    onClick={onToggleTheme}
                    aria-label={
                        theme === 'light'
                            ? 'Включить тёмную тему'
                            : 'Включить светлую тему'
                    }
                    title={
                        theme === 'light'
                            ? 'Тёмная тема'
                            : 'Светлая тема'
                    }
                >
                    {theme === 'light' ? 'dark' : 'light'}
                </button>


            </div>

        </header>
    );
}

export default Header;