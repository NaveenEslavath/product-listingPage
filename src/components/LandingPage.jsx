import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useProduct } from "./ProductContext";
import "./Carousel.css";

const LandingPage = () => {
  const { products, loading } = useProduct();
  const [activeIndex, setActiveIndex] = useState(0);
  const [showDetail, setShowDetail] = useState(false);
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false); // check login
  const navigate = useNavigate();

  // Simulated user login status (replace this with real auth check)
  useEffect(() => {
    const user = localStorage.getItem("userToken"); // or your auth state
    setIsUserLoggedIn(!!user);
  }, []);

  // Auto-slide every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % products.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [products.length]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg">Loading products...</p>
      </div>
    );
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % products.length);
    setShowDetail(false);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + products.length) % products.length);
    setShowDetail(false);
  };

  const handleCardClick = () => {
    if (isUserLoggedIn) {
      navigate("/home");
    } else {
      navigate("/login");
    }
  };

  const getItemStyle = (index) => {
    const diff = (index - activeIndex + products.length) % products.length;

    switch (diff) {
      case 0:
        return {
          transform: "translateX(0)",
          filter: "blur(0px)",
          zIndex: 10,
          opacity: 1,
        };
      case 1:
        return {
          transform: "translate(50%, 10%) scale(0.8)",
          filter: "blur(10px)",
          zIndex: 9,
          opacity: 1,
        };
      case 2:
        return {
          transform: "translate(90%, 20%) scale(0.5)",
          filter: "blur(30px)",
          zIndex: 8,
          opacity: 1,
        };
      case 3:
        return {
          transform: "translate(120%, 30%) scale(0.3)",
          filter: "blur(40px)",
          zIndex: 7,
          opacity: 0,
        };
      default:
        return {
          transform: "translateX(-100%) translateY(-5%) scale(1.5)",
          filter: "blur(30px)",
          zIndex: 11,
          opacity: 0,
        };
    }
  };

  return (
    <div className="carousel-container">
      {/* Background gradient */}
      <div
        className={`carousel-background-gradient ${
          showDetail ? "detail-active" : ""
        }`}
      />

      {/* Carousel */}
      <div className="carousel-items-container">
        {products.map((product, index) => (
          <div
            key={product.id}
            className={`carousel-item ${
              showDetail && index === activeIndex ? "w-full" : ""
            }`}
            onClick={handleCardClick} // click to navigate
            style={{
              ...getItemStyle(index),
              left: index !== activeIndex && showDetail ? "100%" : "0",
              opacity:
                index !== activeIndex && showDetail
                  ? 0
                  : getItemStyle(index).opacity,
              pointerEvents:
                index > activeIndex + 2 || index < activeIndex - 1
                  ? "none"
                  : "auto",
              cursor: "pointer",
            }}
          >
          
            <img
              src={product.image}
              alt={product.title}
              className={`carousel-item-image ${
                showDetail && index === activeIndex ? "detail-active" : ""
              }`}
            />

           
            <div
              className={`carousel-intro ${
                index === activeIndex && !showDetail ? "active" : ""
              }`}
            >
              <div className="title text-foreground">{product.category}</div>
              <div className="topic text-foreground">
                {product.title.slice(0, 20)}
              </div>
              <div className="description text-muted-foreground">
                {product.description.slice(0, 150)}...
              </div>
            </div>

          
            <div
              className={`carousel-detail ${
                showDetail && index === activeIndex ? "active" : ""
              }`}
            >
              <div className="title text-foreground">{product.title}</div>
              <div className="description text-muted-foreground">
                {product.description}
              </div>
              <div className="specifications">
                <div className="w-[90px] text-center flex-shrink-0">
                  <p className="font-bold">Price</p>
                  <p>${product.price}</p>
                </div>
                <div className="w-[90px] text-center flex-shrink-0">
                  <p className="font-bold">Category</p>
                  <p className="text-xs">{product.category}</p>
                </div>
                <div className="w-[90px] text-center flex-shrink-0">
                  <p className="font-bold">Rating</p>
                  <p>{product.rating?.rate}/5</p>
                </div>
                <div className="w-[90px] text-center flex-shrink-0">
                  <p className="font-bold">Reviews</p>
                  <p>{product.rating?.count}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Arrows */}
      <div className="carousel-arrows">
        <button
          onClick={handlePrev}
          className={`carousel-nav-btn ${
            showDetail ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          &lt;
        </button>

        <button
          onClick={() => setShowDetail(false)}
          className={`carousel-back-btn ${
            showDetail ? "active" : ""
          } border-b border-foreground font-bold tracking-[3px]`}
        >
          Back &#8599;
        </button>

        <button
          onClick={handleNext}
          className={`carousel-nav-btn ${
            showDetail ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          &gt;
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
