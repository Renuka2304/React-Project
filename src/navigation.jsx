import React, { useState } from "react";
import "./navigation.css"

const Navigation=(props)=>
{
    const [open, setOpen] = useState(false);

    return(
        <section className="header1111">
            <div className="nav-row">
                <button
                    className="nav-toggle"
                    type="button"
                    aria-label="Toggle menu"
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                >
                    <i className={open ? "bi bi-x-lg" : "bi bi-list"}></i>
                </button>

                <ul className={"nav-links" + (open ? " open" : "")}>
                    {
                        props.navi1.map((e)=>
                        (
                            <li key={e}>
                                <a href="#" onClick={() => setOpen(false)}>{e}</a>
                            </li>
                        )
                        )
                    }
                </ul>

                <div className="nav-logo">
                    <img src="Images/Illustration/logo.png" alt="Sakuri logo" />
                </div>

                <div className="nav-icons">
                    <i className="bi bi-person"></i>
                    <i className="bi bi-bag"></i>
                    <i className="bi bi-search"></i>
                </div>
            </div>
        </section>
    )
}

export default Navigation;
