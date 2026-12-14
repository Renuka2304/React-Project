import React from "react";
import "./special.css"

const Special=()=>
{
    return(
        <>
        <section className="container pt-lg-5 pb-lg-5">
            <div className=" text-center ">
            <img src="Images/Illustration/Namaskar.png" alt="" className="img-fluid img-star"/>
        </div>
        <p className="titleee display-6 w-75 text-center mx-auto pt-4">A restaurant where every piece of sushi becomes part of an unforgettable culinary journey</p>
        <div className="row">
            <div className="col-lg-4 pb-2">
                <img src="Images/Illustration/Special-1.jpg" alt="" className="img-fluid"/>
            </div>
            <div className="col-lg-4 container bg-light pb-2">
                <div className="w-75 ps-5 pt-4">
                <h3>Aromatic Dishes, Vibrant Flavors Await</h3>
                <p className="text-secondary">Freshness and naturalness are the main principles of our production</p>
                <button className="btn btn-1 text-light w-50 p-1 mt-3" type="submit">Read More</button>
                </div>
            </div>
            <div className="col-lg-4 pb-2">
                <img src="Images/Illustration/Special-2.jpg" alt="" className="img-fluid" />
            </div>
        </div>
        <div className="row pt-lg-3">
            <div className="col-lg-4 container bg-light pb-2">
                <div className="w-75 ps-5 pt-4">
                <h3>Opening of a New Restaurant Downtown</h3>
                <p className="text-secondary">Freshness and naturalness are the main principles of our production</p>
                <button className="btn btn-1 text-light w-50 p-1 mt-3" type="submit">Read More</button>
                </div>
            </div>
            <div className="col-lg-4 pb-2">
                <img src="Images/Illustration/Special-3.jpg" alt="" className="img-fluid" />
            </div>
            <div className="col-lg-4 container bg-light pb-2">
                <div className="w-75 ps-5 pt-4">
                <h3>Dive Into India’s Culinary Heritage</h3>
                <p className="text-secondary">Freshness and naturalness are the main principles of our production</p>
                <button className="btn btn-1 text-light w-50 p-1 mt-3" type="submit">Read More</button>
                </div>
            </div>
        </div>
        </section>
        </>
    )
}

export default Special;