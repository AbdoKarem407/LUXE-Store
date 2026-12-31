
import { useState, useEffect } from "react";
import axios from "axios";
import "./Products.css";

export default function Products() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get("https://fakestoreapi.com/products/category/women's clothing")
            .then((res) => {
                setProducts(res.data);
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);

    return (
        <div   className="container">
            <h2>ــــــــــــــــــــ Shop by Category ــــــــــــــــــــ</h2>

            <div className="row">
       {products.map((product) => (
         <div className=" col-12 col-sm-6 col-lg-3" key={product.id}>
        <section className="card h-100">
            
         <img className="card-img-top"
             src={product.image}
             
             alt={product.title}
          
                            />

                <div className="card-body d-flex flex-column">
            <h5 className="card-title">
            {product.title}
            </h5>

       

        
             </div>
        </section>
         </div>
                ))}
            </div>
        </div>
    );
}
