import React from "react";
import Form from "./Form";
import Info from "./Info";
import Special from "./special";
import Product from "./Product";
import Hero from "./Hero";
import Navigation from "./navigation";
import Footer from "./footer";

const menu=[1,2,3,4,5,6]

const navv=["Home","About","Store","Articles","Contact"]

const App=()=>{
    return(
        <>
        <Navigation navi1={navv}/>
        <Hero/>
        <Info menu1={menu}/>
        <Special/>
        <Product/>
        <Form/>
        <Footer/>
        </>
    )
}

export default App;