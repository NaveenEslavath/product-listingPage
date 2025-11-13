import { useState } from "react";
import { useProduct } from "./ProductContext";
import SearchAndRatingFilter from "./SearchAndRatingFilter";
import ProductCard from "./ProductCard";

const Clothing = () => {
  const { products, loader } = useProduct();
  const [search, setSearch] = useState("");
  const [minRating, setMinRating] = useState(0);

  if (loader)
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg font-semibold text-gray-600 animate-pulse">
          Loading products...
        </p>
      </div>
    );

  const filteredProducts = products
    .filter(
      (p) => p.category === "men's clothing" || p.category === "women's clothing"
    )
    .filter(
      (item) =>
        (item.title.toLowerCase().includes(search.toLowerCase()) ||
          item.description.toLowerCase().includes(search.toLowerCase())) &&
        item.rating?.rate >= minRating
    );

  return (
    <div className="h-screen bg-gray-100 p-6 overflow-y-auto">
      <h1 className="text-2xl font-bold text-center text-blue-700 mb-6">
        Clothing
      </h1>

      <SearchAndRatingFilter
        search={search}
        setSearch={setSearch}
        minRating={minRating}
        setMinRating={setMinRating}
      />

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))
        ) : (
          <p className="text-gray-500 text-center col-span-full">
            No products found.
          </p>
        )}
      </div>
    </div>
  );
};

export default Clothing;
