import React, { useEffect, useState  } from "react";
import { Link,useNavigate  } from "react-router-dom"; 
import Header from "./Front/Header";
import Footer from "./Front/Footer";
import API_BASE_URL from "../Config";
import { v4 as uuidv4 } from "uuid";
   
import { toast } from "react-toastify";

 

const Cart = () => {  
   const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0); 
  const [cartAmount, setCartAmount] = useState(0); 

  let deviceId = localStorage.getItem("device_id");
  if (!deviceId) {
    deviceId = uuidv4();
    localStorage.setItem("device_id", deviceId);
  }

  
const handleCheckout = () => {
  const userId = localStorage.getItem("user_id");

  if (userId) {
    navigate("/checkout"); 
  } else {
    navigate("/login-register"); 
  }
};

 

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
      setCartCount(json.count);

      const items = Object.values(json.cart);     // convert object → array
      setCartItems(items);

      let totalAmount = items.reduce((sum, item) => {
        let itemprice = item.price ;
        if(item.dprice){
          itemprice =    item.price - (item.price * item.dprice / 100)
        }
        return sum + (itemprice * item.qty);  // if price already multiplied ignore qty
      }, 0);

      setCartAmount(totalAmount);

    })
    .catch((err) => console.error(err));
};

const removeFromCart = (id) => {
  fetch(`${API_BASE_URL}api/removeFromCart`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      device_id: localStorage.getItem("device_id"), // Unique device id
      id: id,
    }),
  })
    .then((res) => res.json())
    .then((json) => {
      if (json.status) {
        // setCartItems(json.cart);          // update cart state
        setCartCount(json.count);    // update cart count
        const el = document.querySelector(".cartcount");
      if (el) el.innerText = json.count;
        const items = Object.values(json.cart);     // convert object → array
      setCartItems(items);
      

      let totalAmount = items.reduce((sum, item) => {
        return sum + (item.price * item.qty);  // if price already multiplied ignore qty
      }, 0);

      setCartAmount(totalAmount);

        toast.success("Removed from cart");
      }
    })
    .catch((err) => console.error(err));
};


const updateQuantity = async (id, qty) => {
  try {
    
    const res = await fetch(`${API_BASE_URL}api/updateCartQty`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        device_id: localStorage.getItem("device_id"),
        id: id,
        qty: qty,
      }),
    });
    const json = await res.json();
    setCartCount(json.count);    // update cart count

        const items = Object.values(json.cart);     // convert object → array
      setCartItems(items);

      let totalAmount = items.reduce((sum, item) => {
        return sum + (item.price * item.qty);  // if price already multiplied ignore qty
      }, 0);

      setCartAmount(totalAmount);
       toast.success("Cart Quantity Updated");

  } catch (err) {
    console.error(err);
    toast.error("Something went wrong");
  }
};



  useEffect(() => {
 getCart();
}, []);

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
              <li className="breadcrumb-item active" aria-current="page">Cart</li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </section>
  <section className="cart-item-block cart-item-block-1 section-padding pt-0">
    <div className="container">
      <div className="row">
        <div className="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-8 col-xxl-8 mb-xl-0 mb-3">
          <div className="card-border mb-3">
            <div className="d-flex align-items-center justify-content-between w-100 flex-column flex-sm-row gap-3 gam-sm-0">
              <div className="d-flex align-items-center gap-3 justify-content-start">
                <div className="cart-title"><span className='cartcount'>{cartCount}</span> Item in your Cart</div>
                {/* <Link to="/saveitlater"   className="save-later"><i className="fa-regular fa-heart"></i> Saved for latter </Link> */}
              </div>
          
            </div>
          </div>
          <div className="card-border w-100 mb-0">
            <div className="card-border card-border-1 w-100">
              <div className="form-check d-flex align-items-center justify-content-start gap-2 mb-md-0 mb-3">
                <div>
                  <input className="form-check-input mt-2 me-2" type="checkbox" value="" id="checkDefault"  />
                  <div className="d-flex flex-column">
                  <p className="form-check-label d-block" for="checkDefault">
                    <b>Unlock max 25% OFF</b>
                  </p>
                  <p>Use Code “25NUFIT” on orders above ₹1000</p>
                  </div>
                </div>
              </div> 
            </div>
              {cartItems.length > 0 ? (
              cartItems.map((product) => (
                <div key={product.id} className="card-border card-border-1 w-100 delete-block">

                  <div className="listing-thumb">
                    <div className="listing-tumb-img">
                      <img
                        src={product.image ? `${product.image}` : `${API_BASE_URL}public/noimage.jpg`}
                        className="product-img"
                        alt={product.name}
                      />
                    </div>
                    <div className="detail-block">
                      <h5>{product.name}</h5>
                      <div className="price-tag">
                      {product.dprice && <del>{product.price}</del>}
                      {product.dprice && <span>₹ {product.price - (product.price * product.dprice / 100)}</span>}
                      {!product.dprice && <span>₹ {product.price}</span>}
                      </div> 
                      <p>{product.short_desc}</p>
                    </div>
                  </div>

                  <div className="location-block-2">
                    <button className="quantity-bock" onClick={() => removeFromCart(product.id)}>
                      <div className="icon-bg">
                        <i className="fa-solid fa-trash-can"></i>
                      </div>
                    </button>

                    <div className="location-block">
                      <select
                        className="form-select"
                        aria-label="Qty"
                        value={product.qty}
                        onChange={(e) => updateQuantity(product.id, e.target.value)}
                      >
                         {[...Array(10)].map((_, i) => (
                            <option key={i + 1} value={i + 1}>
                              Qty {i + 1}
                            </option>
                          ))}
                      </select>
                    </div>
                  </div>

                </div>
              ))
            ) : (
              <p>No products found for this category.</p>
            )}
 
          </div>
        </div>
        <div className="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-4 col-xxl-4 mb-xl-0 mb-3">
          <div className="card-border px-0">
            <div className="d-flex align-items-center justify-content-between px-3">
              <div className="cart-title">Cart total :<b>₹ {cartAmount}</b> </div>
            </div>
            <hr className="w-100"/>
            <div className="w-100 border-1">
              <button
                className="btn btn-main btn-css-1 w-100 py-3"
                onClick={handleCheckout}
              >
                Proceed to checkout
              </button>

            </div>
          </div>
          {/* <div className="card-border card-border-1 w-100 flex-row">
            <div className="form-check d-flex align-items-center justify-content-start gap-2 mb-md-0 mb-sm-3">
              <div>
                <input className="form-check-input" type="checkbox" value="" id="checkDefault"  />
                <p className="form-check-label d-block mt-1" for="checkDefault">
                  <b>25NUFIT</b>Applied
                </p>
              </div>
            </div>
            <Link to="/removecoupen"  className="">Remove</Link>
          </div> */}
          <div className="card-border px-0">
            <div className="d-flex align-items-center justify-content-between px-3">
              <div className="cart-title">Bill Summary </div>

            </div>
            <hr className="w-100"/>
            <ul className="price-list">
              <li>Total MRP</li>
              <li>{cartAmount}</li>
              <li>Delivery charges</li>
              <li>00.00</li>
              <li>Discount on MRP</li>
              <li>00.00</li>
              <li>Cart Value</li>
              <li>{cartAmount}</li>
              <li>Amount to be paid</li>
              <li>{cartAmount}</li>
              <li>Total MRP</li>
              <li>{cartAmount}</li>
            </ul>
          </div>
          {/* <button className="btn btn-main btn-css-1 py-3 w-100">Your total savings of ₹ 45 on tis order <br/>MRP Discount
            0.98%</button> */}
        </div>
      </div>
    </div>
  </section>
  
       <Footer/>
    </>
  );
};

export default Cart;
