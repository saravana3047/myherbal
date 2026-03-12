import React, { useEffect, useState  } from "react";
import { Link,useNavigate  } from "react-router-dom"; 
import Header from "./Front/Header";
import Footer from "./Front/Footer";
import Pagination from "./Pagination";
import API_BASE_URL from "../Config";
import { v4 as uuidv4 } from "uuid";
   
import { toast } from "react-toastify";

 const ORDER_STEPS = [
  "Confirmed Order",
  "Processing Order",
  "Quality Check",
  "Product Dispatched",
  "Product Delivered",
];


const Checkout = () => {    

  console.log('user',localStorage.getItem("user"));
  const user = JSON.parse(localStorage.getItem("user"));
  const [cartCount, setCartCount] = useState(0); 
  const [cartAmount, setCartAmount] = useState(0); 
  const [addresses, setAddresses] = useState([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [userId, setUserId] = useState(localStorage.getItem("user_id"));
   const [userData, setUserData] = useState(user);
  const [editAddress, setEditAddress] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  
  const [passwordData, setPasswordData] = useState({
          current_password: "",
          new_password: "",
          confirm_password: ""
        });

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleProfileImageChange = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  // Preview instantly
  setUserData(prev => ({
    ...prev,
    profileimage: URL.createObjectURL(file)
  }));

  uploadProfileImage(file);
};


const uploadProfileImage = (file) => {
  const userid = localStorage.getItem("user_id");

  const formData = new FormData();
  formData.append("userid", userid);
  formData.append("profileimage", file);

  fetch(`${API_BASE_URL}api/updateProfileImage`, {
    method: "POST",
    body: formData
  })
    .then(res => res.json())
    .then(json => {
      if (json.status) {
        toast.success("Profile image updated");

        // update localStorage
        const user = JSON.parse(localStorage.getItem("user"));
        user.profileimage = json.filename;
        localStorage.setItem("user", JSON.stringify(user));

        setUserData(prev => ({
          ...prev,
          profileimage: json.filename
        }));
      }
    })
    .catch(err => console.error(err));
};



  const navigate = useNavigate(); 

console.log('userData',userData);
  const handleLogout = () => {
  localStorage.removeItem("authToken");
  localStorage.removeItem("config_id");
  localStorage.removeItem("user_id");
  localStorage.removeItem("user");
  localStorage.removeItem("name");
  localStorage.removeItem("role");
   toast.success(" Logout Successfully");
    setUserId(null); 
    setTimeout(() => {
    navigate("/index", { replace: true });
  }, 100);
  // OR clear all if no other data is needed
  // localStorage.clear(); 
};


const handleChangeProfile = (e) => {
  const { name, value } = e.target;

  setUserData(prev => ({
    ...prev,
    [name]: value
  }));
};


const handleProfileUpdate = (e) => {
  e.preventDefault();

  const userid = localStorage.getItem("user_id");

  fetch(`${API_BASE_URL}api/updateProfile`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userid,
      ...userData
    }),
  })
    .then(res => res.json())
    .then(json => {
      if (json.status) {
        toast.success("Profile updated successfully");

        // Update localStorage
        localStorage.setItem("user", JSON.stringify(json.user || userData));
      }
    })
    .catch(err => console.error(err));
};


const handleEdit = (address) => {
  setEditAddress(address);

  setAddressForm({
    house: address.house || "",
    address: address.addressinfo || "",
    landmark: address.landmark || "",
    city: address.city || "",
    pincode: address.pincode || "",
    state: address.state || "",
    recipient: address.recipient || "",
    phone: address.address_mobile || "",
    orderFor: address.order_for || "self"
  });

  setShowModal(true); // open modal
   const modal = new window.bootstrap.Modal(
    document.getElementById("exampleModal")
  );
  modal.show();
};

const handleDelete = (id) => {
  if (!window.confirm("Are you sure you want to delete this address?")) return;

  const userid = localStorage.getItem("user_id");

  fetch(`${API_BASE_URL}api/deleteAddress`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userid,
      address_id: id
    }),
  })
    .then(res => res.json())
    .then(json => {
      if (json.status) {
        toast.success("Address deleted successfully");

        // Update UI immediately
        if (json?.data) {
          setAddresses(Object.values(json.data));
        } else {
          // fallback: remove locally
          setAddresses(prev =>
            prev.filter(address => address.id !== id)
          );
        }
      }
    })
    .catch(err => console.error(err));
};



const initialAddressForm = {
  house: "",
  address: "",
  landmark: "",
  city: "",
  pincode: "",
  state: "",
  recipient: "",
  phone: "",
  orderFor: "self"
};

  const [addressForm, setAddressForm] = useState(initialAddressForm);

const handleChange = (e) => {
  const { name, value } = e.target;
  setAddressForm(prev => ({
    ...prev,
    [name]: value
  }));
};

const handleAdd = () => {
  setEditAddress(null); // add mode
  setAddressForm(initialAddressForm);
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
        return sum + (item.price * item.qty);  // if price already multiplied ignore qty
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

const [wishlist, setWishlist] = useState([]);
const [wishlistCount, setWishlistCount] = useState(0);

const getWishlist = () => {
  const userid = localStorage.getItem("user_id");

  fetch(`${API_BASE_URL}api/myWishlistData?userid=${userid}`)
    .then(res => res.json())
    .then(json => {
      if (json?.data) {
        setWishlist(Object.values(json.data));
        setWishlistCount(json.data.length);
      }
    })
    .catch(err => console.error(err));
};

const [orders, setOrders] = useState([]);
const [ordersCount, setOrdersCount] = useState(0);

// const ordersList = () => {
  const ordersList = async (page = 1) => {
  const userid = localStorage.getItem("user_id");

  fetch(`${API_BASE_URL}api/ordersList?userid=${userid}&page=${page}`)
    .then(res => res.json())
    .then(json => {
      if (json?.data) {
        setOrders(Object.values(json.data.data));
        setOrdersCount(json.data.total);
        setCurrentPage(json.data.current_page);
        const totalPages = Math.ceil(json.data.total / 10);
        setTotalPages(totalPages);
      }
    })
    .catch(err => console.error(err));
};

const [tracks, setTrackList] = useState([]);
const trackList = async (page = 1) => {
  const userid = localStorage.getItem("user_id");

  fetch(`${API_BASE_URL}api/trackuserorder?userid=${userid}&page=${page}`)
    .then(res => res.json())
    .then(json => {
      if (json?.data) {
        setTrackList(Object.values(json.data.data)); 
        // setCurrentPage(json.data.current_page);
        // const totalPages = Math.ceil(json.data.total / 10);
        // setTotalPages(totalPages);
      }
    })
    .catch(err => console.error(err));
};

const [showOrderModal, setShowOrderModal] = useState(false);
const [selectedOrder, setSelectedOrder] = useState(null);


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

const saveAddress = (e) => {
  e.preventDefault();

  const userid = localStorage.getItem("user_id");

  const isEdit = !!editAddress?.id;

  const url = isEdit
    ? `${API_BASE_URL}api/updateAddress`
    : `${API_BASE_URL}api/saveAddress`;

  const payload = {
    userid,
    ...addressForm,
    ...(isEdit && { address_id: editAddress.id })
  };

  fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })
    .then(res => res.json())
    .then(json => {
      if (json.status) {
        toast.success(
          isEdit ? "Address updated successfully" : "Address saved successfully"
        );

        if (json?.data) {
          setAddresses(Object.values(json.data));
        }

        // reset
        setEditAddress(null);
        setAddressForm(initialAddressForm);

        // close modal
        const modalEl = document.getElementById("exampleModal");
        const modal = window.bootstrap.Modal.getInstance(modalEl);
        modal?.hide();
      }
    })
    .catch(err => console.error(err));
};

 
const handleChangePassword = (e) => {
  e.preventDefault();

  const { current_password, new_password, confirm_password } = passwordData;

  if (!current_password || !new_password || !confirm_password) {
    toast.error("All fields are required");
    return;
  }

  if (new_password !== confirm_password) {
    toast.error("New password and confirm password do not match");
    return;
  }

  const userid = localStorage.getItem("user_id");

  fetch(`${API_BASE_URL}api/changePassword`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userid,
      current_password,
      new_password
    }),
  })
    .then(res => res.json())
    .then(json => {
      if (json.status) {
        toast.success("Password updated successfully");

        // reset form
        setPasswordData({
          current_password: "",
          new_password: "",
          confirm_password: ""
        });
      } else {
        toast.error(json.message || "Current password is incorrect");
      }
    })
    .catch(err => console.error(err));
};

 

  useEffect(() => {
 getCart();
 getAddress();
 getWishlist();
 ordersList();
 trackList();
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
              <li className="breadcrumb-item active" aria-current="page">My Profile</li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </section>
    
     <section className="my-profile section-padding pt-0">
    <div className="container">
        <div className="row"> 
          <div className="col-12 col-lg-4 col-xl-3">
            <div className="left-side-nav shadow">
              <div className="profile-img mx-auto">
                <div className="position-relative d-flex align-items-center justify-content-center">
                <img
                  src={
                    userData.profileimage
                      ? `${API_BASE_URL}public/profileimage/${userData.profileimage}`
                      : "/front/assets/default-user.png"
                  }
                  alt="Profile"
                  className="rounded-circle"
                />

                <button
                  type="button"
                  className="profile-img-btn position-absolute"
                  onClick={() => document.getElementById("profileImageInput").click()}
                >
                  <i className="far fa-camera"></i>
                </button>

                <input
                  type="file"
                  id="profileImageInput"
                  accept="image/*"
                  className="d-none"
                  onChange={handleProfileImageChange}
                />
              </div>

              </div>
              <div className="d-flex align-items-center justify-content-center flex-column">
                <span className="profile-name">{userData.name}</span>
                <span className="mail">{userData.email}</span>
              </div>

              <div className="nav flex-column nav-pills" id="v-pills-tab" role="tablist" aria-orientation="vertical">
                <button className="nav-link active" id="v-pills-home-tab" data-bs-toggle="pill"
                  data-bs-target="#v-pills-home" type="button" role="tab" aria-controls="v-pills-home"
                  aria-selected="true">
                  <div>
                  <i className="fa-solid fa-user"></i> Edit Profile
                  </div>
                </button>

                <button className="nav-link" id="v-pills-profile-tab" data-bs-toggle="pill"
                  data-bs-target="#v-pills-profile" type="button" role="tab" aria-controls="v-pills-profile"
                  aria-selected="false">
                  <div>
                   <i className="fa-solid fa-location-dot"></i> My Address
                  </div>
                </button>

                <button className="nav-link" id="wish_list_1" data-bs-toggle="pill" data-bs-target="#wish_list" type="button"
                  role="tab" aria-controls="wish_list_1">
                  <div><i className="fa-solid fa-heart"></i> My Wishlist</div>
                   <span className="badge badge-danger">{wishlistCount}</span>
                </button>

                <button className="nav-link" id="track-my-order" data-bs-toggle="pill" data-bs-target="#track-my-order_1"
                  type="button" role="tab" aria-controls="track-my-order_1">
                  <div>
                    <i className="fa-solid fa-heart"></i> Track My Order
                  </div>
                  
                </button>

                {/* <button className="nav-link" id="v-pills-settings-tab" data-bs-toggle="pill"
                  data-bs-target="#v-pills-settings" type="button" role="tab" aria-controls="v-pills-settings">
                  <div>
                   <i className="fa-solid fa-bell"></i>Notifications
                  </div>
                </button> */}
                <button className="nav-link" id="order-history" data-bs-toggle="pill" data-bs-target="#order_history"
                  type="button" role="tab" aria-controls="order_history">
                  <div>
                   <i className="fa-solid fa-bag-shopping"></i>Order History
                  </div>
                   <span className="badge badge-danger">{ordersCount}</span>
                </button> 
                <Link  to="#"
                  onClick={handleLogout} className="nav-link">
                     <div>
                    <i className="fa-solid fa-arrow-right-from-bracket"></i>Logout
                  </div>
                </Link>
              </div>
            </div>
          </div> 
          <div className="col-12 col-lg-8 col-xl-9">
            <div className="tab-content" id="v-pills-tabContent">
              <div className="tab-pane fade show active" id="v-pills-home" role="tabpanel"
                aria-labelledby="v-pills-home-tab">
                <div className="left-side-nav right-side-nav shadow mb-5">
                  <h4 className="">Profile Info </h4>
                  <div className="user-form">
                     <form onSubmit={handleProfileUpdate}>
                      <div className="row">

                        <div className="col-md-6">
                          <div className="form-group">
                            <label>Name</label>
                            <input
                              type="text"
                              name="name"
                              className="form-control"
                              placeholder="First Name"
                              value={userData.name}
                              onChange={handleChangeProfile}
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <div className="form-group">
                            <label>Email</label>
                            <input
                              type="email"
                              name="email"
                              className="form-control"
                              value={userData.email}
                              onChange={handleChangeProfile}
                              placeholder="Email"
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <div className="form-group">
                            <label>Phone</label>
                            <input
                              type="text"
                              name="mobile"
                              className="form-control"
                              value={userData.mobile}
                              onChange={handleChangeProfile}
                              placeholder="Phone"
                            />
                          </div>
                        </div>

                      </div>

                      <button type="submit" className="btn btn-main btn-css-1">
                        <span className="fa fa-user"></span> Save Changes
                      </button>
                    </form>

                  </div>
                </div>
                <div className="left-side-nav right-side-nav shadow ">
                  <h4 className="">Change Password </h4>
                  <div className="user-form">
                    <form onSubmit={handleChangePassword}>
                      <div className="row">

                        <div className="col-md-6">
                          <div className="form-group">
                            <label>Current Password</label>
                            <input
                              type="password"
                              name="current_password"
                              className="form-control"
                              value={passwordData.current_password}
                              onChange={handlePasswordChange}
                              placeholder="Current Password"
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <div className="form-group">
                            <label>New Password</label>
                            <input
                              type="password"
                              name="new_password"
                              className="form-control"
                              value={passwordData.new_password}
                              onChange={handlePasswordChange}
                              placeholder="New Password"
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <div className="form-group">
                            <label>Confirm Password</label>
                            <input
                              type="password"
                              name="confirm_password"
                              className="form-control"
                              value={passwordData.confirm_password}
                              onChange={handlePasswordChange}
                              placeholder="Confirm Password"
                            />
                          </div>
                        </div>

                      </div>

                      <button type="submit" className="btn btn-main btn-css-1">
                        <span className="fa fa-key"></span> Save Changes
                      </button>
                    </form>

                  </div>
                </div>
              </div>

              <div className="tab-pane fade" id="v-pills-profile" role="tabpanel" aria-labelledby="v-pills-profile-tab">
                <div className="left-side-nav right-side-nav shadow ">
                  <div className="user-card">
                    <div className="user-card-header">
                      <h4 className="user-card-title mb-0 pb-0">Address List</h4>
                      <button className="btn btn-main btn-css-1" data-bs-toggle="modal" data-bs-target="#exampleModal"  onClick={handleAdd}><i className="fa-solid fa-plus-circle"></i> Add 
                        Address</button>
                    </div>


                          <div className="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                            <div className="modal-dialog">
                              <div className="modal-content">
                                <div className="modal-header">
                                  <h1 className="modal-title" id="exampleModalLabel">Add / Edit Address</h1>
                                  <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div className="modal-body">
                                 <div className="user-form">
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
                                                    </div>
                          
                                                    <input
                                                      type="text"
                                                      className="form-control ps-5"
                                                      name="address"
                                                      value={addressForm.address}
                                                      onChange={handleChange}
                                                      placeholder="Please Enter here"
                                                    />
                          
                                                    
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
                          <img src="./assets/images/user-2.svg" alt=""/>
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
                          <img src="./assets/images/call.svg" alt=""/>
                        </div>
                      </div>
                      <p className="text-grey mb-3">Billing will be done using the name on the prescription</p>
                    </div>
                                        </div>
                                </div>
                                <div className="modal-footer">
                                 
                                  <button type="button"  onClick={saveAddress} className="btn btn-main btn-css-1"> <i className="fa-solid fa-save me-2"></i>Save changes</button>
                                </div>
                              </div>
                            </div>
                          </div>

                    <div className="table-responsive">
                      <table className="table table-borderless text-nowrap">
                        <thead>
                          <tr>
                            <th>Name</th>
                            <th>Address</th>
                            <th>Order For</th>
                            <th>Phone</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {addresses?.map((address) => (
                          <tr  key={address.id}>
                            <td><span className="table-list-code">{address.recipient}</span></td>
                            <td>{address.addressinfo}, {address.city}, {address.state} - {address.pincode}</td>
                            <td>{address.order_for}</td>
                            <td>{address.address_mobile}</td>
                            <td>
                              <button
                                  type="button"
                                  className="btn btn-outline-secondary btn-sm p-2 rounded-2 me-2"
                                  onClick={() => handleEdit(address)}
                                >
                                  <i className="fa-solid fa-pen"></i>
                                </button>

                                <button
                                  type="button"
                                  className="btn btn-outline-danger btn-sm p-2 rounded-2"
                                  onClick={() => handleDelete(address.id)}
                                >
                                  <i className="far fa-trash-can"></i>
                                </button>
                            </td>
                          </tr>
                          ))}
                           
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="wish_list" role="tabpanel" aria-labelledby="wish_list_1">
                <div className="left-side-nav right-side-nav shadow">
                  <h4 className="">Wishlist </h4>
                  <div className="user-card">
                    <div className="grid-3 mb-xl-5 mb-3">

                      {wishlist.length > 0 ? (
                  wishlist.map((product) => (
                    <div key={product?.id} >
                      <div className="product-card">
                        <div className="product-top"> 
                            <Link  key={product?.slug} to={`/product/${product?.slug}`}>
                            <img
                                  src={
                                    product?.images
                                      ? `${API_BASE_URL}public/productimages/${product.images.split(",")[0]}`
                                      : `${API_BASE_URL}public/noimage.jpg`
                                  }
                                  className="product-img"
                                  alt={product?.name}
                                /> 
                          </Link>
                        </div>
                        <div className="product-details">
                          <p className="category">{product?.category_title?.name}</p>
                          <Link  key={product?.slug} to={`/product/${product?.slug}`}><h4 className="title">{product?.name}</h4></Link>
                          <div className="price-tag">
                            {product?.dprice && <del>{product?.dprice}</del>}
                            <span>₹ {product?.price}</span>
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
                            onClick={() => addToCart(product?.id, 1)} 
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
                  <p>No Wishlist Saved.</p>
                )}
                      
                    </div>
                    
                  </div>
                </div>
              </div>

              <div className="tab-pane fade" id="order_history" role="tabpanel" aria-labelledby="order_history">
                <div className="left-side-nav right-side-nav shadow ">
                  <div className="user-card">
                    <div className="user-card-header">
                      <h4 className="user-card-title mb-0 pb-0">My Orders List</h4>
                    </div>
                    <div className="table-responsive">
                      <table className="table table-borderless text-nowrap">
                        <thead>
                          <tr>
                            <th>#Order No</th>
                            <th>Purchased Date</th>
                            <th>Total</th>
                            <th>Status</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {orders.length > 0 ? (
                            orders.map((order) => (
                          <tr>
                            <td><span className="table-list-code">#{order.orderid}</span></td>
                            <td>{new Date(order.orderdate).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "2-digit",
                            })}
</td>
                            <td>₹ {order.orderid}</td>
                            <td><span className="badge badge-info">{order.status}</span></td>
                            <td>
                              <button
                                className="btn btn-outline-secondary btn-sm rounded-2 p-2"
                                onClick={() => {
                                  setSelectedOrder(order);
                                  setShowOrderModal(true);
                                }}
                              >
                               <i className="far fa-eye"></i>
                              </button>
                            </td>
                          </tr>
                           ))
                        ) : (
                          <p>No Orders.</p>
                        )} 
                        </tbody>
                      </table>

                        <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={ordersList}
                    />
                    </div>


                      {showOrderModal && (
                        <div className="modal fade show d-block" tabIndex="-1">
                          <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
                            <div className="modal-content">

                              {/* Header */}
                              <div className="modal-header">
                                <h5 className="modal-title">
                                  Order Details (#{selectedOrder?.orderid})
                                </h5>
                                <button
                                  type="button"
                                  className="btn-close"
                                  onClick={() => setShowOrderModal(false)}
                                ></button>
                              </div>

                              {/* Body */}
                              <div className="modal-body">
                                {/* ⬇️ PASTE YOUR FULL ORDER DETAIL HTML HERE */}
                                <div className="user-card user-order-detail">

                                  {/* Products table */}
                                  <div className="table-responsive">
                                    <table className="table table-borderless text-nowrap">
                                      <thead>
                                        <tr>
                                          <th>Product</th>
                                          <th>Brand</th>
                                          <th>Quantity</th>
                                          <th>Size</th>
                                          <th>Color</th>
                                          <th>Total</th>
                                        </tr>
                                      </thead>
                                       <tbody>
                                        {selectedOrder?.order_products &&
                                          Object.entries(selectedOrder.order_products).map(([id, item]) => (
                                            <tr key={id}>
                                              <td>
                                                <div className="table-list-info">
                                                  <div className="table-list-img">
                                                    <img src={item.image} alt={item.name} />
                                                  </div>
                                                  <div className="table-list-content">
                                                    <h6>{item.name}</h6>
                                                    <span>Item ID: #{id}</span>
                                                  </div>
                                                </div>
                                              </td>

                                              {/* Brand (not available) */}
                                              <td>-</td>

                                              {/* Quantity */}
                                              <td>{item.qty}</td>

                                              {/* Size (not available) */}
                                              <td>-</td>

                                              {/* Color (not available) */}
                                              <td>-</td>

                                              {/* Total */}
                                              <td>₹{Number(item.price) * Number(item.qty)}</td>
                                            </tr>
                                          ))}
                                      </tbody>

                                    </table>
                                  </div>

                                  {/* Shipping + Bill */}
                                  <div className="row mt-4">
                                    <div className="col-lg-6">
                                      <h5>Shipping Address</h5>
                                      <p>
                                        <i className="fa-solid fa-location-dot"></i>{" "}
                                        {selectedOrder?.shipping_address}
                                      </p>
                                    </div>

                                    <div className="col-lg-6">
                                      <h5>Bill Summary</h5>
                                      <ul className="price-list">
                                        <li>Total MRP : {selectedOrder?.totalamount}</li>
                                        <li>Delivery : {selectedOrder?.delivery}</li>
                                        <li>Discount : {selectedOrder?.discount}</li>
                                        <li><strong>Amount Paid : {selectedOrder?.totalamount}</strong></li>
                                      </ul>
                                    </div>
                                  </div>

                                </div>
                              </div>

                            </div>
                          </div>
                        </div>
                      )}

{/* 
                    <div className="user-card user-order-detail">
                                        <div className="user-card-header">
                                            <h4 className="user-card-title mb-0 pb-0">Order Details (#28VR5K59)</h4>
                                            <div className="user-card-header-right">
                                              <button className="btn btn-main btn-css-1"> <i className="fa-solid fa-arrow-left"></i> Order List</button>
                                            </div> 
                                        </div>
                                        <div className="table-responsive">
                                            <table className="table table-borderless text-nowrap">
                                                <thead>
                                                    <tr>
                                                        <th>Product</th>
                                                        <th>Brand</th>
                                                        <th>Quantity</th>
                                                        <th>Size</th>
                                                        <th>Color</th>
                                                        <th>Total</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <td>
                                                            <div className="table-list-info">
                                                                <a href="#">
                                                                    <div className="table-list-img">
                                                                        <img src="./assets/images/product-4.png" alt=""/>
                                                                    </div>
                                                                    <div className="table-list-content">
                                                                        <h6>Special Gift Box</h6>
                                                                        <span>Item ID: #123456</span>
                                                                    </div>
                                                                </a>
                                                            </div>
                                                        </td>
                                                        <td>Moderno</td>
                                                        <td>20 Pcs</td>
                                                        <td>XXL</td>
                                                        <td>Black</td>
                                                        <td>$150</td>
                                                    </tr>
                                                    <tr>
                                                        <td>
                                                            <div className="table-list-info">
                                                                <a href="#">
                                                                    <div className="table-list-img">
                                                                         <img src="./assets/images/product-4.png" alt=""/>
                                                                    </div>
                                                                    <div className="table-list-content">
                                                                        <h6>Special Gift Box</h6>
                                                                        <span>Item ID: #123456</span>
                                                                    </div>
                                                                </a>
                                                            </div>
                                                        </td>
                                                        <td>Moderno</td>
                                                        <td>20 Pcs</td>
                                                        <td>XXL</td>
                                                        <td>Black</td>
                                                        <td>$150</td>
                                                    </tr>
                                                    <tr>
                                                        <td>
                                                            <div className="table-list-info">
                                                                <a href="#">
                                                                    <div className="table-list-img">
                                                                      <img src="./assets/images/product-4.png" alt=""/>
                                                                    </div>
                                                                    <div className="table-list-content">
                                                                        <h6>Special Gift Box</h6>
                                                                        <span>Item ID: #123456</span>
                                                                    </div>
                                                                </a>
                                                            </div>
                                                        </td>
                                                        <td>Moderno</td>
                                                        <td>20 Pcs</td>
                                                        <td>XXL</td>
                                                        <td>Black</td>
                                                        <td>$150</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                        <div className="row">
                                            <div className="col-lg-6 mb-4">
                                                <div className="order-detail-content">
                                                    <h5 className="mb-4">Shipping Address</h5>
                                                    <p className="d-flex"><i className="fa-solid fa-location-dot"></i> 25/B Milford Road, Richison Drive, New York, USA</p>
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                              <div className="cart-item-block-1">
                                                  <div className="card-border  px-0">
            <div className="d-flex align-items-center justify-content-between px-3">
              <div className="cart-title mb-0">Bill Summary </div>

            </div>
            <hr className="w-100"/>
            <ul className="price-list">
              <li>Total MRP</li>
              <li>4556.06</li>
              <li>Delivery charges</li>
              <li>56.06</li>
              <li>Discount on MRP</li>
              <li>556.06</li>
              <li>Cart Value</li>
              <li>4556.06</li>
              <li>Amount to be paid</li>
              <li>4556.06</li>
              <li>Total MRP</li>
              <li>4556.06</li>
            </ul>
                                                  </div>
                                                  </div>
                                            </div>
                                        </div>
                                    </div>



                    <div className="pagination-area mt-4 mb-3">
                      <div aria-label="Page navigation example">
                        <ul className="pagination justify-content-center">
                          <li className="page-item">
                            <a className="page-link" href="#" aria-label="Previous">
                              <span aria-hidden="true"><i className="far fa-angle-double-left"></i></span>
                            </a>
                          </li>
                          <li className="page-item active"><a className="page-link" href="#">1</a></li>
                          <li className="page-item"><a className="page-link" href="#">2</a></li>
                          <li className="page-item"><a className="page-link" href="#">3</a></li>
                          <li className="page-item">
                            <a className="page-link" href="#" aria-label="Next">
                              <span aria-hidden="true"><i className="far fa-angle-double-right"></i></span>
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>


                     */}
                  </div>
                </div>
              </div>



              <div className="tab-pane fade" id="track-my-order_1" role="tabpanel" aria-labelledby="track-my-order_1">

 

                {tracks.length > 0 ? (
                            tracks.map((order) => (
                <div className="user-card">
                  <div className="left-side-nav right-side-nav shadow user-track-order">
                    <div className="track-order-content mt-0">
                      <h5>Tracking Order Number: <span>#{order.orderid}</span></h5>
                      <div className="track-order-info">
                        {order.track_orders.length > 0 ? (
                            order.track_orders.map((track) => (
                        <Link href="#"><span>Shipped Via:</span> {track.trackdescription}</Link>
                              ))
                        ) : (
                          <p>No Orders.</p>
                        )} 
                      </div>
                       <div className="track-order-step">
                        {ORDER_STEPS.map((step, index) => {
                          const completed =
                            ORDER_STEPS.indexOf(
                              order?.track_orders?.[order.track_orders.length - 1]?.trackstatus
                            ) >= index;

                          return (
                            <div
                              key={step}
                              className={`step-item ${completed ? "completed" : ""}`}
                            >
                              <div className="step-icon">
                                {step === "Confirmed Order" && <i className="fa-solid fa-shopping-cart"></i>}
                                {step === "Processing Order" && <i className="fa-solid fa-cog"></i>}
                                {step === "Quality Check" && <i className="fa-solid fa-check-circle"></i>}
                                {step === "Product Dispatched" && <i className="fa-solid fa-truck-fast"></i>}
                                {step === "Product Delivered" && <i className="fa-solid fa-home"></i>}
                              </div>
                              <h6>{step}</h6>
                            </div>
                          );
                        })}
                      </div>

 
                    </div>
                  </div>
                </div>
                 ))
                  ) : (
                    <p>No Orders.</p>
                  )} 


              </div>
              <div className="tab-pane fade" id="v-pills-settings" role="tabpanel" aria-labelledby="v-pills-settings-tab">
                <div className="left-side-nav right-side-nav shadow">
                  <div className="user-card">
                    <h4>Notification</h4>
                    <div className="table-responsive">
                      <table className="table table-borderless text-nowrap">
                        <thead>
                          <tr>
                            <th>No</th>
                            <th>Notification</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td><span className="table-list-code">01.</span></td>
                            <td>
                              <p>There are many variations of passages available</p>
                            </td>
                            <td>Aug 12, 2024</td>
                            <td><span className="badge badge-info">Unread</span></td>
                            <td>
                              <a href="#" className="btn btn-outline-secondary btn-sm rounded-2 p-2 p-2"><i
                                  className="far fa-eye me-1"></i> Mark As Read</a>
                            </td>
                          </tr>
                          <tr>
                            <td><span className="table-list-code">02.</span></td>
                            <td>
                              <p>There are many variations of passages available</p>
                            </td>
                            <td>Aug 12, 2024</td>
                            <td><span className="badge badge-info">Unread</span></td>
                            <td>
                              <a href="#" className="btn btn-outline-secondary btn-sm rounded-2 p-2 p-2"><i
                                  className="far fa-eye me-1"></i> Mark As Read</a>
                            </td>
                          </tr>
                          <tr>
                            <td><span className="table-list-code">03.</span></td>
                            <td>
                              <p>There are many variations of passages available</p>
                            </td>
                            <td>Aug 12, 2024</td>
                            <td><span className="badge badge-success">Read</span></td>
                            <td>
                              <a href="#" className="btn btn-outline-secondary btn-sm rounded-2 p-2 p-2"><i
                                  className="far fa-eye-slash me-1"></i> Mark As Unread</a>
                            </td>
                          </tr>
                          <tr>
                            <td><span className="table-list-code">04.</span></td>
                            <td>
                              <p>There are many variations of passages available</p>
                            </td>
                            <td>Aug 12, 2024</td>
                            <td><span className="badge badge-info">Unread</span></td>
                            <td>
                              <a href="#" className="btn btn-outline-secondary btn-sm rounded-2 p-2 p-2"><i
                                  className="far fa-eye me-1"></i> Mark As Read</a>
                            </td>
                          </tr>
                          <tr>
                            <td><span className="table-list-code">05.</span></td>
                            <td>
                              <p>There are many variations of passages available</p>
                            </td>
                            <td>Aug 12, 2024</td>
                            <td><span className="badge badge-success">Read</span></td>
                            <td>
                              <a href="#" className="btn btn-outline-secondary btn-sm rounded-2 p-2 p-2"><i
                                  className="far fa-eye-slash me-1"></i> Mark As Unread</a>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <nav aria-label="Page navigation example" className="pagination-main">
                        <ul className="pagination mb-0 justify-content-center">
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

export default Checkout;
