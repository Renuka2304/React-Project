import React from "react";
import "./navigation.css"

const Navigation=(props)=>
{
    return(
        <section className="header1111">
             <div >
                <div className="d-flex justify-content-evenly align-content-center py-4 ">
                    <div className="d-flex  justify-content-center align-content-evenly gap-3">
            {
                props.navi1.map((e)=>
                (
                    <li className="list-unstyled "><a href="" className="text-dark text-decoration-none">{e}</a></li>
                )    
                )
            }
            </div>
            <div >
                <img src="Images/Illustration/logo.png" alt="" />
            </div>
            <div className="d-flex justify-content-evenly align-items-center gap-3">
                <p><i class="bi bi-person "></i></p>
                <p><i class="bi bi-bag "></i></p>
                <p><i class="bi bi-search "></i></p>
            </div>
                </div>
</div>
        </section>
    )
}

export default Navigation;