import React, { useEffect, useState  } from "react";
import { Link,useNavigate  } from "react-router-dom"; 
import Header from "./Front/Header";
import Footer from "./Front/Footer";
import API_BASE_URL from "../Config";
import { v4 as uuidv4 } from "uuid";
   
import { toast } from "react-toastify";

 

const OrderSuccess = () => {   

  return (
    <>
       <Header  />
       <section className="py-xl-5 py-3">
    <div className="container">
      <div className="row">
        <div className="col-12">
          <nav 
            aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link to="/home" >Home</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Order Success</li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </section>
  <section className="cart-item-block cart-item-block-1">
    <div className="container">
      <div className="row">
        <div className="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12 mb-xl-0 mb-3">
          <div className="card-border mb-3">
            <div className="order-confirm">
                <img src="./assets/images/order-confirm.png" alt=""/>
                <h3 className="success">Your order is Confirmed </h3>
                <p className="text-center">We will sending you an email confirmation shortly</p>
              </div>
          </div>
           
        </div>
        
      </div>
    </div>
  </section>
  
       <Footer/>
    </>
  );
};

export default OrderSuccess;
