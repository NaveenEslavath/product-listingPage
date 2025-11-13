const SearchAndRatingFilter = ({ search, setSearch, minRating, setMinRating }) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
      {/* Search Bar */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products..."
        className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* Rating Filter */}
      <select
        value={minRating}
        onChange={(e) => setMinRating(Number(e.target.value))}
        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <option value={0}>All Ratings</option>
        <option value={1}>1★ & above</option>
        <option value={2}>2★ & above</option>
        <option value={3}>3★ & above</option>
        <option value={4}>4★ & above</option>
      </select>
    </div>
  );
};

export default SearchAndRatingFilter;
