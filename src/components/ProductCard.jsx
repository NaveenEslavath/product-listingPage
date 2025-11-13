import { useCart } from "./CartContext";

const ProductCard = ({ item }) => {
  const {addToCart} = useCart()

  return (
  <div className="bg-white rounded-lg  hover:shadow-xl transition-all duration-300 border border-gray-200 p-3 flex flex-col items-center text-center cursor-pointer">
    <div className="h-32 w-full flex justify-center items-center mb-2">
      <img
        src={item.image}
        alt={item.title}
        className="h-24 w-24 object-contain transition-transform duration-300 hover:scale-160"
      />
    </div>
    <h2 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-1">
      {item.title}
    </h2>
    <p className="text-gray-600 text-xs line-clamp-2 mb-2">{item.description}</p>
    <p className="text-blue-600 font-bold text-sm mb-1">${item.price}</p>

    {item.rating && (
      <div className="flex items-center justify-center mb-2">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={
              i < Math.round(item.rating.rate)
                ? "text-yellow-400"
                : "text-gray-300"
            }
          >
            ★
          </span>
        ))}
        <span className="text-xs text-gray-500 ml-1">
          ({item.rating.count})
        </span>
      </div>
    )}

    <button className="bg-blue-500 text-white text-xs px-3 py-1 rounded-md hover:bg-blue-600 transition-all duration-200" 
    onClick={()=> addToCart(item)}
    >
      Add to Cart
    </button>
  </div>
)}

export default ProductCard;
