function FilterBar({
    search,
    setSearch,
    filter,
    setFilter,
}) {
    return (
        <div className="filter-bar">
            <input placeholder="search here"
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                } />
            <button onClick={() => setFilter("all")}>All</button>
            <button onClick={() => setFilter("active")}>Active</button>
            <button onClick={() => setFilter("completed")}>Completed</button>
        </div>
    );
}

export default FilterBar;