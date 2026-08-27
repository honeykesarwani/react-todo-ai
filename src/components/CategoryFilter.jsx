function CategoryFilter({ categories, selectedCategory, onSelect }) {
  const options = ['All', ...categories]

  return (
    <nav className="category-filter" aria-label="Filter todos">
      {options.map((category) => (
        <button
          className={`filter-button${selectedCategory === category ? ' active' : ''}`}
          key={category}
          type="button"
          onClick={() => onSelect(category)}
          aria-pressed={selectedCategory === category}
        >
          {category}
        </button>
      ))}
    </nav>
  )
}

export default CategoryFilter