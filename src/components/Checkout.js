import React, { useEffect, useState  } from "react";
import { Link ,useNavigate } from "react-router-dom"; 
import Header from "./Front/Header";
import Footer from "./Front/Footer";
import PhonePePay from "./PhonePePay";

import API_BASE_URL from "../Config";
import { v4 as uuidv4 } from "uuid";
   
import { toast } from "react-toastify";

 

const Checkout = () => {    
   const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0); 
  const [cartAmount, setCartAmount] = useState(0); 
  const [addresses, setAddresses] = useState([]);
  const [showAddressForm, setShowAddressForm] = useState(false);

  const [addressForm, setAddressForm] = useState({
  house: "",
  address: "",
  landmark: "",
  city: "",
  pincode: "",
  state: "",
  recipient: "",
  phone: "",
  orderFor: "self" 
});

const handleChange = (e) => {
  const { name, value } = e.target;
  setAddressForm(prev => ({
    ...prev,
    [name]: value
  }));
};



  let deviceId = localStorage.getItem("device_id");
  if (!deviceId) {
    deviceId = uuidv4();
    localStorage.setItem("device_id", deviceId);
  }

//   const updateCartQty = (id, qty) => {
//   setCartItems(prevItems =>
//     prevItems.map(item =>
//       item.id === id ? { ...item, qty: Number(qty) } : item
//     )
//   );
// };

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
      // setCartItems(items);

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

 const getAddress = () => {
  const userid = localStorage.getItem("user_id");

  fetch(`${API_BASE_URL}api/getAddress?userid=${userid}`)
    .then(res => res.json())
    .then(json => {
      if (json?.data) {
        setAddresses(Object.values(json.data));
      }
    })
    .catch(err => console.error(err));
};


const saveAddress = (e) => {
  e.preventDefault();

  const userid = localStorage.getItem("user_id");

  fetch(`${API_BASE_URL}api/saveAddress`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userid,
      ...addressForm
    }),
  })
    .then(res => res.json())
    .then(json => {
      if (json.status) {
         toast.success("Address saved successfully");
         if (json?.data) {
          setAddresses(Object.values(json.data));
        }
      }
    })
    .catch(err => console.error(err));
};

const [selectedAddressId, setSelectedAddressId] = useState(null);
const [newPrescription, setNewPrescription] = useState(null);
const [pastPrescription, setPastPrescription] = useState(null);


const placeOrder = async () => {

  const userid = localStorage.getItem("user_id");
  if (!selectedAddressId) {
     toast.error("Please select address"); 
    return;
  }

  const formData = new FormData();
  formData.append("userid", userid);
  formData.append("deviceId", deviceId);
   formData.append("address_id", selectedAddressId);

  if (newPrescription) {
    formData.append("new_prescription", newPrescription);
  }

  if (pastPrescription) {
    formData.append("past_prescription", pastPrescription);
  }

  try {
    const response = await fetch(`${API_BASE_URL}api/placeOrder`, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
       toast.error("Order failed"); 
      // alert(data.message || "Order failed");
      return;
    }
     toast.success("Order placed successfully"); 
     setTimeout(() => {
     navigate("/order-success");
    }, 3000);

      
    // alert("Order placed successfully");
  } catch (error) {
    console.error("Upload failed", error);
     toast.error("Server error"); 
    // alert("Server error");
  }
};




  useEffect(() => {
 getCart();
 getAddress();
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
  <section className="cart-item-block cart-item-block-1 cart-product-wiith-item">
    <div className="container">
      <div className="row">
        <div className="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-8 col-xxl-8 mb-xl-0 mb-3">
          <div className="card-border mb-3">
            <div className="d-flex align-items-center justify-content-between w-100 flex-column flex-sm-row gap-3 gam-sm-0">
              <div className="d-flex align-items-center gap-3 justify-content-start">
                <div className="cart-title mb-0">{cartCount} Item in your Cart</div>
              </div>
            </div>
          </div>
          <div className="card-border w-100 mb-0 card-header_1 mb-4">
            <div className="cart-title dark-text">Upload Prescription</div>
            <span className="small-text">How would you like to proceed?</span> 
            <div className="card-border card-border-1 w-100">
              <div
                className="form-check d-flex align-items-start justify-content-start mb-md-0 mb-3 flex-column w-100 ps-0">
                <div className="d-flex align-items-start justify-content-between w-100">
                  <span className="small-text mb-0">I don't have a prescription</span>
                  <div className="form-check radio-btn p-0">
                    <input className="form-check-input rounded-circle radio" type="radio" name="prescription"
                      id="prescription"/>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <div className="form-check check-box-1">
                    <input className="form-check-input" type="checkbox" value="" id="prescriptionCheck" checked=""/>
                  </div>
                  <p className="text-dark">Get a Free consultation by a licensed Doctor</p>
                </div>
              </div>

            </div>
            <div className="card-border card-border-1 w-100 flex-column align-items-start">
              <div className="form-check d-flex align-items-start justify-content-start mb-3 flex-column w-100 ps-0">
                <div className="d-flex align-items-start justify-content-between w-100">
                  <div className="d-flex flex-column gap-3">
                    <span className="small-text mb-0">I have a prescription</span>
                    <span className="small-text mb-0">What is a valid prescription?</span>
                  </div>
                  <div className="form-check radio-btn p-0">
                    <input className="form-check-input rounded-circle radio" type="radio" name="prescription"
                      id="prescription"/>
                  </div>
                </div>


              </div>
              <input type="file" id="uploadInput" accept="image/*,.pdf" multiple style={{display: 'none'}}  />

              <div className="upload-btn d-flex align-items-center gap-3 flex-wrap">
                <div className="upload-box mt-3">
                  <h5>New prescription</h5>
                  <input
                    type="file"
                    className="form-control"
                    onChange={(e) => setNewPrescription(e.target.files[0])}
                  />
                </div>

                <div className="upload-box mt-3">
                  <h5>Past prescription</h5>
                  <input
                    type="file"
                    className="form-control"
                    onChange={(e) => setPastPrescription(e.target.files[0])}
                  />
                </div>

                {/* <button className="btn outline-btn d-flex align-items-center gap-2" type="button" onclick="openUpload()">
                  <img src="./assets/images/upload.svg" alt=""/>
                  New prescription
                </button>

                <button className="btn outline-btn d-flex align-items-center gap-2" type="button" onclick="openUpload()">
                  <img src="./assets/images/prescription.svg" alt=""/>
                  Past Prescription
                </button> */}
              </div>

              <div id="previewGrid" className="preview-grid"></div>



 
            </div> 
          </div>
          {/* <div className="card-border w-100 mb-0 card-header_1 mb-4">
            <div className="cart-title dark-text d-flex align-items-center gap-2">Fast Delivery <img
                src="./assets/images/delivery.svg" alt=""/></div> 
            <div className="card-border card-border-1 w-100">
              <div className="form-check">
                <div className="form-check radio-btn p-0">
                  <input className="form-check-input rounded-circle radio" type="radio" name="radioDefault"
                    id="radioDefault1"/> <span className="small-text mb-0 mt-1 ms-2">Tomorrow, 5:00 PM - 09 :00 PM </span>
                </div>
              </div>

            </div>
            <div className="card-border card-border-1 w-100">
              <div className="form-check">
                <div className="form-check radio-btn p-0">
                  <input className="form-check-input rounded-circle radio" type="radio" name="radioDefault"
                    id="radioDefault1"/> <span className="small-text mb-0 mt-1 ms-2">Wed, 5:00 PM - 09 :00 PM - (14-12-2025)
                  </span>
                </div>
              </div>

            </div>
          </div>
          */}
 
         
          <div className="card-border card-border-1 w-100">
            <div className="d-flex align-items-center justify-content-between gap-2 mb-4 w-100">
              <div className="cart-title text-grey mb-0">Cart total :<b>₹{cartAmount}</b> </div>
              <span>Payment Pending</span>
            </div>
            <div className="card-border card-border-1 w-100 flex-column align-items-start justify-content-start gap-3">
              <p>Shipment Item : {cartCount}</p>
            </div>
            {/* <PhonePePay/> */}
            <button className="btn btn-main btn-css-1 py-3 w-100" onClick={placeOrder}>Place Order To Pay ₹{cartAmount}</button>
          </div> 
          {/* <button type="button" className="btn btn-main btn-css-1 py-3 w-100" data-bs-toggle="modal"
            data-bs-target="#exampleModal">
            order confirm pop up
          </button> */}
 
          <div className="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel"
            aria-hidden="true">
            <div className="modal-dialog modal-lg modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-body">
                  <div className="modal-body py-lg-5 p-3">
                    <div className="order-confirm">
                      <img src="./assets/images/order-confirm.png" alt=""/>
                      <h3 className="success">Your order is Confirmed </h3>
                      <p className="text-center">We will sending you an email confirmation to johnjoe@gmail.com shortly</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-4 col-xxl-4 mb-xl-0 mb-3">
          <div className="card-border px-0">
            <div className="d-flex align-items-center justify-content-between px-3">
              <div className="cart-title mb-0">Cart total :<b>₹{cartAmount}</b> </div>
            </div>
            <hr className="w-100"/>
            <div className="w-100 border-1"> 
              <button className="btn btn-main btn-css-1 w-100 py-3" onClick={placeOrder}>Proceed to Pay</button>
            </div>
          </div>
          <div className="card-border px-0">
            <div className="d-flex align-items-center justify-content-between px-3">
              <div className="cart-title mb-0">Address Details </div>
            </div>
            <hr className="w-100"/>
            <div className="px-3 w-100">
              <div className="card-border">
                {addresses?.map((address) => (
                    <div
                      key={address.id}
                      className="form-check d-flex align-items-start justify-content-start mb-md-0 mb-3 flex-column w-100 ps-0"
                    >
                      <div className="d-flex align-items-start justify-content-between w-100 mb-3">
                        <span className="small-text mb-0 mt-1">
                          Delivering to {address.recipient}
                        </span>

                        <div className="form-check radio-btn p-0">
                          <input
                            className="form-check-input rounded-circle radio"
                            type="radio"
                            name="deliveryAddress"
                            value={address.id}
                            checked={selectedAddressId === address.id}
                            onChange={() => setSelectedAddressId(address.id)}
                          />
                        </div>
                      </div>

                      <span className="address-1">
                        {address.addressinfo}, {address.city}, {address.state} - {address.pincode}
                      </span>
                    </div>
                  ))}

              </div>
              <div className="w-100">
                <button
                  className="w-100 btn outline-btn d-flex align-items-center gap-2 justify-content-center" onClick={() => setShowAddressForm(true)} >
                  <img src="./assets/images/add.svg" alt="" />
                  Add New Address
                </button>
              </div>

            </div>
          </div>
          {showAddressForm && (
          <div className="card-border px-0">
            <div className="d-flex align-items-center justify-content-between px-3">
              <div className="cart-title mb-0">Enter Address Details</div>
            </div>
            <hr className="w-100"/>
            <div className="px-4">
               
              <ul className="nav nav-tabs tab-section gap-3" id="myTab" role="tablist">
                <li className="nav-item b-3" role="presentation">
                  <button className="nav-link active" id="home-tab" data-bs-toggle="tab" data-bs-target="#home-tab-pane"
                    type="button" role="tab" aria-controls="home-tab-pane" aria-selected="true">Address Details</button>
                </li>
                <li className="nav-item b-3" role="presentation">
                  <button className="nav-link" id="profile-tab" data-bs-toggle="tab" data-bs-target="#profile-tab-pane"
                    type="button" role="tab" aria-controls="profile-tab-pane" aria-selected="false">Recipient
                    Details</button>
                </li>
              </ul>
              <div className="tab-content" id="myTabContent">
                <div className="tab-pane fade show active" id="home-tab-pane" role="tabpanel" aria-labelledby="home-tab"
                  tabindex="0"> 
                    <div className="row">
                      <div className="col-12">
                        <div className="mb-4 form-icon">
                          <label for="exampleInputEmail1" className="form-label">House/ Floor/ Flat
                            Number<span>*</span></label>
                            <input
                              type="text"
                              className="form-control"
                              name="house"
                              value={addressForm.house}
                              onChange={handleChange}
                              placeholder="Please Enter here"
                            /> 
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="mb-3 form-icon position-relative address-wrapper">

                          <div className="d-flex align-items-center justify-content-between mb-2">
                            <label className="form-label mb-0">Address <span>*</span></label>
                            <Link href="#" className="text-primary">
                              Update Location
                              <img src="./assets/images/location.svg" alt="" className="location-unset icon-width"/>
                            </Link>
                          </div>

                          <input
                            type="text"
                            className="form-control ps-5"
                            name="address"
                            value={addressForm.address}
                            onChange={handleChange}
                            placeholder="Please Enter here"
                          />

                          <img src="./assets/images/search.svg" alt="" className="mt-1"/>
 
                          <div id="addressList" className="address-list">
                            <div className="address-item active">Iyyapanthangal, Porur, Chennai</div>
                            <div className="address-item">Ramachandra, Porur, Chennai</div>
                            <div className="address-item">Ramapuram, Porur, Chennai</div>
                            <div className="address-item">Guindy, Porur, Chennai</div>
                            <div className="address-item">Manapakkam, Porur, Chennai</div>
                            <div className="address-item">Porur, Chennai</div>
                            <div className="address-item">Porur, Chennai</div>
                          </div>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="mb-4 form-icon">
                          <label for="exampleInputEmail1" className="form-label text-grey">Land Mark (This will help rider
                            to
                            reach you faster)</label>
                          <input
                            type="text"
                            className="form-control"
                            name="landmark"
                            value={addressForm.landmark}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="col-12 col-sm-12 col-md-12 col-lg-6 col-xl-6 col-xxl-6">
                        <div className="mb-4 form-icon">
                          <label for="exampleInputEmail1" className="form-label text-grey">City</label>
                          <input name="city" value={addressForm.city} className="form-control grey-bg-1" onChange={handleChange} /> 
                        </div>
                      </div>
                      <div className="col-12 col-sm-12 col-md-12 col-lg-6 col-xl-6 col-xxl-6">
                        <div className="mb-4 form-icon">
                          <label for="exampleInputEmail1" className="form-label text-grey">Pin Code</label>
                          <input name="pincode" value={addressForm.pincode}   className="form-control grey-bg-1"  onChange={handleChange} />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="mb-4 form-icon">
                          <label for="exampleInputEmail1" className="form-label text-grey">State</label>
                          <input name="state" value={addressForm.state} className="form-control grey-bg-1" onChange={handleChange} />
                        </div>
                      </div>
                    </div> 
                </div>
                <div className="tab-pane fade" id="profile-tab-pane" role="tabpanel" aria-labelledby="profile-tab"
                  tabindex="0"> 
                    <div className="row">
                      <div className="col-12">
                        <div className="d-flex align-items-start justify-content-between flex-column w-100">
                          <span className="small-text mb-0">Who are you ordering for?*</span>
                          <div className="d-flex align-items-start justify-content-start gap-5 w-100 ps-3 mb-3">
                             <div className="form-check radio-btn p-0">
                              <input
                                className="form-check-input rounded-circle radio"
                                type="radio"
                                name="orderFor"
                                id="orderSelf"
                                value="self"
                                checked={addressForm.orderFor === "self"}
                                onChange={handleChange}
                              />
                              <label className="form-check-label mt-2 ps-2" htmlFor="orderSelf">
                                My Self
                              </label>
                            </div>

                            <div className="form-check radio-btn p-0">
                              <input
                                className="form-check-input rounded-circle radio"
                                type="radio"
                                name="orderFor"
                                id="orderOther"
                                value="other"
                                checked={addressForm.orderFor === "other"}
                                onChange={handleChange}
                              />
                              <label className="form-check-label mt-2 ps-2" htmlFor="orderOther">
                                Someone Else
                              </label>
                            </div>

                          </div>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="mb-4 form-icon position-relative">
                          <label for="exampleInputEmail1" className="form-label">Recipient <span>*</span></label>
                          <input
                              type="text"
                              className="form-control ps-5"
                              name="recipient"
                              value={addressForm.recipient}
                              onChange={handleChange}
                            />
                          <img src="./assets/images/user-2.svg"  className="icon-width" alt=""/>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="mb-4 form-icon position-relative">
                          <label for="exampleInputEmail1" className="form-label">Phone Number <span>*</span></label>
                          <input
                              type="text"
                              className="form-control ps-5"
                              name="phone"
                              value={addressForm.phone}
                              onChange={handleChange}
                            />
                          <img src="./assets/images/call.svg" alt=""  className="icon-width"/>
                        </div>
                      </div>
                      <p className="text-grey mb-3">Billing will be done using the name on the prescription</p>
                    </div>
                    <button
                        className="btn btn-main btn-css-1 py-3 w-100"
                        onClick={saveAddress}
                      >
                        Save Address
                      </button>
                </div>
              </div>
            </div>
          </div>
          )}
          <div className="card-border px-0">
            <div className="d-flex align-items-center justify-content-between px-3">
              <div className="cart-title mb-0">Bill Summary </div>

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


        </div>
      </div>
    </div>
  </section>
  
  {/* <section className="popular-product section-padding related-product">
    <div className="container">
      <div className="row">
        <div className="col-12 mx-auto">
          <h2>Related Product</h2>
          <div className="grid-5">
            <div className="product-card">
              <div className="product-top">
                <span className="badge badge-hot">Hot sale</span>
                <span className="badge badge-offer">40% offer</span>
                <img src="./assets/images/medicine-4.png" alt="Product" className="product-img"/>
              </div>
              <div className="product-details">
                <h5 className="category">Supplements</h5>
                <h4 className="title mb-2">Arsho Care Capsule (triple Strength)</h4>
                <span className="detail">60 Capsule(s) in Bottle</span>

                <div className="price-tag">
                  <del>2350.00</del>
                  <span>450.00</span>
                </div>
                <div className="rating d-block mb-3">
                  <a href="#"><i className="fa-solid fa-star"></i></a>
                  <a href="#"><i className="fa-solid fa-star"></i></a>
                  <a href="#"><i className="fa-solid fa-star"></i></a>
                  <a href="#"><i className="fa-regular fa-star"></i></a>
                </div>
                <a href="#" className="btn btn-main btn-css d-inline text-center">
                  <i className="fa-solid fa-cart-shopping"></i>
                  Add
                </a>
              </div>
            </div>
            <div className="product-card">
              <div className="product-top">
                <span className="badge badge-hot">Hot sale</span>
                <span className="badge badge-offer">40% offer</span>
                <img src="./assets/images/medicine-4.png" alt="Product" className="product-img"/>
              </div>
              <div className="product-details">
                <h5 className="category">Supplements</h5>
                <h4 className="title mb-2">Arsho Care Capsule (triple Strength)</h4>
                <span className="detail">60 Capsule(s) in Bottle</span>

                <div className="price-tag">
                  <del>2350.00</del>
                  <span>450.00</span>
                </div>
                <div className="rating d-block mb-3">
                  <a href="#"><i className="fa-solid fa-star"></i></a>
                  <a href="#"><i className="fa-solid fa-star"></i></a>
                  <a href="#"><i className="fa-solid fa-star"></i></a>
                  <a href="#"><i className="fa-regular fa-star"></i></a>
                </div>
                <a href="#" className="btn btn-main btn-css d-inline text-center">
                  <i className="fa-solid fa-cart-shopping"></i>
                  Add 
                </a>
              </div>
            </div>
            <div className="product-card">
              <div className="product-top">
                <span className="badge badge-hot">Hot sale</span>
                <span className="badge badge-offer">40% offer</span>
                <img src="./assets/images/medicine-4.png" alt="Product" className="product-img"/>
              </div>
              <div className="product-details">
                <h5 className="category">Supplements</h5>
                <h4 className="title mb-2">Arsho Care Capsule (triple Strength)</h4>
                <span className="detail">60 Capsule(s) in Bottle</span>

                <div className="price-tag">
                  <del>2350.00</del>
                  <span>450.00</span>
                </div>
                <div className="rating d-block mb-3">
                  <a href="#"><i className="fa-solid fa-star"></i></a>
                  <a href="#"><i className="fa-solid fa-star"></i></a>
                  <a href="#"><i className="fa-solid fa-star"></i></a>
                  <a href="#"><i className="fa-regular fa-star"></i></a>
                </div>
                <a href="#" className="btn btn-main btn-css d-inline text-center">
                  <i className="fa-solid fa-cart-shopping"></i>
                  Add 
                </a>
              </div>
            </div>
            <div className="product-card">
              <div className="product-top">
                <span className="badge badge-hot">Hot sale</span>
                <span className="badge badge-offer">40% offer</span>
                <img src="./assets/images/medicine-4.png" alt="Product" className="product-img"/>
              </div>
              <div className="product-details">
                <h5 className="category">Supplements</h5>
                <h4 className="title mb-2">Arsho Care Capsule (triple Strength)</h4>
                <span className="detail">60 Capsule(s) in Bottle</span>

                <div className="price-tag">
                  <del>2350.00</del>
                  <span>450.00</span>
                </div>
                <div className="rating d-block mb-3">
                  <a href="#"><i className="fa-solid fa-star"></i></a>
                  <a href="#"><i className="fa-solid fa-star"></i></a>
                  <a href="#"><i className="fa-solid fa-star"></i></a>
                  <a href="#"><i className="fa-regular fa-star"></i></a>
                </div>
                <a href="#" className="btn btn-main btn-css d-inline text-center">
                  <i className="fa-solid fa-cart-shopping"></i>
                  Add 
                </a>
              </div>
            </div>
            <div className="product-card">
              <div className="product-top">
                <span className="badge badge-hot">Hot sale</span>
                <span className="badge badge-offer">40% offer</span>
                <img src="./assets/images/medicine-4.png" alt="Product" className="product-img"/>
              </div>
              <div className="product-details">
                <h5 className="category">Supplements</h5>
                <h4 className="title mb-2">Arsho Care Capsule (triple Strength)</h4>
                <span className="detail">60 Capsule(s) in Bottle</span>

                <div className="price-tag">
                  <del>2350.00</del>
                  <span>450.00</span>
                </div>
                <div className="rating d-block mb-3">
                  <a href="#"><i className="fa-solid fa-star"></i></a>
                  <a href="#"><i className="fa-solid fa-star"></i></a>
                  <a href="#"><i className="fa-solid fa-star"></i></a>
                  <a href="#"><i className="fa-regular fa-star"></i></a>
                </div>
                <a href="#" className="btn btn-main btn-css d-inline text-center">
                  <i className="fa-solid fa-cart-shopping"></i>
                  Add 
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  </section> */}
 
       <Footer/>
    </>
  );
};

export default Checkout;
