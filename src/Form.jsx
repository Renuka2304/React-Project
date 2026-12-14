import React from "react";
import "./Form.css"

const Form=()=>
{
    return(
       <>
       <section className="formbg">
       <form action="" className="form-1 bg-white">
       <div className="container form-2 pt-5">
         <h2 className="ff text-center">Table Reservation</h2>
        <div className="input-group mb-3 pt-5 pb-2">
        <span className="input-group-text"><i className="bi bi-person"></i></span>
        <input type="text" placeholder="Your Name"  className="form-control"/>
        </div>
        <div className="input-group mb-3 pt-2 pb-2">
        <span className="input-group-text"><i className="bi bi-telephone"></i></span>
        <input type="tel" placeholder="Phone No"  className="form-control"/>
        </div>
        <div className="d-md-flex gap-lg-4 pt-2 pb-2">
        <div className="input-group mb-3">
        <span className="input-group-text"><i className="bi bi-calendar2"></i></span>
        <input type="text" placeholder="Date"  className="form-control"/>
        </div>
        <div className="input-group mb-3">
        <span className="input-group-text"><i className="bi bi-clock"></i></span>
        <input type="text" placeholder="Time"  className="form-control"/>
        </div>
        </div>
        <div>
        <select className="form-select pt-2 pb-2" defaultValue="Person 1">
        <option value="Person 1">Person 1</option>
        <option value="1">Person 2</option>
        <option value="2">Person 3</option>
        <option value="3">Person 4+</option>
        </select>
        </div>
        <div className="pt-4 pb-2 text-center">
            <button className="btn btn-1 text-light w-50 p-3" type="submit">book a table</button>
        </div>
       </div>
       </form>
       </section>
       </>
    )
}

export default Form;
