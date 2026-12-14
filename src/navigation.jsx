import React from "react";
import "./navigation.css"

const Navigation=(props)=>
{
    return(
        <section className="header1111">
            <div className="nav-row py-4">
                <ul className="nav-links list-unstyled d-flex gap-3 m-0">
                    {
                        props.navi1.map((e)=>
                        (
                            <li key={e}><a href="#" className="text-dark text-decoration-none">{e}</a></li>
                        )
                        )
                    }
                </ul>
                <div className="nav-logo">
                    <img src="Images/Illustration/logo.png" alt="Sakuri logo" />
                </div>
                <div className="nav-icons d-flex align-items-center gap-3">
                    <i className="bi bi-person"></i>
                    <i className="bi bi-bag"></i>
                    <i className="bi bi-search"></i>
                </div>
            </div>
        </section>
    )
}

export default Navigation;
