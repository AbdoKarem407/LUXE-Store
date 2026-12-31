
import { useState, useEffect } from "react";
import axios from "axios";
import "./Featured.css";

export default function Featured() {
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);

  // جلب منتجات الملابس الرجالي
  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products/category/men's clothing")
      .then((res) => {
        setProducts(res.data.slice(0, 4));
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  // إضافة وإزالة المنتجات من المفضلة
  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <section id="Shop" className="featured-section container-fluid my-5">

      <div className="featured-heading d-flex justify-content-between align-items-center mb-4">
        <h2>Featured Products</h2>
        <a href="#shop"> View All → </a>
      </div>

      <div className="row g-4">

        {products.map((product) => {
          const rating = product.rating.rate;

          return (
            <div className="col-12 col-sm-6 col-lg-3" key={product.id}>
              <div className="featured-card h-100">

                <div className="featured-image">

                  <img
                    src={product.image}
                    alt={product.title}
                  />

                  <button
                    className="featured-favorite"
                    onClick={() => toggleFavorite(product.id)}
                    style={{
                      color: favorites.includes(product.id)
                        ? "red"
                        : "#244f41",
                    }}
                    aria-label="Toggle favorite"
                  >
                    {favorites.includes(product.id) ? "♥" : "♡"}
                  </button>

                </div>

                <div className="featured-info">

                  <h5>{product.title}</h5>

                  <div className="featured-price">
                    <strong>${product.price}</strong>
                  </div>

                  <div className="featured-bottom">

                    <div className="featured-rating">

                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className= {
                            rating >= star
                              ? "star full"
                              : rating >= star - 0.5
                              ? "star half"
                              : "star empty"
                          }
                        >
                          ★
                        </span>
                      ))}

                      <small>{rating}</small>

                    </div>

                     <button
           a className="luxe-icon-button luxe-cart featured-cart" href="/cart" aria-label="Shopping cart">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6" />
                <circle cx="10" cy="21" r="1" />
                <circle cx="18" cy="21" r="1" />
              </svg>
            </button>

                  </div>
                </div>

              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
}







