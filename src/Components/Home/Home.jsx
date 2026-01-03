import React from 'react'
import HeroSection from '../HeroSection/HeroSection'
import Services from '../Services/Services';
import Trusted from '../Trusted/Trusted';
import Footer from '../Footer/Footer';
import FeatureProduct from '../FeatureProduct/FeatureProduct';

function Home() {

    const myData= {
        name: "Sarfaraj Store"
    };

    return (
        <>
          <div className="">
              <HeroSection myData={myData}/>
             
             <div className=" lg:mt-28">
                 <FeatureProduct/>
                 <Services/>
             </div>
             
              <Trusted/>
              
          </div>
          
        </>
    )
}

export default Home
