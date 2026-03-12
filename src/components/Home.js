import React, { useEffect, useState,useRef  } from "react";
import { Link,useNavigate  } from "react-router-dom"; 
import Header from "./Front/Header";
import Footer from "./Front/Footer";
import API_BASE_URL from "../Config";
import { v4 as uuidv4 } from "uuid";

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation, Autoplay } from 'swiper/modules';
import { toast } from "react-toastify";

 

const Home = () => { 
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [selected, setSelected] = useState("");
 const [activeTab, setActiveTab] = useState("all");
 const [products, setProducts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
 const [query, setQuery] = useState("");
 const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef(null);
  const [categoriesData, setCategoriesData] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [doctors, setDoctors] = useState([]);


   useEffect(() => {
    fetch(`${API_BASE_URL}api/getproductsAll`)
      .then((res) => res.json())
      .then((json) => {
        if (json?.status && Array.isArray(json.data)) {
          setProducts(json.data);
        }
      })
      .catch((err) => console.log("Error fetching products:", err));
  }, []);

 useEffect(() => {
    if (!query) {
      setSuggestions([]);
      return;
    }

    const filtered = products.filter(p =>
      p?.name?.toLowerCase().includes(query.toLowerCase())
    ); 
    setSuggestions(filtered);
  }, [query, products]);


   const handleSelect = (product) => {
 
    setQuery(product.name);
    setIsOpen(false); 
  };

  useEffect(() => {
    fetch(`${API_BASE_URL}api/getproducts`)
      .then((res) => res.json())
      .then((json) => {

        if (json.status && Array.isArray(json.data)) {
          setCategoriesData(json.data);
        }
         
      })
      .catch((err) => console.log("Error fetching products:", err));
  }, []);
 
   const filteredProducts =
    activeTab === "all"
      ? categoriesData.flatMap((c) => c.products) // all products
      : categoriesData.find((c) => c.category.id.toString() === activeTab)?.products || [];


   const fetchCategoryData = () => {
      let isCalled = false;

      if (!isCalled) {
        fetch(`${API_BASE_URL}api/categories_front`)
          .then(res => res.json())
          .then(data => {
            const list = Array.isArray(data) ? data : data.data;
            setCategories(list || []);
          })
          .catch(err => console.log(err));
      }

      return () => {
        isCalled = true;
      };
  };

   const handleSuggestionClick = (name) => {
    setQuery(name);
    setSuggestions([]); // hide suggestions after selection
  };

  const handleSearch = () => {
  let categorySlug = "";

  const cat = categories.find(c => c.id == selected);
  if (cat) {
    categorySlug = cat.slug;
  }

  navigate(`/category/${categorySlug}?search=${query}`);
};

   useEffect(() => {
 fetchCategoryData();
}, []);


const fetchBrandData = () => {
      let isCalled = false;

      if (!isCalled) {
        fetch(`${API_BASE_URL}api/brandData`)
          .then(res => res.json())
          .then(data => {
            const list = Array.isArray(data) ? data : data.data;
            setBrands(list || []);
          })
          .catch(err => console.log(err));
      }

      return () => {
        isCalled = true;
      };
  };

   useEffect(() => {
 fetchBrandData();
}, []);

let deviceId = localStorage.getItem("device_id");
if (!deviceId) {
  deviceId = uuidv4();  // generates unique universal ID
  localStorage.setItem("device_id", deviceId);
}

const addToCart = (id, qty) => {
  const payload = {
    device_id: deviceId,  
    id: id,
    qty: qty, // or selected qty
  };

  
  fetch(`${API_BASE_URL}api/addToCart`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    }, 
    body: JSON.stringify(payload),
  })
    .then((res) => res.json())
    .then((json) => {

      const count = Object.keys(json.cart).length;
      setCartCount(count);
      const el = document.querySelector(".cartcount");
      if (el) el.innerText = count;

      console.log("Cart Updated:", json.cart,count);
      // alert("Added to Cart");
      toast.success(" Item added to Cart");
    })
    .catch((err) => console.error("Add to cart error:", err));
};


 const fetchDoctors = async (page = 1,min=0,max=10000,sortby) => {
     
    const response = await fetch(
      `${API_BASE_URL}api/doctorFrontList?minPrice=${min}&maxPrice=${max}&sortby=${sortby}&page=${page}`
    );
  
    const json = await response.json();
  
    if (json.status) { 
      setDoctors(json.data.data); 
    }
  };
  
  useEffect(() => {
    fetchDoctors(1);
  }, []);
  return (
    <>
       <Header/>
       <section className="banner-section">
    <div className="container">
      <div className="row">
        <div className="col-12 col-sm-12 col-md-12 col-lg-10 col-xl-12 mx-auto">
          <div className="banner-text">
            <h1 className="big-heading">Say Goodbye to High Medicine Prices</h1>
            <span>Compare prices and save up to 51%</span>
          </div>
          <div className="hero" role="region" aria-label="Search hero">
            <div className="search-bar" role="search" aria-label="Search for medicine"> 
              <div className="select-block-1" id="categoryToggle" tabindex="0" aria-haspopup="listbox" aria-expanded="false"> 
                 <div className="location-block-1"> 
                <div> 
                  <select className="form-select border-0" aria-label="Default select example"   value={selected} onChange={(e) => setSelected(e.target.value)}>
                    <option selected>Select All Medicine</option>
                    {categories.map((cat) => (
                      <option key={cat.slug} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

              </div> 
              </div>
              <div className="divider" aria-hidden="true"></div> 
                <div className="autocomplete">
                  <input
                    type="text" id="searchInput"
                    placeholder="Search for medicine"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                  />
                  <ul id="suggestionsList" className="suggestions"  style={{ display: suggestions.length > 0 ? "block" : "none" }}>
                    {suggestions.length > 0 ? (
                      suggestions.map(p => (
                        <li className="suggestion-item" key={p.id}  onClick={() => handleSuggestionClick(p.name)}>
                          {p.name} - ₹{p.price}
                        </li>
                      ))
                    ) : query ? (
                      <li>No products found</li>
                    ) : null}
                  </ul>
 
                </div>
              <div className="search-btn-wrap">
                <button className="btn btn-main btn-css-1 search-btn-wrap"  onClick={handleSearch} id="searchBtn" type="button">Search here</button>
              </div>
            </div>
        </div>
      </div>
    </div>
  </div>
  </section> 
  <section className="category-block">
    <div className="container">
      <div className="row">
        <div className="grid-5">
          <div className="category-card">
            <Link to="/category"  className="stretched-link position-relative">
              <div>
                <h4>Medicine</h4>
                <p>Order online</p>
                <span>
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </div>
              <div className="category-img">
                <img src="./front/assets/images/medicine-1.png" alt=""/>
              </div>
            </Link>
          </div>
          <div className="category-card">
            <a href="#" className="stretched-link position-relative">
              <div>
                <h4>Health Product</h4>
                <p>Order online</p>
                <span>
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </div>
              <div className="category-img">
                <img src="./front/assets/images/medicine-2.png" alt=""/>
              </div>
            </a>
          </div>
          <div className="category-card">
            <a href="#" className="stretched-link position-relative">
              <div>
                <h4>Consult a Doctor</h4>
                <p>Consult online</p>
                <span>
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </div>
              <div className="category-img">
                <img src="./front/assets/images/medicine-3.png" alt=""/>
              </div>
            </a>
          </div>
          <div className="category-card">
            <a href="#" className="stretched-link position-relative">
              <div>
                <h4>Vitamin Products</h4>
                <p>Order online</p>
                <span>
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </div>
              <div className="category-img">
                <img src="./front/assets/images/medicine-4.png" alt=""/>
              </div>
            </a>
          </div>
          <div className="category-card">
            <a href="#" className="stretched-link position-relative">
              <div>
                <h4>Women's Care</h4>
                <p>Order online</p>
                <span>
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </div>
              <div className="category-img">
                <img src="./front/assets/images/medicine-5.png" alt=""/>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section> 
  <section className="discount-block section-padding">
    <div className="container">
      <div className="row">
        <div className="col-12">
          <div className="owl-carousel owl-theme center-arrow" id="offer-banner">
              <div className="item">
                  <div className="discount-box position-relative">
               <img src="./front/assets/images/product-6.png" alt=""/>
                <div className="discount-content">
                  <h4>Exclusive Discount</h4>
                  <h2>Discover a World of Joy and Magic in Every Outfit</h2>
                  <p>Transform Ordinary Moments into Extraordinary Adventures
with Our Unique Collection</p>
               <a href="#">view All <i className="fa-solid fa-arrow-right"></i></a>
                </div>
             </div>
              </div>
               <div className="item">
                  <div className="discount-box position-relative">
               <img src="./front/assets/images/product-6.png" alt=""/>
                <div className="discount-content">
                  <h4>Exclusive Discount</h4>
                  <h2>Discover a World of Joy and Magic in Every Outfit</h2>
                  <p>Transform Ordinary Moments into Extraordinary Adventures
with Our Unique Collection</p>
               <a href="#">view All <i className="fa-solid fa-arrow-right"></i></a>
                </div>
             </div>
              </div>
               <div className="item">
                <div className="discount-box discount-box-2 position-relative">
               <img src="./front/assets/images/product-7.png" alt=""/>
                <div className="discount-content">
                  <h4>Exclusive Discount</h4>
                  <h2>Discover a World of Joy and Magic in Every Outfit</h2>
                  <p>Transform Ordinary Moments into Extraordinary Adventures
with Our Unique Collection</p>
               <a href="#">view All <i className="fa-solid fa-arrow-right"></i></a>
                </div>
             </div>
               </div>
         </div>
           
             
        </div>
      </div>
    </div>
  </section> 
  <section className="discount-box">
    <div className="container">
      <div className="row">
        <div className="grid-4">
          <a href="#" className="offer-block-1 offer-box">
            <div className="img-block">
              <img src="./front/assets/images/first-aid-box.png" alt=""/>
              <span className="arrow-circle arrow-circle-bg">
                <div className="offer-arrow-bg-1 arrow-common">
                  <i className="fa-solid fa-chevron-right"></i>
                </div>
              </span>
            </div>
            <h4>Patient Assistance Program </h4>
          </a>
          <a href="#" className="offer-block-2 offer-box">
            <div className="img-block">
              <img src="./front/assets/images/tablet.png" alt=""/>
              <span className="arrow-circle arrow-circle-bg-2">
                <div className="offer-arrow-bg-2 arrow-common">
                  <i className="fa-solid fa-chevron-right"></i>
                </div>
              </span>
            </div>
            <h4>Patient Assistance Program </h4>
          </a>
          <a href="#" className="offer-block-3 offer-box">
            <div className="img-block">
              <img src="./front/assets/images/tablet-1.png" alt=""/>
              <span className="arrow-circle arrow-circle-bg-3">
                <div className="offer-arrow-bg-3 arrow-common">
                  <i className="fa-solid fa-chevron-right"></i>
                </div>
              </span>
            </div>
            <h4>Why people Love us?</h4>
          </a>
          <a href="#" className="offer-block-4 offer-box">
            <div className="img-block">
              <img src="./front/assets/images/plus.png" alt=""/>
              <span className="arrow-circle arrow-circle-bg-4">
                <div className="offer-arrow-bg-4 arrow-common">
                  <i className="fa-solid fa-chevron-right"></i>
                </div>
              </span>
            </div>
            <h4>Patient Assistance Program </h4>
          </a>
        </div>
      </div>
    </div>
  </section> 
  <section className="health-concern section-padding">
    <div className="container">
      <div className="row">
        <div className="col-12">
          <h2>Browse by Health Concern</h2>
        </div>
        <div className="grid-6">
           {categories.slice(0,6).map((cat, index) => (
  <div
    key={cat.id || cat.slug || index}
    className={`bg-${index + 1} common-bg`}
  >
    <Link to={`/category/${cat.slug}`}>
      <h4>
        {cat.name.replace(/\b\w/g, (c) => c.toUpperCase())}
      </h4>

      <img
        src={
          cat.image
            ? `${API_BASE_URL}public/category/${cat.image}`
            : `${API_BASE_URL}public/noimage.jpg`
        }
        alt={cat.name}
      />
    </Link>
  </div>
))}

           
        </div>
      </div>
    </div>
  </section> 
  <section className="category section-padding pt-0">
    <div className="container">
      <div className="row">
        <div className="col-12">
          <h2>Brands</h2>
        </div>
        <div className="col-12">
            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={10}
              slidesPerView={4}
              navigation
              loop={true}
              autoplay={{ delay: 3000 }}
              breakpoints={{
                0: { slidesPerView: 1 },
                600: { slidesPerView: 2 },
                1000: { slidesPerView: 6 },
              }}
            >
              {brands.map(brand => (
                <SwiperSlide key={brand.id}>
                  <div className="item">
                    <Link to={`/category/${brand.slug}`}>
                      <div className="product-thumb">
                        <img
                          src={brand.image ? `${API_BASE_URL}public/brand/${brand.image}` : `${API_BASE_URL}public/noimage.jpg`}
                          alt={brand.name}
                        />
                      </div>
                      <h3>{brand.name.replace(/\b\w/g, c => c.toUpperCase())}</h3>
                    </Link>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
        </div>
      </div>
    </div>
  </section> 
  <section className="menbershib-block">
    <div className="container">
      <div className="row">
        <div className="col-12 col-sm-12 col-md-12 col-lg-6 col-xl-6 col-xxl-6 my-auto">
          <div className="price-blog">
            <h2>Become a Gold Membership</h2>
            <span>Reduce your medical expenses with Membership</span>
            <div className="member-price d-lg-flex d-none">
              <a href="#" className="btn-explore" aria-label="Explore Now">
                <p className="btn-text">Explore Now</p>
                <p className="btn-icon" aria-hidden="true">
                  <i className="fa-solid fa-chevron-right"></i>
                </p>
              </a>
              <div className="price-tag">
                <del>2350.00</del>
                <span>450.00</span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-12 col-md-12 col-lg-6 col-xl-6 col-xxl-6 my-auto">
          <div className="btn-grp">
            <a href="#" className="btn-outline">
              <span className="btn-text">Order With Whats App</span>
              <span className="btn-icon"><i className="fa-brands fa-whatsapp"></i></span>
            </a>
            <a href="#" className="btn-outline">
              <span className="btn-text">Call Us to order</span>
              <span className="btn-icon"><i className="fa-solid fa-phone"></i></span>
            </a>
            <a href="#" className="btn-outline">
              <span className="btn-text">Scan RX</span>
              <span className="btn-icon"><i className="fa-solid fa-camera"></i></span>
            </a>
          </div>
           <div className="member-price d-flex align-items-center justify-content-center d-lg-none mt-4 gap-3">
              <a href="#" className="btn-explore" aria-label="Explore Now">
                <p className="btn-text">Explore Now</p>
                <p className="btn-icon" aria-hidden="true">
                  <i className="fa-solid fa-chevron-right"></i>
                </p>
              </a>
              <div className="price-tag">
                <del>2350.00</del>
                <span>450.00</span>
              </div>
            </div>
        </div>
      </div>
    </div>
  </section> 
  <section className="popular-product section-padding">
    <div className="container">
      <div className="row">
        <div className="col-12 mx-auto">
          <h2 className="text-center">Best Selling Products in</h2>
            <div id="myBtnContainer">
        <ul className="nav">
          <li>
            <button
              className={`nav-link btn ${activeTab === "all" ? "active" : ""}`}
              onClick={() => setActiveTab("all")}
            >
              All
            </button>
          </li>
          {categoriesData.map((c) => (
            <li key={c.category.id}>
              <button
                className={`nav-link btn ${
                  activeTab === c.category.id.toString() ? "active" : ""
                }`}
                onClick={() => setActiveTab(c.category.id.toString())}
              >
                {c.category.name.replace(/\b\w/g, (ch) => ch.toUpperCase())}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Product Grid */}
      <div className="grid-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div key={product.id} >
              <div className="product-card">
                <div className="product-top"> 
                    <Link  key={product.slug} to={`/product/${product.slug}`}>
                    <img
                    src={
                      product.images
                        ? `${API_BASE_URL}public/productimages/${product.images.split(",")[0]}`
                        : `${API_BASE_URL}public/noimage.jpg`
                    }
                    className="product-img"
                    alt={product.name}
                  />
                  </Link>

                </div>
                <div className="product-details w-100">
                  <p className="category">{product.category_title.name}</p>
                  <Link  key={product.slug} to={`/product/${product.slug}`}><h4 className="title">{product.name} ( {product?.weight} {product?.medicine_title?.name})</h4></Link>
                  <div className="price-tag">
                    {product.dprice && <del>{product.dprice}</del>}
                    <span>₹ {product.price}</span>
                  </div>
                  <div className="rating">
                    <a href="#"><i className="fa-solid fa-star"></i></a>
                    <a href="#"><i className="fa-solid fa-star"></i></a>
                    <a href="#"><i className="fa-solid fa-star"></i></a>
                    <a href="#"><i className="fa-regular fa-star"></i></a>
                  </div>
                  <Link
                    to="#"
                    className="btn btn-main btn-css w-100 d-block text-center"
                     onClick={() => addToCart(product.id, 1)} 
                  >
                    <span className="btn-icon">
                      <i className="fa-solid fa-cart-shopping"></i>
                    </span>
                    <span className="btn-text">Order Now</span>
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No products found for this category.</p>
        )}
      </div>
        </div>
      </div>
    </div>
  </section> 
  <section className="cta-block-1 section-padding pt-0">
    <div className="container">
      <div className="row">
        <div className="col-12">
          <div className="cta-block position-relative primary-gradiant">
            <img src="./front/assets/images/doctor-group.png" alt="" className="doctor-group"/>
            <div className="row">
              <div className="col-12">
                <h2>Skip the travel! <br/>Take Online Doctor Consultation</h2>
                <span>Private consultation + Audio call · Starts at just ₹199</span>
                <div className="d-flex align-items-center gap-3 consult-space">
                  <div className="avatar-img-block">
                    <img src="./front/assets/images/avatar.png" alt=""/>
                    <img src="./front/assets/images/avatar.png" alt=""/>
                    <img src="./front/assets/images/avatar.png" alt=""/>
                  </div>
                  <p className="text-white d-flex align-items-center gap-2  ">+172 Doctors are online  <span
                      className="dot"></span></p>
                </div>
                <div className="consult">
                  <button type="button" className="btn btn-main btn-css">Consult Now</button>
                  <div className="price-tag">
                    <del>2350.00</del>
                    <span>450.00</span>
                  </div>
                </div>
                <a href="tel:+91 9876789999" className="btn btn-main btn-css"><i className="fa-solid fa-phone"></i>+91 9876789999</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section> 
  <section className="feature-doctor section-padding">
    <div className="container">
      <div className="row">
        <div className="col-12">
          <div className="doctor-heading">
            <h2>Our Featured Doctors</h2>
            <Link   to={`/doctor-list-page`}> View All</Link> 
          </div>
        </div>
        <div className="grid-3">
          {doctors.length > 0 ? (
                  doctors.map((doctor) => (
          <div className="doctor-card"   key={doctor.id} >
            <div className="doctor-header">
              <div className="d-flex align-items-center justify-content-center flex-column gap-2">
                <div className="doctor-img">
                  <Link  key={doctor.slug} to={`/doctordetails/${doctor.slug}`}>
                      <img
                            src={
                              doctor.images
                                ? `${API_BASE_URL}public/doctorimages/${doctor.images.split(",")[0]}`
                                : `${API_BASE_URL}public/noimage.jpg`
                            } 
                            alt={doctor.name}
                          /> 
                    </Link> 
                </div>
                <div className="doctor-views">
                  <i className="fa-solid fa-chart-line"></i> 4138 Views
                </div>
              </div>

              <div className="doctor-info">
                <h4 className="doctor-name">{doctor?.name} <span className="spec">({doctor?.department_title?.name})</span></h4>

                <div className="doctor-rating">
                  <span className="stars">
                    <a href="#"><i className="fa-solid fa-star"></i></a>
                    <a href="#"><i className="fa-solid fa-star"></i></a>
                    <a href="#"><i className="fa-solid fa-star"></i></a>
                    <a href="#"><i className="fa-regular fa-star"></i></a>
                  </span>
                  <span className="score">(4.5/5)</span>
                </div>

                <div className="verified">
                  <i className="fa-solid fa-circle-check"></i> Verified
                </div>

                <p className="desc">
                  {doctor?.specializations}<br/>
                  <strong><b>{doctor?.experience}</b></strong><br/>
                  <b> B.A.MS & M.S.</b>
                </p>
              </div>


            </div>
            <hr className="divider"/>
            <div className="location">
              <i className="fa-solid fa-location-dot"></i> Chennai, India
            </div>
            <p className="doctor-details">
              {doctor?.short_desc}
            </p>
            <hr className="divider"/>
            <div className="doctor-footer">
              <a href="#" className="btn btn-main btn-css-1">
                Book a consultation
              </a>

              <div className="price-tag">
                <span>{doctor?.videocall_price}</span>
                <span>Free</span>
              </div>
            </div>
          </div>
           ))
                ) : (
                  <p> </p>
                )}
        </div>
      </div>
    </div>
  </section>
  
  <section className="brand-cta position-relative">
    <div className="container">
      <div className="row">
        <img src="./front/assets/images/product-4.png" alt="" className="img-4"/>
        <img src="./front/assets/images/product-5.png" alt="" className="img-5"/>
        <div className="col-12">
          <div className="brand-cta-content">
              <h2>Our Feature Brands </h2>
              <span>Reduce your Medical Expenses with Membership</span>
              <div className="member-price">
              <a href="#" className="btn-explore" aria-label="Explore Now">
                <p className="btn-text">Explore Now</p>
                <p className="btn-icon" aria-hidden="true">
                  <i className="fa-solid fa-chevron-right"></i>
                </p>
              </a>
              <div className="price-tag">
                <span>2350.00</span>
                <span>450.00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section> 
   <section className="testimonail-block section-padding">
     <div className="container">
      <div className="row">
        <div className="col-12">
          <div className="owl-carousel owl-theme center-arrow" id="testimonial">
            <div className="item">
              <div className="testimonial-content">
                 <div className="d-flex align-items-center gap-3">
                   <img src="./front/assets/images/avatar.png" alt=""/>
                   <div>
                       <div className="rating">
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-regular fa-star"></i></a>
                      </div>
                      <span>John Dio</span>
                   </div>
                 </div>
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              </div>
            </div>
            <div className="item">
              <div className="testimonial-content">
                 <div className="d-flex align-items-center gap-3">
                   <img src="./front/assets/images/avatar.png" alt=""/>
                   <div>
                       <div className="rating">
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-regular fa-star"></i></a>
                      </div>
                      <span>John Dio</span>
                   </div>
                 </div>
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              </div>
            </div><div className="item">
              <div className="testimonial-content">
                 <div className="d-flex align-items-center gap-3">
                   <img src="./front/assets/images/avatar.png" alt=""/>
                   <div>
                       <div className="rating">
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-regular fa-star"></i></a>
                      </div>
                      <span>John Dio</span>
                   </div>
                 </div>
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              </div>
            </div>
            <div className="item">
              <div className="testimonial-content">
                 <div className="d-flex align-items-center gap-3">
                   <img src="./front/assets/images/avatar.png" alt=""/>
                   <div>
                       <div className="rating">
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-regular fa-star"></i></a>
                      </div>
                      <span>John Dio</span>
                   </div>
                 </div>
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              </div>
            </div>
                   <div className="item">
              <div className="testimonial-content">
                 <div className="d-flex align-items-center gap-3">
                   <img src="./front/assets/images/avatar.png" alt=""/>
                   <div>
                       <div className="rating">
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-regular fa-star"></i></a>
                      </div>
                      <span>John Dio</span>
                   </div>
                 </div>
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              </div>
            </div>       <div className="item">
              <div className="testimonial-content">
                 <div className="d-flex align-items-center gap-3">
                   <img src="./front/assets/images/avatar.png" alt=""/>
                   <div>
                       <div className="rating">
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-regular fa-star"></i></a>
                      </div>
                      <span>John Dio</span>
                   </div>
                 </div>
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              </div>
            </div>       <div className="item">
              <div className="testimonial-content">
                 <div className="d-flex align-items-center gap-3">
                   <img src="./front/assets/images/avatar.png" alt=""/>
                   <div>
                       <div className="rating">
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-regular fa-star"></i></a>
                      </div>
                      <span>John Dio</span>
                   </div>
                 </div>
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              </div>
            </div>       
            <div className="item">
              <div className="testimonial-content">
                 <div className="d-flex align-items-center gap-3">
                   <img src="./front/assets/images/avatar.png" alt=""/>
                   <div>
                       <div className="rating">
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-solid fa-star"></i></a>
                        <a href="#"><i className="fa-regular fa-star"></i></a>
                      </div>
                      <span>John Dio</span>
                   </div>
                 </div>
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              </div>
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

export default Home;
