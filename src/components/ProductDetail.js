import React, { useEffect, useState  } from "react";
import { Link,useParams } from "react-router-dom"; 
import Header from "./Front/Header";
import Footer from "./Front/Footer"; 
import API_BASE_URL from "../Config";
import { v4 as uuidv4 } from "uuid";
import parse from "html-react-parser";
import DOMPurify from "dompurify";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Thumbs ,Zoom } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import "swiper/css/zoom";

   
import { toast } from "react-toastify";

 

const ProductDetail = () => {
  
   const { slug } = useParams();
  const [product, setProduct] = useState(null);
const [imagesSwip, setImages] = useState(null);
const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [qty, setQty] = useState(0);
  const [userId, setUserId] = useState(localStorage.getItem("user_id"));
  const [wishlisted, setWishlisted] = useState(false); 
   


  const handleMinus = () => {
    setQty(prev => (prev > 0 ? prev - 1 : 0));
  };

  const handlePlus = () => {
    setQty(prev => prev + 1);
  };



  const fetchProduct = async (slug) => {
  const response = await fetch(`${API_BASE_URL}api/product/${slug}`);
  const json = await response.json();
  if (json.status) { 
    setProduct(json.data);  
    const images = json.data.images ? json.data.images.split(",") : [];
    setImages(images); 
  }
};

  useEffect(() => {
    if (slug) {
      fetchProduct(slug);
    }
  }, [slug]);  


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

  console.log(payload);
  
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


const handleWishlist = async (e) => {
  e.preventDefault();
 
  const productId = product.id; // current product id
 const userid = localStorage.getItem("user_id");

console.log(userid);
  try {
    const response = await fetch(
      `${API_BASE_URL}api/wishlist/add`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product_id: productId,
          userid:userid
        }),
      }
    );

    const data = await response.json();

    if (response.status === 201) {
      toast.success(" Added to wishlist"); 
    } else if (response.status === 409) {
      toast.success(" Already in wishlist"); 
    }
  } catch (error) {
    console.error("Wishlist error:", error);
  }
};
  
 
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
                        <li className="breadcrumb-item"><Link to="/home">Home</Link></li>
                        <li className="breadcrumb-item"><Link to={`/category/${product?.category_title?.slug}`} >{product?.category_title?.name}</Link></li>
                        <li className="breadcrumb-item active" aria-current="page">{product?.name}</li>
                      </ol>
                    </nav>
                  </div>
                </div>
              </div>
            </section> 
            <section className="product-detail pb-5 pt-0">
              <div className="container">
                <div className="row">
                  <div className="col-lg-6 col-xl-4"> 
                     {/* Main Slider */} 
                    <Swiper
                      modules={[Navigation, Pagination, Thumbs, Zoom]}
                      navigation
                      zoom={{ maxRatio: 3 }}
                      pagination={{ clickable: true }}
                      thumbs={{ swiper: thumbsSwiper }}
                      className="mySwiper2"
                    >
                      {imagesSwip?.map((img, index) => (
                        <SwiperSlide key={index}>
                          <div className="swiper-zoom-container">
                            <img
                              src={`${API_BASE_URL}public/productimages/${img}`}
                              alt={`image-${index}`}
                            />
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>

                    {/* Thumbnail Slider */}
                    <Swiper
                      modules={[Navigation, Thumbs]}
                      onSwiper={setThumbsSwiper}
                      slidesPerView={4}
                      spaceBetween={10}
                      watchSlidesProgress
                      className="mySwiper"
                    >
                      {imagesSwip?.map((img, index) => (
                        <SwiperSlide key={index}>
                          <img
                            src={`${API_BASE_URL}public/productimages/${img}`}
                            alt={`thumb-${index}`}
                            style={{ cursor: "pointer" }}
                          />
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>
                  <div className="col-lg-6 col-xl-5">
                    <h6 className="thin-heading">{product?.category_title?.name} ( {product?.weight} {product?.medicine_title?.name})</h6>
                    <h4>{product?.name}</h4>
                    <p>{product?.short_desc}</p>
                    <div className="d-flex align-items-center gap-3 mb-2">
                      <div className="rating mb-0">
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-regular fa-star"></i>
                      </div>
                      <span className="rating-text mb-0">
                        (7 ratings)
                      </span>
                    </div>


                    <div className="feature_like_share">
                      
                     <Link
                      href="#"
                      className="whis_list d-md-flex d-none"
                      onClick={(e) => {
                        handleWishlist(e);
                        setWishlisted(true);
                      }}
                    >
                      <i className={wishlisted ? "fa-solid fa-heart text-danger" : "fa-regular fa-heart"}></i>
                    </Link>


                      <a href="#" className="whis_list d-md-flex d-none" type="button" data-bs-toggle="dropdown" aria-expanded="false"><i
                          className="fa-solid fa-share-nodes"></i></a>

                      <ul className="dropdown-menu Social-media-share">
                        <li> <a className="rounded-pill facebook-bg  h1 w-100" href="" target="_blank" rel=""> <span
                              className="product-social-icons"><i className="fa-brands fa-facebook-f"></i> </span>Facebook </a> </li>

                        <li> <a className="rounded-pill whatsapp-bg  h1 w-100" href="" target="_blank" rel=""> <span
                              className="product-social-icons"> <i className="fa-brands fa-whatsapp"></i> </span> Whatsapp</a></li>

                        <li> <a className="rounded-pill twitter-bg  h1 w-100" href="" target="_blank" rel=""> <span
                              className="product-social-icons"> <i className="fa-brands fa-x-twitter"></i> </span>Twitter </a> </li>
                      </ul>
                    </div>
                    <div className="price-tag">
                      <span>{product?.price}</span>
                      <del>{product?.dprice}</del>
                    </div>
                    <div className="tax-text">Inclusive of all taxes</div>
                    <hr/>
                    <div className="product-size">
                      <p className="">Size/Volume</p>
                      <ul className="product-size-values">

                           {product?.productGenericData?.length > 0 ? (
                  product?.productGenericData?.map((productSingle) => (
                          <li className="button-selectable">
                            <Link  key={productSingle.slug} to={`/product/${productSingle.slug}`}  fdprocessedid="2hn44"> 
                          <button className="btn btn-main button-selected rounded-pill text-capitalize">{productSingle?.weight} {productSingle?.medicine_title?.name}</button></Link>
                        </li>
                         ))
                      ) : (
                        <p> </p>
                      )}
                         
                      </ul>
                    </div>
                    <form className="d-flex justify-content-start flex-column mb-xl-5 mb-3">
                      <div className="add_cart_block d-none d-md-block">
                        <button className="btn action_btn  text-uppercase disabled">
                          In Stock
                        </button>
                      </div>
                      <div className="d-inline-flex align-items-center gap-3">
                        <input type="phoneNumber" className="form-control" id="" aria-describedby="phoneNumber"
                          placeholder="Enter Your Phone Number"/>
                        <button type="submit" className="btn btn-main btn-css-1">Notify Me</button>
                      </div>
                    </form>
                    <div className="add_cart_mobile add_cart_mobile justify-content-between">
                          <a href="#" className="whis_list d-lg-none d-flex" data-bs-toggle="offcanvas" data-bs-target="#offcanvasBottom" aria-controls="offcanvasBottom"><i className="fa-solid fa-share-nodes"></i></a>
                          <button className="btn btn-main-outline btn-css-1"><i className="fa-regular fa-heart"></i> Wishlist</button>
                          <button className="btn action_btn  text-uppercase disabled"> Out of Stok</button>
                    </div>
                  

                      <div className="offcanvas offcanvas-bottom" tabindex="-1" id="offcanvasBottom" aria-labelledby="offcanvasBottomLabel">
                        <div className="offcanvas-header">
                          <h5 className="offcanvas-title" id="offcanvasBottomLabel">Share</h5>
                          <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                        </div>
                        <div className="offcanvas-body small p-0">
                          <div className="cart_list">
                            <div className="d-flex cart_list_card">
                            <div className="flex-shrink-0 cart_list_img">
                              <a href="#">
                                <img src="./assets/images/product-1.png" alt=""/>
                              </a>
                            </div>
                            <div className="flex-grow-1 cart_list_info">
                              <div className="cart_list_title"> <a href="#" className="h6">Papulex Cleansing Gel 100ml</a></div>
                              <div className="cart_list_price">₹450.00</div>
                            </div>
                          </div>
                          </div>
                          <div className="social-share">
                            <a href="#" target="_blank" className="btn rounded-pill facebook-bg btn-sm h1"> <i className="fa-brands fa-facebook-f"></i> </a> 
                            <a href="#" target="_blank" className="btn rounded-pill twitter-bg btn-sm h1"> <i className="fa-brands fa-twitter"></i> </a> 
                            <a href="#" target="_blank" className="btn rounded-pill whatsapp-bg btn-sm h1"> <i className="fa-brands fa-whatsapp"></i> </a> </div>
                        
                        </div>
                      </div>

                    <div className="d-flex align-items-center gap-3 mb-4">
                    <span className="d-md-none d-block fw-bold">Qty:</span> 
                      <div className="qty-container">
                        <button 
                          className="qty-btn-minus btn-light" 
                          type="button"
                          onClick={handleMinus}
                        >
                          <i className="fa fa-minus"></i>
                        </button>

                        <input 
                          type="text" 
                          name="qty" 
                          value={qty} 
                          className="input-qty" 
                          readOnly
                        />

                        <button 
                          className="qty-btn-plus btn-light" 
                          type="button"
                          onClick={handlePlus}
                        >
                          <i className="fa fa-plus"></i>
                        </button>
                      </div>
                        <button
                            type="button"
                            className="btn btn-main btn-css-1 d-md-block d-none"
                            onClick={() => addToCart(product?.id, qty)}
                          >
                            <i className="fa-solid fa-cart-shopping"></i> Add To Cart
                          </button>

                    </div>
                    <div className="accordion" id="accordionExample">
                      <div className="accordion-item">
                        <h2 className="accordion-header">
                          <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne"
                            aria-expanded="true" aria-controls="collapseOne">
                            Product Details
                          </button>
                        </h2>
                        <div id="collapseOne" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                          <div className="accordion-body">
                            <ul className="product_spec">
                              <li> <span className="spec_property">Brand</span> <span className="spec_value"> {product?.brand} </span> </li>
                              <li> <span className="spec_property">Model</span> <span className="spec_value"> {product?.model}
                                </span> </li>
                              <li> <span className="spec_property">Color</span> <span className="spec_value">  {product?.color}</span>
                              </li>
                               <li> <span className="spec_property">Relase Date</span> <span className="spec_value">  {product?.releaseDate}</span>
                              </li>
                              <li> <span className="spec_property">Manufacturer Details</span> <span className="spec_value">{product?.features} </span> </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-xl-3 d-xl-block d-none">
                    <div className="add-item">
                      <p className="mb-2 fw-bold">Please add item(s) to proceed</p>
                      <Link to="/cart" className="btn btn-main btn-css-1 w-100" fdprocessedid="2hn44"> <i
                          className="fa-solid fa-cart-shopping"></i> View Cart</Link>
                    </div>
                  </div>
                </div>
              </div>
            </section> 
            <section className="tab-section content">
              <ul className="nav nav-tabs d-flex align-items-center justify-content-center" id="myTab" role="tablist">
                <li className="nav-item" role="presentation">
                  <button className="nav-link active" id="home-tab" data-bs-toggle="tab" data-bs-target="#home-tab-pane" type="button"
                    role="tab" aria-controls="home-tab-pane" aria-selected="true">Description</button>
                </li>
                <li className="nav-item" role="presentation">
                  <button className="nav-link" id="profile-tab" data-bs-toggle="tab" data-bs-target="#profile-tab-pane" type="button"
                    role="tab" aria-controls="profile-tab-pane" aria-selected="false">Directions for Use</button>
                </li>
                <li className="nav-item" role="presentation">
                  <button className="nav-link" id="contact-tab" data-bs-toggle="tab" data-bs-target="#contact-tab-pane" type="button"
                    role="tab" aria-controls="contact-tab-pane" aria-selected="false">FAQ</button>
                </li>
                
              </ul>
              <div className="tab-content" id="myTabContent">
                <div className="tab-pane fade show active" id="home-tab-pane" role="tabpanel" aria-labelledby="home-tab" tabindex="0">
                  <div className="container">
                    <div className="row">
                      <div className="col-12">
                        <div className="grey-bg">
                                <h4>Description</h4> 
                              <div
                                  dangerouslySetInnerHTML={{
                                    __html: product?.description,
                                  }}
                                />
                        </div>
                    
                  </div>
                    </div>
                  </div>
                </div>
                <div className="tab-pane fade" id="profile-tab-pane" role="tabpanel" aria-labelledby="profile-tab" tabindex="0">
                  <div className="container">
                    <div className="row">
                      <div className="col-12">
                        <div className="grey-bg">
                          <h4>Uses</h4>
                          <ul>
                            <li>To treat vitamin D and Calcium deficiency.</li>
                            <li>To treat vitamin D and Calcium deficiency.</li>
                            <li>To treat vitamin D and Calcium deficiency.</li>
                            <li>To treat vitamin D and Calcium deficiency.</li>
                            <li>To treat vitamin D and Calcium deficiency.</li>

                          </ul>
                          <h4>Uses</h4>
                          <ul>
                            <li>To treat vitamin D and Calcium deficiency.</li>
                            <li>To treat vitamin D and Calcium deficiency.</li>
                            <li>To treat vitamin D and Calcium deficiency.</li>
                            <li>To treat vitamin D and Calcium deficiency.</li>
                            <li>To treat vitamin D and Calcium deficiency.</li>

                          </ul>
                        </div>
                      
                      </div>
                    </div>
                  </div>
                </div>
                <div className="tab-pane fade" id="contact-tab-pane" role="tabpanel" aria-labelledby="contact-tab" tabindex="0">
                  <div className="container">
                    <div className="row">
                      <div className="col-12">
                        <div className="grey-bg">
                        <h4>FAQ</h4>
                        <h5>Q1: Which foods are a good source of vitamin D?</h5>
                        <p><b>Ans:</b> Very few food products are good sources of vitamin D, like cod liver oil, cheese and egg yolk.
                        </p>
                        <h5>Q1: Which foods are a good source of vitamin D?</h5>
                        <p><b>Ans:</b> Very few food products are good sources of vitamin D, like cod liver oil, cheese and egg yolk.
                        </p>
                        <h5>Q1: Which foods are a good source of vitamin D?</h5>
                        <p><b>Ans:</b> Very few food products are good sources of vitamin D, like cod liver oil, cheese and egg yolk.
                        </p>
                        <h5>Q1: Which foods are a good source of vitamin D?</h5>
                        <p><b>Ans:</b> Very few food products are good sources of vitamin D, like cod liver oil, cheese and egg yolk.
                        </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                </div>
              </div>
            </section>
 
            <section className="simlar-product section-padding">
              <div className="container">
                <div className="row">
                  <div className="col-12">
                    <h2>Similar Products</h2>
                    <div className="owl-carousel owl-theme center-arrow" id="similar-product">
                      <div className="item">
                        <div className="product-card">
                          <div className="product-top">
                            <span className="badge badge-hot">Hot sale</span>
                            <span className="badge badge-offer">40% offer</span>
                            <img src="./assets/images/medicine-4.png" alt="Product" className="product-img"/>
                          </div>
                          <div className="product-details">
                            <p className="category">Supplements</p>
                            <h4 className="title">Arsho Care Choornam</h4>
                            <div className="price-tag">
                              <del>2350.00</del>
                              <span>450.00</span>
                            </div>

                            <div className="rating">
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-regular fa-star"></i></a>
                            </div>

                            <a href="#" className="btn btn-main btn-css w-100 d-block text-center">
                              <i className="fa-solid fa-cart-shopping"></i>
                              Order Now
                            </a>

                          </div>

                        </div>
                      </div>
                      <div className="item">
                        <div className="product-card">
                          <div className="product-top">
                            <span className="badge badge-hot">Hot sale</span>
                            <span className="badge badge-offer">40% offer</span>
                            <img src="./assets/images/medicine-4.png" alt="Product" className="product-img"/>
                          </div>
                          <div className="product-details">
                            <p className="category">Supplements</p>
                            <h4 className="title">Arsho Care Choornam</h4>
                            <div className="price-tag">
                              <del>2350.00</del>
                              <span>450.00</span>
                            </div>

                            <div className="rating">
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-regular fa-star"></i></a>
                            </div>

                            <a href="#" className="btn btn-main btn-css w-100 d-block text-center">
                              <i className="fa-solid fa-cart-shopping"></i>
                              Order Now
                            </a>

                          </div>

                        </div>
                      </div>
                      <div className="item">
                        <div className="product-card">
                          <div className="product-top">
                            <span className="badge badge-hot">Hot sale</span>
                            <span className="badge badge-offer">40% offer</span>
                            <img src="./assets/images/medicine-4.png" alt="Product" className="product-img"/>
                          </div>
                          <div className="product-details">
                            <p className="category">Supplements</p>
                            <h4 className="title">Arsho Care Choornam</h4>
                            <div className="price-tag">
                              <del>2350.00</del>
                              <span>450.00</span>
                            </div>

                            <div className="rating">
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-regular fa-star"></i></a>
                            </div>

                            <a href="#" className="btn btn-main btn-css w-100 d-block text-center">
                              <i className="fa-solid fa-cart-shopping"></i>
                              Order Now
                            </a>

                          </div>

                        </div>
                      </div>
                      <div className="item">
                        <div className="product-card">
                          <div className="product-top">
                            <span className="badge badge-hot">Hot sale</span>
                            <span className="badge badge-offer">40% offer</span>
                            <img src="./assets/images/medicine-4.png" alt="Product" className="product-img"/>
                          </div>
                          <div className="product-details">
                            <p className="category">Supplements</p>
                            <h4 className="title">Arsho Care Choornam</h4>
                            <div className="price-tag">
                              <del>2350.00</del>
                              <span>450.00</span>
                            </div>

                            <div className="rating">
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-regular fa-star"></i></a>
                            </div>

                            <a href="#" className="btn btn-main btn-css w-100 d-block text-center">
                              <i className="fa-solid fa-cart-shopping"></i>
                              Order Now
                            </a>

                          </div>

                        </div>
                      </div>
                      <div className="item">
                        <div className="product-card">
                          <div className="product-top">
                            <span className="badge badge-hot">Hot sale</span>
                            <span className="badge badge-offer">40% offer</span>
                            <img src="./assets/images/medicine-4.png" alt="Product" className="product-img"/>
                          </div>
                          <div className="product-details">
                            <p className="category">Supplements</p>
                            <h4 className="title">Arsho Care Choornam</h4>
                            <div className="price-tag">
                              <del>2350.00</del>
                              <span>450.00</span>
                            </div>

                            <div className="rating">
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-regular fa-star"></i></a>
                            </div>

                            <a href="#" className="btn btn-main btn-css w-100 d-block text-center">
                              <i className="fa-solid fa-cart-shopping"></i>
                              Order Now
                            </a>

                          </div>

                        </div>
                      </div>
                      <div className="item">
                        <div className="product-card">
                          <div className="product-top">
                            <span className="badge badge-hot">Hot sale</span>
                            <span className="badge badge-offer">40% offer</span>
                            <img src="./assets/images/medicine-4.png" alt="Product" className="product-img"/>
                          </div>
                          <div className="product-details">
                            <p className="category">Supplements</p>
                            <h4 className="title">Arsho Care Choornam</h4>
                            <div className="price-tag">
                              <del>2350.00</del>
                              <span>450.00</span>
                            </div>

                            <div className="rating">
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-regular fa-star"></i></a>
                            </div>

                            <a href="#" className="btn btn-main btn-css w-100 d-block text-center">
                              <i className="fa-solid fa-cart-shopping"></i>
                              Order Now
                            </a>

                          </div>

                        </div>
                      </div>
                      <div className="item">
                        <div className="product-card">
                          <div className="product-top">
                            <span className="badge badge-hot">Hot sale</span>
                            <span className="badge badge-offer">40% offer</span>
                            <img src="./assets/images/medicine-4.png" alt="Product" className="product-img"/>
                          </div>
                          <div className="product-details">
                            <p className="category">Supplements</p>
                            <h4 className="title">Arsho Care Choornam</h4>
                            <div className="price-tag">
                              <del>2350.00</del>
                              <span>450.00</span>
                            </div>

                            <div className="rating">
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-solid fa-star"></i></a>
                              <a href="#"><i className="fa-regular fa-star"></i></a>
                            </div>

                            <a href="#" className="btn btn-main btn-css w-100 d-block text-center">
                              <i className="fa-solid fa-cart-shopping"></i>
                              Order Now
                            </a>

                          </div>

                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </section>
            <section className="content">
              <div className="container">
                <div className="row">
                  <div className="col-lg-12 mb-4">
                    <div className="grey-bg">
                      <div className="row">
                        <div className="col-md-3 col-lg-3 my-auto">
                          <div
                            className="d-flex flex-column align-items-center justify-content-lg-start justify-content-center gap-2 mb-lg-0 mb-3">
                            <div className="d-flex">
                              <div className="review">3.8</div>
                              <div className="total-rating">/5</div>
                            </div>

                            <div className="rating mb-0">
                              <i className="fa-solid fa-star"></i>
                              <i className="fa-solid fa-star"></i>
                              <i className="fa-solid fa-star"></i>
                              <i className="fa-solid fa-star"></i>
                              <i className="fa-regular fa-star"></i>
                            </div>
                            <span>Excellent</span>
                            <p className="mb-0 text-center">Based On 17 reviews.</p>
                            <a href="#" className="text-primary fw-bold view-all-review" data-bs-toggle="modal"
                              data-bs-target="#staticBackdrop">View All Reviews</a>
                          </div>
                        </div>
                        <div className="col-md-9  col-lg-9">
                          <div className="owl-carousel owl-theme center-arrow" id="review">
                            <div className="item">
                              <div className="review-box bg-white">
                                <div className="user-icon">
                                  <img src="./assets/images/avatar.png" alt=""/>
                                </div>
                                <div className="rating mb-lg-4 mb-3">
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-regular fa-star"></i>
                                </div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ligula enim, volutpat eu nisi
                                  auctor, convallis tincidunt erat. Suspendisse accumsan ac nisi vitae lacinia. </p>
                              </div>
                            </div>
                            <div className="item">
                              <div className="review-box bg-white">
                                <div className="user-icon">
                                  <img src="./assets/images/avatar.png" alt=""/>
                                </div>
                                <div className="rating mb-lg-4 mb-3">
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-regular fa-star"></i>
                                </div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ligula enim, volutpat eu nisi
                                  auctor, convallis tincidunt erat. Suspendisse accumsan ac nisi vitae lacinia. </p>
                              </div>
                            </div>
                            <div className="item">
                              <div className="review-box bg-white">
                                <div className="user-icon">
                                  <img src="./assets/images/avatar.png" alt=""/>
                                </div>
                                <div className="rating mb-lg-4 mb-3">
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-regular fa-star"></i>
                                </div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ligula enim, volutpat eu nisi
                                  auctor, convallis tincidunt erat. Suspendisse accumsan ac nisi vitae lacinia. </p>
                              </div>
                            </div>
                            <div className="item">
                              <div className="review-box bg-white">
                                <div className="user-icon">
                                  <img src="./assets/images/avatar.png" alt=""/>
                                </div>
                                <div className="rating mb-lg-4 mb-3">
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-regular fa-star"></i>
                                </div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ligula enim, volutpat eu nisi
                                  auctor, convallis tincidunt erat. Suspendisse accumsan ac nisi vitae lacinia. </p>
                              </div>
                            </div>
                            <div className="item">
                              <div className="review-box bg-white">
                                <div className="user-icon">
                                  <img src="./assets/images/avatar.png" alt=""/>
                                </div>
                                <div className="rating mb-lg-4 mb-3">
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-regular fa-star"></i>
                                </div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ligula enim, volutpat eu nisi
                                  auctor, convallis tincidunt erat. Suspendisse accumsan ac nisi vitae lacinia. </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1"
                        aria-labelledby="staticBackdropLabel" aria-hidden="true">
                        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                          <div className="modal-content">
                            <div className="modal-header bg-main-primary">
                              <h2 className="modal-title fs-5 text-white fw-medium" id="staticBackdropLabel">
                                Reviews</h2>
                              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div className="modal-body">
                              <div className="review-box bg-white mb-3">
                                <div className="user-icon">
                                  <img src="./assets/images/avatar.png" alt=""/>
                                </div>
                                <div className="rating mb-lg-4 mb-3">
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-regular fa-star"></i>
                                </div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ligula enim, volutpat eu nisi
                                  auctor, convallis tincidunt erat. Suspendisse accumsan ac nisi vitae lacinia. </p>
                              </div>
                              <div className="review-box bg-white mb-3">
                                <div className="user-icon">
                                  <img src="./assets/images/avatar.png" alt=""/>
                                </div>
                                <div className="rating mb-lg-4 mb-3">
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-regular fa-star"></i>
                                </div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ligula enim, volutpat eu nisi
                                  auctor, convallis tincidunt erat. Suspendisse accumsan ac nisi vitae lacinia. </p>
                              </div>
                              <div className="review-box bg-white mb-3">
                                <div className="user-icon">
                                  <img src="./assets/images/avatar.png" alt=""/>
                                </div>
                                <div className="rating mb-lg-4 mb-3">
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-regular fa-star"></i>
                                </div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ligula enim, volutpat eu nisi
                                  auctor, convallis tincidunt erat. Suspendisse accumsan ac nisi vitae lacinia. </p>
                              </div>
                              <div className="review-box bg-white mb-3">
                                <div className="user-icon">
                                  <img src="./assets/images/avatar.png" alt=""/>
                                </div>
                                <div className="rating mb-lg-4 mb-3">
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-regular fa-star"></i>
                                </div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ligula enim, volutpat eu nisi
                                  auctor, convallis tincidunt erat. Suspendisse accumsan ac nisi vitae lacinia. </p>
                              </div>
                              <div className="review-box bg-white mb-3">
                                <div className="user-icon">
                                  <img src="./assets/images/avatar.png" alt=""/>
                                </div>
                                <div className="rating mb-lg-4 mb-3">
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-regular fa-star"></i>
                                </div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ligula enim, volutpat eu nisi
                                  auctor, convallis tincidunt erat. Suspendisse accumsan ac nisi vitae lacinia. </p>
                              </div>
                            </div>
                            <div className="modal-footer justify-content-center">
                              <nav aria-label="Page navigation example">
                                <ul className="pagination mb-0">
                                  <li className="page-item pb-0">
                                    <a className="page-link" href="#" aria-label="Previous">
                                      <span aria-hidden="true">&laquo;</span>
                                    </a>
                                  </li>
                                  <li className="page-item pb-0"><a className="page-link active" href="#">1</a></li>
                                  <li className="page-item pb-0"><a className="page-link" href="#">2</a></li>
                                  <li className="page-item pb-0"><a className="page-link" href="#">3</a></li>
                                  <li className="page-item pb-0">
                                    <a className="page-link" href="#" aria-label="Next">
                                      <span aria-hidden="true">&raquo;</span>
                                    </a>
                                  </li>
                                </ul>
                              </nav>
                            </div>
                          </div>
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

export default ProductDetail;
