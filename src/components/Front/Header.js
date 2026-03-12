import React, { useEffect,useState  } from 'react';
import { useNavigate } from "react-router-dom"; 
import { Link, useLocation } from 'react-router-dom';
import API_BASE_URL from "../../Config";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";

const Header = () => { 
 
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
    const [cartCount, setCartCount] = useState(0);  
      const [userId, setUserId] = useState(localStorage.getItem("user_id"));
    
    const navigate = useNavigate(); 

let deviceId = localStorage.getItem("device_id");
if (!deviceId) {
  deviceId = uuidv4();
  localStorage.setItem("device_id", deviceId);
}



const getCart = () => {
  fetch(`${API_BASE_URL}api/getCart`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      device_id: localStorage.getItem("device_id"),
    }),
  })
    .then((res) => res.json())
    .then((json) => {
      // setCartItems(Object.values(json.cart));
      setCartCount(json.count);
    })
    .catch((err) => console.error(err));
};

  useEffect(() => {
    
     getCart();
}, []);

  return ( 
    <> 
     
  <header>
    <div className="primary-header header-box">
      <div className="container">
        <div className="row">
          <div className="col-12 col-sm-12 col-md-12 col-lg-4 col-xl-5 col-xxl-4 my-auto">
            <div className="logo-block">
              <Link to="/"><img src="./front/assets/images/logo.png" alt=""/></Link> 
              <div className="location-block">
                <span><i className="fa-solid fa-location-dot"></i></span>
                <div>
                  <label>Delivery to</label>
                  <select className="form-select" aria-label="Default select example">
                    <option selected>Chennai, 600056</option>
                    <option value="1">One</option>
                    <option value="2">Two</option>
                    <option value="3">Three</option>
                  </select>
                </div>

              </div> 
            </div>
          </div>
          <div className="col-12 col-sm-12 col-md-12 col-lg-4 col-xl-2 col-xxl-4 my-auto"> 
            <div className="search-block">
              <div className="autocomplete-container">
                <i className="fa-solid fa-search search-icon"></i>
                <input type="text" id="searchInput" placeholder="Search Here" autocomplete="off"/>
                <ul id="suggestionsList" className="suggestions"></ul>
              </div>
            </div> 
          </div>
          <div className="col-12 col-sm-12 col-md-12 col-lg-4 col-xl-5 col-xxl-4 my-auto"> 
            <div className="cart-block">
              <button type="button" className="btn btn-main btn-css-1">Upload</button>
              {userId ? (
                <>
                 <Link to="/myprofile"className="btn transparent desktop-show"><img src="./front/assets/images/user.svg" alt=""/> My Profile</Link> 
                 </>
                
              ) : (
                 <Link to="/login-register"className="btn transparent desktop-show"><img src="./front/assets/images/user.svg" alt=""/> Login/ Signup</Link>
              )}
              
              <a href="#" className="transparent"><img src="./front/assets/images/offer.svg" alt=""/> Offers</a>
              <Link to="/cart" className="btn position-relative desktop-show">
                <img src="./front/assets/images/cart.svg" alt=""/>
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  <span className='cartcount'>{cartCount}</span>
                  <span className="visually-hidden">unread messages</span>
                </span>
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
     <div className="secondary-header">
      <div className="container">
        <div className="row">
          <div className="col-12 d-xl-block d-none">
            <div className="wsmobileheader clearfix">
              <a id="wsnavtoggle" className="wsanimated-arrow"><span></span></a> 
              <div className="wssearch clearfix">
                <i className="wsopensearch fas fa-search"></i>
                <i className="wsclosesearch fas fa-times"></i>
                <div className="wssearchform clearfix">
                  <form>
                    <input type="text" placeholder="Search Here"/>
                  </form>
                </div>
              </div>
            </div> 



            <div className="headtoppart clearfix">
              <div className="headerwp clearfix">
                <div className="headertopleft clearfix">

                </div>
              </div>

              <div className="headerfull">
                <div className="wsmain clearfix"> 
                  <nav className="wsmenu clearfix">
                    <ul className="wsmenu-list">
                      <li aria-haspopup="true"><a href="#" className="navtext"><span>Home</span></a></li>
                      <li aria-haspopup="true"><a href="#" className="navtext"><span>Medicine</span></a>
                        <div className="wsshoptabing wtsdepartmentmenu clearfix">
                          <div className="wsshopwp clearfix">
                            <ul className="wstabitem clearfix">
                              <li className='wsshoplink-active'><a href="#">Health Condition</a>
                                <div className="wstitemright clearfix">
                                  <div className="container-fluid">
                                    <div className="row">
                                      <div className="col-lg-3 col-md-12 clearfix categories_list_items">
                                        <ul className="wstliststy02 clearfix">
                                          <li className="wstheading clearfix">Personal Care</li>
                                          <li><a href="#">All</a></li>
                                          <li><a href="#">Hair Care <span className="wstmenutag greentag">New</span></a>
                                          </li>
                                          <li><a href="#">Face Care</a></li>
                                          <li><a href="#">Pain Relief</a></li>
                                        </ul>
                                      </div>
                                      <div className="col-lg-3 col-md-12 clearfix categories_list_items">
                                        <ul className="wstliststy02 clearfix">
                                          <li className="wstheading clearfix">Liver Care</li>
                                          <li><a href="#">All Liver care Products </a> </li>
                                        </ul>
                                      </div>
                                      <div className="col-lg-3 col-md-12 clearfix categories_list_items">
                                        <ul className="wstliststy02 clearfix">
                                          <li className="wstheading clearfix">OTC Product</li>
                                          <li><a href="#">All Sexual Wellness OTC</a> </li>
                                          <li><a href="#">Diabetes care OTC</a> </li>
                                          <li><a href="#">Vaji care <span className="wstmenutag bluetag">50% off</span></a>
                                          </li>
                                        </ul>
                                      </div>
                                      <div className="col-lg-3 col-md-12 clearfix categories_list_items">
                                        <ul className="wstliststy02 clearfix">
                                          <li className="wstheading clearfix">Vitamin & Supplement</li>
                                          <li><a href="#">All Vitamins and Supplements</a> </li>
                                          <li><a href="#">Vitamin & Supplement</a> </li>
                                        </ul>
                                      </div>
                                      <div className="col-lg-12 wstadsize01 clearfix mt-3"><a href="#"><img
                                            src="./front/assets/images/menu-banner.png" alt=""/></a></div>
                                      <div className="col-lg-6 wstadsize02 clearfix"><a href="#"><img
                                            src="images/ad-size02.jpg" alt=""/></a></div>
                                    </div>
                                  </div>
                                </div>
                              </li>
                              <li><a href="#" className="all-medicine">All mediation</a></li>
                            </ul>
                          </div>
                        </div>
                      </li>

                      <li aria-haspopup="true"><a href="#" className="navtext"><span>Find Clinic</span></a></li>
                      <li aria-haspopup="true">
                        <Link  className="navtext" to={`/doctor-list-page`}> <span>Consult a doctor</span></Link>
                        </li>
                      <li aria-haspopup="true"><a href="#" className="navtext"><span>Treatment</span></a>
                        <ul className="sub-menu">
                          <li><a href="#"><i className="fas fa-user-tie"></i>Respiratory Problems</a></li>
                          <li><a href="#"><i className="fas fa-heart"></i>Liver Problems </a></li>
                          <li><a href="#"><i className="fas fa-bell"></i>Kidney Problem</a></li>
                          <li><a href="#"><i className="fas fa-question-circle"></i>Female Health Issues</a></li>
                          <li><a href="#"><i className="fas fa-sign-out-alt"></i>Digestive Issues</a></li>
                          <li><a href="#"><i className="fas fa-question-circle"></i>Female Health Issues</a>
                            <ul className="sub-menu submenu-2">
                              <li><a href="#"><i className="fas fa-user-tie"></i>Respiratory Problems</a></li>
                              <li><a href="#"><i className="fas fa-user-tie"></i>Respiratory Problems</a></li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                      <li aria-haspopup="true"><a href="#" className="navtext"><span>Health Insights</span></a></li>
                      <li aria-haspopup="true"><a href="#" className="navtext"><span>Care plan</span></a></li>
                    </ul>
                  </nav>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="col-12 mobile-header">
      <div className="header sticky">
        <div  className={`menu__btn ${menuOpen ? "open" : ""}`}
        onClick={toggleMenu}>
          <div className="menu__btn__lines"></div>
        </div>
        <a href="index.html" className="header__logo"><img src="./assets/images/logo.png" alt=""/></a>
        <div className="menu__horizontal">
          <div className="menu__horizontal__wrapper">
            <div className="header__menu">
              <ul  className={`main__menu ${menuOpen ? "open" : ""}`}>
                <li className="menu__item menu__item__group">
                  <a href="#" className="d-flex align-items-center justify-content-between gap-3 menuItem__link">
                        <div className="d-flex align-items-center gap-2">
                          <span className="user-icon">
                            <i className="fa-regular fa-user me-0"></i>
                          </span>
                          <div className="d-flex flex-column gap-0 user-detail">
                            <span className="text-white">Hi there!</span>
                            <span className="text-white">Log In / Sign Up</span>
                          </div>
                        </div>
                        <i className="fa-solid fa-chevron-right me-0"></i>
                      </a>
                </li>
                <li className="menu__item menu__item__group"><a href="#" className="menuItem__link">Home</a></li>
                <li className="menu__item menu__item__group">
                  <a href="index.html" className="menuItem__link">Medicine</a>
                  <ul className="sub__menu">
                    <li className="wsshoplink-active menu__item menuItem__has__child">
                      <a href="#" className="menuItem__link expand-btn">
                        Health Condition
                      </a>
                      <ul className="sub__menu sub__menu--right">
                        <li className="menu__item"><a href="#" className="menuItem__link">All</a>
                         <div className="sub__menu mega__menu menu__category">
                    <div className="megaMenu__wrap">
                      <div className="megaMenu__inner">
                        <div className="megaMenu__item">
                          <div className="megaMenuTitle">
                            <a href="">Personal Care</a>
                          </div>
                          <div className="megaMenuContent">
                            <ul className="sub__menu--static">
                              <li className="menu__item"><a href="#" className="menuItem__link">Personal Care</a>
                              </li>
                              <li className="menu__item"><a href="#" className="menuItem__link">Personal Care</a>
                              </li>
                              <li className="menu__item"><a href="#" className="menuItem__link">Face Care</a>
                              </li>
                              <li className="menu__item"><a href="#" className="menuItem__link">Pain Relief</a>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div className="megaMenu__item">
                          <div className="megaMenuTitle">
                            <a href="">Liver Care</a>
                          </div>
                          <div className="megaMenuContent">
                            <ul className="sub__menu--static">
                              <li className="menu__item"><a href="#" className="menuItem__link">All Liver care Products </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div className="megaMenu__item">
                          <div className="megaMenuTitle">
                            <a href="">OTC Product</a>
                          </div>
                          <div className="megaMenuContent">
                            <ul className="sub__menu--static">
                              <li className="menu__item"><a href="#" className="menuItem__link">All Sexual Wellness OTC</a>
                              </li>
                              <li className="menu__item"><a href="#" className="menuItem__link">All Sexual Wellness OTC</a>
                              </li>
                              <li className="menu__item"><a href="#" className="menuItem__link">Vaji care</a>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div className="megaMenu__item">
                          <div className="megaMenuTitle">
                            <a href="">Vitamin & Supplement</a>
                          </div>
                          <div className="megaMenuContent">
                            <ul className="sub__menu--static">
                              <li className="menu__item"><a href="#" className="menuItem__link">All Vitamins and Supplements</a>
                              </li>
                              <li className="menu__item"><a href="#" className="menuItem__link">Vitamin & Supplement</a>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li className="menu__item menu__item__group">
                  <a href="#" className="menuItem__link">Find Clinic</a>
                   
                </li>
                <li className="menu__item menu__item__group">
                  <a href="#" className="menuItem__link">Consult a doctor</a>
                </li>
                 
                <li className="menu__item menu__item__group">
                  <a href="#" className="menuItem__link">Treatment</a>
                  <ul className="sub__menu">
                    <li className="menu__item"><a href="#" className="menuItem__link">Respiratory Problems</a></li>
                    
                    <li className="menu__item">
                      <a href="#" className="menuItem__link expand-btn">
                        Liver Problems 
                      </a>
                      <ul className="sub__menu sub__menu--left">
                        <li className="menu__item"><a href="#" className="menuItem__link">Rhinitis</a></li>
                        <li className="menu__item"><a href="#" className="menuItem__link">Sinusitis</a></li>
                        <li className="menu__item"><a href="#" className="menuItem__link">Cough</a></li>
                        <li className="menu__item"><a href="#" className="menuItem__link">Asthma</a></li>
                      </ul>
                    </li>
                    <li className="menu__item"><a href="#" className="menuItem__link">Kidney Problem</a></li>
                    <li className="menu__item"><a href="#" className="menuItem__link">Kidney Problem</a></li>
                    <li className="menu__item"><a href="#" className="menuItem__link">Female Health Issues</a></li>
                    <li className="menu__item"><a href="#" className="menuItem__link">Digestive Issues</a></li>
                    <li className="menu__item"><a href="#" className="menuItem__link">Female Health Issues</a></li>
                  </ul>
                </li>
                <li className="menu__item menu__item__group"><a href="#" className="menuItem__link">Health Insights</a></li>
                <li className="menu__item menu__item__group"><a href="#" className="menuItem__link">Care plan</a></li>
              </ul>
              
            </div>
          </div>
          <div className="menu__horizontal__btn">
            <div className="menuBtn__wrapper">
              <button className="menu__prev">
                <i className="fa-solid fa-angle-left"></i>
              </button>
              <button className="menu__next">
                <i className="fa-solid fa-angle-right"></i>
              </button>
            </div>
          </div>
        </div>
        <div className="cart__login__search">
          <ul className="list__icon">
            <li><a href=""><i className="fa-solid fa-magnifying-glass"></i></a></li>
            <li><a href=""><i className="fa-regular fa-user"></i></a></li>
            <li><a href=""><i className="fa-solid fa-map-location-dot"></i></a></li>
            <li><a href=""><i className="fa-solid fa-cart-shopping"></i></a></li>
          </ul>
        </div>
      </div>
    </div>  
  </header>
  
</> 
  );
};

export default Header;
