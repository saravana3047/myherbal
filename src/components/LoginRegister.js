import React, { useEffect, useState  } from "react";
import { Link,useParams,useNavigate } from "react-router-dom"; 

import Header from "./Front/Header";
import Footer from "./Front/Footer"; 
import API_BASE_URL from "../Config";
import { v4 as uuidv4 } from "uuid";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Thumbs } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import { toast } from "react-toastify";
 
const initialFormData = {
  name: "",
  mobile: "",
  email: "",
  password: "",
  terms: false,
};
 

const LoginRegister = () => { 

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const navigate = useNavigate(); // Hook for navigation

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // localStorage.setItem("authToken", "dsfsfd");
    // navigate("/dashboard");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}api/login/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        mode: "cors",
      });

      const data = await res.json();

      if (res.status) {
        localStorage.setItem("authToken", data.token); 
        localStorage.setItem("config_id", data.config_id);
        localStorage.setItem("user_id", data.user.id);
        localStorage.setItem("user",  JSON.stringify(data.user));
        localStorage.setItem("name", data.user.name);
        localStorage.setItem("role", data.user.role);
        
          setResponseMessage("Login successful!"); 

        // Navigate to the dashboard on success
        navigate("/");
      } else { 
        let errorMessage = "Something Went Wrong.";
        if (res.status === 400) {
          errorMessage = "Bad request. Please check the input data.";
        } else if (res.status === 401) {
          errorMessage = "Unauthorized. Incorrect username or password.";
        } else if (res.status === 403) {
          errorMessage = "Forbidden. You don't have permission to access this.";
        } else if (res.status === 500) {
          errorMessage = "Server error. Please try again later.";
        }
        setResponseMessage(errorMessage);
      }
    } catch (error) {
      console.error("Error:", error);
      setResponseMessage("An error occurred. Please try again.");
    } finally { 
      setLoading(false);
    }
  };
 

   const [formRegisterData, setFormRegisterData] = useState(initialFormData);

   const handleRegisterChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormRegisterData({
      ...formRegisterData,
      [name]: type === "checkbox" ? checked : value,
    });
  };


  const handleRegisterSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(`${API_BASE_URL}api/appRegister`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formRegisterData),
    });

    if (!response.ok) {
      const text = await response.text();
      console.error("Server error:", text);
      throw new Error("API Error");
    }

    const data = await response.json();
    if(data.status){
      setFormRegisterData(initialFormData); 
      toast.success(data.message);

    }else{
      toast.error(data.message);  
    }
  } catch (err) {
    console.error("Fetch failed:", err);
    toast.error("Fetch failed – check API URL / CORS"); 
  }
};


  return (
    <>
       <Header  />
        <section className="login-register section-padding">
          <div className="container">
              <div className="row">
                <div className="col-12 col-sm-12 col-md-12 col-lg-6 col-xl-6 col-xxl-6 d-lg-block d-none">
                    <div className="login-img">
                      <img src="./front/assets/images/login-img.png" alt=""/>
                    </div>
                </div>
                <div className="col-12 col-sm-12 col-md-12 col-lg-6 col-xl-6 col-xxl-6 mx-auto">
                    <div className="d-flex align-items-center justify-content-center flex-column">
                      <ul className="nav nav-tabs" id="myTab" role="tablist">
                          <li className="nav-item" role="presentation">
                            <button className="nav-link active" id="home-tab" data-bs-toggle="tab" data-bs-target="#home-tab-pane"
                                type="button" role="tab" aria-controls="home-tab-pane" aria-selected="true">Login</button>
                          </li>
                          <li className="nav-item" role="presentation">
                            <button className="nav-link" id="profile-tab" data-bs-toggle="tab" data-bs-target="#profile-tab-pane"
                                type="button" role="tab" aria-controls="profile-tab-pane" aria-selected="false">Register</button>
                          </li>
                      </ul>
                      <div className="tab-content w-100" id="myTabContent">
                          <div className="tab-pane fade show active" id="home-tab-pane" role="tabpanel" aria-labelledby="home-tab"
                            tabindex="0">
                            <div className="row justify-content-center">
                                <div className="col-12 col-sm-12 col-md-9">
                                  <form  onSubmit={handleSubmit}> 
                                     {responseMessage && (
                <div className="alert alert-danger mt-3">{responseMessage}</div>
              )}
                                  <div className="mb-4 form-icon">
                                      <label for="exampleInputEmail1" className="form-label">Mobile Number / Email ID</label>
                                       <input
                                        type="text"
                                        className="form-control"
                                        id="exampleInputEmail1"
                                       aria-describedby="emailHelp" placeholder="Please Enter here"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        autoComplete="email"
                                        autoFocus
                                        />   
                                      <img src="./front/assets/images/call.svg" alt=""/>
                                  </div>
                                  <div className="mb-3 form-icon">
                                      <label for="exampleInputPassword1" className="form-label">Password</label>

                                      <input
                                        type={showPassword ? "text" : "password"}
                                        className="form-control"
                                        id="exampleInputPassword1"
                                        placeholder="Please Enter here"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        autoComplete="current-password"
                                        /> 
                                      <img src="./front/assets/images/lock.svg" alt=""/>
                                  </div>
                                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 check-spacce">
                                      <div className="form-check form-check-inline">
                                        <input className="form-check-input" type="checkbox" id="inlineCheckbox1" value="option1"/>
                                        <label className="form-check-label mt-1" for="inlineCheckbox1">Remember me</label>
                                      </div>
                                      <a href="#" className="text-main-1">Forget password ?</a>
                                  </div>
                                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 check-spacce">
                                      <div className="form-check form-check-inline otp-login">
                                        <input className="form-check-input" type="checkbox" id="inlineCheckbox1" value="option1"/>
                                        <label className="form-check-label mt-1" for="inlineCheckbox1">Login With OTP Instead of Password</label>
                                      </div>
                                  </div>
                                  <button type="submit" className="btn btn-main btn-css w-100 d-block text-center mb-3">Login</button>
                                  </form>
                                  {/* <p className="text-center">Send OTP By continuing, you agree with our Privacy Policy 
                                      and Terms and Conditions
                                  </p> */}
                                </div>
                                {/* <div className="col-12 col-sm-12 col-md-9 mt-5">
                                  <div className="text-center">
                                      <p className="text-main-1 mb-3 fw-bold">Enter OTP</p>
                                  </div>
                                  <form>
                                      <div className="mb-3  form-icon">
                                        <label for="exampleInputPassword1" className="form-label">
                                        <span>Please enter the OTP sent to <b>9345421120</b> 
                                        <a href="#"><img src="./front/assets/images/edit.svg" alt="" className="form-icon-1"/></a></span>
                                        </label>
                                        <input type="password" className="form-control" id="exampleInputPassword1" placeholder="Please Enter here"/>
                                        <img src="./front/assets/images/lock.svg" alt="" className="form-icon-2"/>
                                      </div>
                                      <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3 flex-wrap">
                                        <div className="">
                                            <span>Still not received OTP?</span>
                                            <a href="#" className="text-main-1">Get via call</a>
                                        </div>
                                        <div>
                                            <a href="#" className="text-main-1">Resend OTP</a>
                                        </div>
                                      </div>
                                      <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 check-spacce">
                                        <div className="form-check form-check-inline">
                                            <input className="form-check-input" type="checkbox" id="inlineCheckbox1" value="option1"/>
                                            <label className="form-check-label mt-1" for="inlineCheckbox1">Login With OTP Instead of Password</label>
                                        </div>
                                      </div>
                                  </form>
                                </div>
                                <div className="col-12 col-sm-12 col-md-9 mt-5">
                                  <div className="text-center">
                                      <p className="text-main-1 mb-3">Enter OTP</p>
                                  </div>
                                  <form>
                                      <div className="mb-3 form-icon">
                                        <label for="exampleInputPassword1" className="form-label">
                                        Edit Number
                                        </label>
                                        <input type="password" className="form-control" id="exampleInputPassword1" placeholder="Please Enter here"/>
                                        <img src="./front/assets/images/call.svg" alt="" className=""/>
                                      </div>
                                      <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3 flex-wrap">
                                        <a href="#" className="text-danger">Cancel</a>
                                        <button className="btn btn-main btn-css d-block text-center mb-3">Send OTP</button>
                                      </div>
                                      <div className="check-spacce">
                                        <div className="mb-3 form-icon">
                                            <label for="exampleInputPassword1" className="form-label">
                                            OTP
                                            </label>
                                            <input type="password" className="form-control" id="exampleInputPassword1" placeholder="Please enter the 6 digit OTP here to verify"/>
                                            <img src="./front/assets/images/call.svg" alt="" className=""/>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                            <div className="">
                                              <span>Still not received OTP?</span>
                                              <a href="#" className="text-main-1">Get via call</a>
                                            </div>
                                            <div>
                                              <a href="#" className="text-main-1">Resend OTP</a>
                                            </div>
                                        </div>
                                      </div>
                                      <button type="submit" className="btn btn-main btn-css w-100 d-block text-center mb-3">Login</button>
                                  </form>
                                </div> */}
                            </div>
                          </div>
                          <div className="tab-pane fade register-screen" id="profile-tab-pane" role="tabpanel" aria-labelledby="profile-tab" tabindex="0">
                            <div className="row justify-content-center">
                                <div className="col-12 col-sm-12 col-md-9">
                                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3 flex-wrap">
                                      <a href="#" className="text-main-1">Register</a>
                                      <div>
                                        <span>Are you a Doctor ?</span>
                                        <a href="#" className="text-main-1">Register here</a>
                                      </div>
                                  </div>
                                   <form onSubmit={handleRegisterSubmit}>
                                      {/* Full Name */}
                                      <div className="mb-4 form-icon">
                                        <label className="form-label">Full Name</label>
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="name"
                                          placeholder="Please Enter here"
                                          value={formRegisterData.name}
                                          onChange={handleRegisterChange}
                                          required
                                        />
                                        <img src="/front/assets/images/user-2.svg" alt="" />
                                      </div>

                                       {/* Email */}
                                      <div className="mb-3 form-icon">
                                        <label className="form-label">Email</label>
                                        <input
                                          type="email"
                                          className="form-control"
                                          name="email"
                                          placeholder="Please Enter here"
                                          value={formRegisterData.email}
                                          onChange={handleRegisterChange}
                                          required
                                        />
                                        <img src="/front/assets/images/call.svg" alt="" />
                                      </div>

                                      {/* Mobile */}
                                      <div className="mb-3 form-icon">
                                        <label className="form-label">Mobile Number</label>
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="mobile"
                                          placeholder="Please Enter here"
                                          value={formRegisterData.mobile}
                                          onChange={handleRegisterChange}
                                          required
                                        />
                                        <img src="/front/assets/images/call.svg" alt="" />
                                      </div>

                                      {/* Password */}
                                      <div className="mb-3 form-icon">
                                        <label className="form-label">New Password</label>
                                        <input
                                          type="password"
                                          className="form-control"
                                          name="password"
                                          placeholder="Please Enter here"
                                          value={formRegisterData.password}
                                          onChange={handleRegisterChange}
                                          required
                                        />
                                        <img src="/front/assets/images/lock.svg" alt="" />
                                      </div>

                                      {/* Terms */}
                                      <div className="form-check mb-3">
                                        <input
                                          className="form-check-input"
                                          type="checkbox"
                                          name="terms"
                                          checked={formData.terms}
                                          onChange={handleChange}
                                          required
                                        />
                                        <label className="form-check-label">
                                          Receive Relevant Offer & Promotional Communication and Terms &
                                          Conditions
                                        </label>
                                      </div>

                                      <button type="submit" className="btn btn-main btn-css w-100">
                                        Register
                                      </button>
                                    </form>
                                </div>
                                {/* <div className="col-12 col-sm-12 col-md-9 mt-5">
                                  <div className="text-center">
                                      <p className="text-main-1 mb-3 fw-bold">Enter OTP</p>
                                  </div>
                                  <form>
                                      <div className="mb-3  form-icon">
                                        <label for="exampleInputPassword1" className="form-label">
                                        <span>Please enter the OTP sent to <b>9345421120</b> 
                                        <a href="#"><img src="./front/assets/images/edit.svg" alt="" className="form-icon-1"/></a></span>
                                        </label>
                                        <input type="password" className="form-control" id="exampleInputPassword1" placeholder="Please Enter here"/>
                                        <img src="./front/assets/images/lock.svg" alt="" className="form-icon-2"/>
                                      </div>
                                      <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3 flex-wrap">
                                        <div className="">
                                            <span>Still not received OTP?</span>
                                            <a href="#" className="text-main-1">Get via call</a>
                                        </div>
                                        <div>
                                            <a href="#" className="text-main-1">Resend OTP</a>
                                        </div>
                                      </div>
                                      <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 check-spacce">
                                        <div className="form-check form-check-inline">
                                            <input className="form-check-input" type="checkbox" id="inlineCheckbox1" value="option1"/>
                                            <label className="form-check-label mt-1" for="inlineCheckbox1">Login With OTP Instead of Password</label>
                                        </div>
                                      </div>
                                  </form>
                                </div>
                                <div className="col-12 col-sm-12 col-md-9 mt-5">
                                  <div className="text-center">
                                      <p className="text-main-1 mb-3 fw-bold">Enter OTP</p>
                                  </div>
                                  <form>
                                      <div className="mb-3 form-icon">
                                        <label for="exampleInputPassword1" className="form-label">
                                        Edit Number
                                        </label>
                                        <input type="password" className="form-control" id="exampleInputPassword1" placeholder="Please Enter here"/>
                                        <img src="./front/assets/images/call.svg" alt="" className=""/>
                                      </div>
                                      <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3 flex-wrap">
                                        <a href="#" className="text-danger">Cancel</a>
                                        <button className="btn btn-main btn-css d-block text-center mb-3">Send OTP</button>
                                      </div>
                                      <div className="check-spacce">
                                        <div className="mb-3 form-icon">
                                            <label for="exampleInputPassword1" className="form-label">
                                            OTP
                                            </label>
                                            <input type="password" className="form-control" id="exampleInputPassword1" placeholder="Please enter the 6 digit OTP here to verify"/>
                                            <img src="./front/assets/images/call.svg" alt="" className=""/>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                                            <div className="">
                                              <span>Still not received OTP?</span>
                                              <a href="#" className="text-main-1">Get via call</a>
                                            </div>
                                            <div>
                                              <a href="#" className="text-main-1">Resend OTP</a>
                                            </div>
                                        </div>
                                      </div>
                                      <button type="submit" className="btn btn-main btn-css w-100 d-block text-center mb-3">Login</button>
                                  </form>
                                </div> */}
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

export default LoginRegister;
