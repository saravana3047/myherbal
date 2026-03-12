import React, { useState,useEffect } from 'react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
     <footer className="primary-gradiant section-padding">
    <div className="container">
      <div className="row">
        <div className="grid-4 border-b">
          <div>
              <h3  className="d-xl-block d-none">Products</h3>
          </div>
          <div>
              <h3  className="d-xl-block d-none">Links</h3>
          </div>
          <div>
              <h3  className="d-xl-block d-none">Useful Links</h3>
          </div>
          <div>
              <h3  className="d-xl-block d-none">Contact Details</h3>
          </div>
        </div>
        <div className="grid-4">
            <div className="footer-col">
              <div>
                <h3>Products</h3>
              </div>
              <ul>
                <li><a href="#">Key Therapeutic Areas</a></li>
                <li><a href="#">Generic Medicines</a></li>
                <li><a href="#">Biosimilars</a></li>
                <li><a href="#">Specialty Drugs</a></li>
                <li><a href="#">Over-the-Counter</a></li>
                <li><a href="#">Active Pharmaceutical Ingredients</a></li>
                <li><a href="#">Global Institutional Business</a></li>
              </ul>
             </div>
             <div className="footer-col">
              <div>
              <h3>Links</h3>
          </div>
          <ul>
            <li><a href="#">For patients</a></li>
            <li><a href="#">Search for clinics</a></li>
            <li><a href="#">Book Full Body Checkups</a></li>
            <li><a href="#">Wellness Plans</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <div>
              <h3>Useful Links</h3>
          </div>
          <ul>
            <li><a href="#">FAQ's</a></li>
            <li><a href="#privicy-policy">Privacy policy</a></li>
            <li><a href="#cancellation-policy">Cancellation Policy</a></li>
            <li><a href="#shipping-policy">Shopping Policy</a></li>
            <li><a href="#terms-condition">Terms Condition</a></li>
            <li><a href="#">Contact us</a></li>
          </ul>
        </div>
         <div className="footer-col">
           <div>
              <h3>Contact Details</h3>
          </div>
            <ul className="contact-items">

      <li className="item">
        <i className="fa-solid fa-location-dot"></i>
        <span>No. 3/195, PRV Building, Parthasarathy Nagar, Poonamallee Mount High Road, Manapakkam, Chennai - 600 125</span>
      </li>

      <li className="item">
        <i className="fa-regular fa-envelope"></i>
        <a href="mailto:mainadmin@shreevarma.org">mainadmin@shreevarma.org</a>
      </li>

      <li className="item">
        <i className="fa-solid fa-phone"></i>
        <a href="tel:+919500946631"> 9500946631</a> |  <a href="tel:+919500946631">9500946632</a>
      </li>

    </ul>

    <div className="social-icons">
      <a href="#"><i className="fa-brands fa-youtube"></i></a>
      <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
      <a href="#"><i className="fa-brands fa-instagram"></i></a>
      <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
    </div>
        </div>

        </div>
      </div>
    </div>
</footer>
  );
};

export default Footer;
