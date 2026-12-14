import React from "react";
import "./Info.css"

const info =()=>
{
    return(
        <>
        <section className="sec-1">
            <div className="container pt-lg-5">
                <div className="row">
                    <img src="Images/Illustration/1.jpg" className="img-fluid col-md-4 col-lg-2 btn-hover" height={160} width={160} alt="" />
                    <img src="Images/Illustration/2.jpg" className="img-fluid col-md-4 col-lg-2 btn-hover" height={160} width={160} alt="" />
                    <img src="Images/Illustration/3.jpg" className="img-fluid col-md-4 col-lg-2 btn-hover" height={160} width={160} alt="" />
                    <img src="Images/Illustration/4.jpg" className="img-fluid col-md-4 col-lg-2 btn-hover" height={160} width={160} alt="" />
                    <img src="Images/Illustration/5.jpg" className="img-fluid col-md-4 col-lg-2 btn-hover" height={160} width={160} alt="" />
                    <img src="Images/Illustration/6.jpg" className="img-fluid col-md-4 col-lg-2 btn-hover" height={160} width={160} alt="" />
                </div>                
            </div>
            <div className="mt-5 container mb-5">
                <div className="row">
                    <div className="col-lg-4">
                    <h1 className="display-2 head1">Feel the Heat of Indian Spices</h1>
                    <p className="text-secondary">The future of sushi and Asian cuisine looks bright as both traditional and contemporary chefs continue to push boundaries while staying true to their roots.</p>
                    <p className="para1"><img src="Images/Illustration/phone-call.png" alt="" />+9-500-025-200</p>
                    <p className="para1"><img src="Images/Illustration/placeholder.png" alt="" />256th North Neusvill Avenue, 19302, USA</p>
                    <p className="para1"><img src="Images/Illustration/paper-plane.png" alt="" />support@emailaddress.com</p>
                    <div className="text-center">
                    <button className="btn btn-1 text-light w-50 p-1" type="submit">Read More</button>
                    </div>
                </div>
                <div className="col-lg-4 pb-2 pb-lg-0"><img src="Images/Illustration/matka.jpg" alt=""  className="img-fluid" /></div>
                <div className="col-lg-4 poly-img"><img src="Images/Illustration/chicken.jpg" alt="" className="img-fluid"/></div>
            </div>
            </div>
        </section>
        </>
    )
}

export default info;