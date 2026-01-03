import React, { useContext } from 'react'
import HeroSection from '../HeroSection/HeroSection'
import { AppContext, useProductContext } from '../../Context/ProductContext/ProductContext';

function About() {

    const {myname} = useProductContext()

    const aboutData ={
        name: "Sarfaraj Ecommerce"
    };

    return (
        <>
          {myname}
           <HeroSection myData={aboutData}/>
        </>
    )
}

export default About
