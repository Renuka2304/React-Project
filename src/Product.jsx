import React from "react";
import "./Product.css"

const Product=()=>{
    return(
        <>
        <section className="container pb-5">
        <div className="row">
            <div className="col-md-6 col-lg-3 text-center pb-3">
                <img src="Images/Illustration/fish.png" alt="" className="cardss"/>
                <p className="fs-2">Fresh Products</p>
                <p className="text-secondary">Guaranteed quality from our farm to your table</p>
            </div>
            <div className="col-md-6 col-lg-3 text-center pb-3">
                <img src="Images/Illustration/sushi.png" alt="" className="cardss" />
                <p className="fs-2">Perfect Sushi</p>
                <p className="text-secondary">Freshness and naturalness are the main principles of our production</p>
            </div>
            <div className="col-md-6 col-lg-3 text-center pb-3">
                <img src="Images/Illustration/soup.png" alt="" className="cardss" />
                <p className="fs-2">True Recipes</p>
                <p className="text-secondary">We produce not only traditional but also innovative products</p>
            </div>
            <div className="col-md-6 col-lg-3 text-center pb-3">
                <img src="Images/Illustration/cheif.png" alt="" className="cardss" />
                <p className="fs-2">Best Chefs</p>
                <p className="text-secondary">Freshness and naturalness are the main principles of our production</p>
            </div>
        </div>
        </section>
        </>
    )
}

export default Product;