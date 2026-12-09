//управление поиском фильтраицей сортировкой
function CatalogControls({
    searchQuery,
    selectedCategory,
    sortType,
    onSearchChange,
    onCategoryChange,
    onSortChange
}) {

    return (
        <div className="catalog-controls">

            <input
                type="search"
                className="catalog-search"
                id="search-input"
                placeholder="Поиск товаров..."
                aria-label="Поиск товаров"
                value={searchQuery} //controlled input
                onChange={function(event) {
                    onSearchChange(event.target.value);
                }}
            />

            <select
                className="catalog-search"
                id="category-filter"
                aria-label="Категория"
                value={selectedCategory}
                onChange={function(event) {
                    onCategoryChange(event.target.value);
                }}
            >
                <option value="all">Все категории</option>
                <option value="audio">Аудио</option>
                <option value="consoles">Приставки и аксессуары</option>
                <option value="clothes">Обувь</option>
                <option value="parfum">Парфюмерия</option>
            </select>

            <select
                className="catalog-search"
                id="sort-select"
                aria-label="Сортировка"
                value={sortType}
                onChange={function(event) {
                    onSortChange(event.target.value);
                }}
            >
                <option value="default">По умолчанию</option>
                <option value="price-asc">Цена: по возрастанию</option>
                <option value="price-desc">Цена: по убыванию</option>
            </select>

        </div>
    );
}

export default CatalogControls;