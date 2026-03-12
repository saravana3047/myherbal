import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import API_BASE_URL from "../Config";

const Login = () => {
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
        localStorage.setItem("user", data.user);
        localStorage.setItem("name", data.user.name);
        localStorage.setItem("role", data.user.role);
        
          setResponseMessage("Login successful!"); 

        // Navigate to the dashboard on success
        navigate("/dashboard");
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

  return (
    <>  
    
    <div className="position-relative min-vh-100">
          {loading &&  <div className="overlay"><div className="spinner "></div></div>}
    <div className="row gx-0">
        <div className="col-xl-5">
            <div className="row justify-content-center align-items-center p-10 min-vh-100 bg-body-secondary position-relative">
                <div className="col-md-7 col-lg-6 col-xl-8 col-xxl-7">
                    <a href="index.html" className="text-nowrap d-block w-100">
                        <img src="assets/images/logo-sm.png" className="dark-logo" height="30" alt="Logo-Dark"/>
                    </a>
                    <h3 className="mb-3 mt-8">Sign In</h3>
                    <p className="text-muted mb-8">Access your admin dashboard to manage users.</p>
                    <form method="post" onSubmit={handleSubmit}> 
                        <div className="signin-other-title position-relative text-center mt-8 mb-6">
                            <span className="mb-0 title">or sign in with email</span>
                        </div>
                        <div className="mb-5">
                            <label for="Email" className="form-label">Email</label>

                            <input
                            type="text"
                            className="form-control"
                            id="floatingInput"
                            placeholder="name@example.com"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            autoComplete="email"
                            autoFocus
                            />  
                        </div>
                        <div className="mb-5">
                            <label for="Password" className="form-label">Password</label>
                            
                             <input
                            type={showPassword ? "text" : "password"}
                            className="form-control"
                            id="floatingPassword"
                            placeholder="Password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            autoComplete="current-password"
                            /> 
                        </div>
                         <button
                            type="button"
                            className="absolute inset-y-0 right-3 flex items-center text-gray-500 eye-btn" style={{
  float: "right",
  marginTop: "-47px",
  border: "none",
  background: "none"
}}
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <i className="fa fa-eye-slash"></i> : <i className="fa fa-eye"></i>}
                        </button>
                          
                        <button type="submit" className="btn btn-primary w-100">Sign In</button>
                        <div className="mt-5">
                             {responseMessage && (
                <div className="alert alert-danger mt-3">{responseMessage}</div>
              )}
                        </div>
                        <div className="text-muted pt-14">
                            <p> 2025 © Imaxell.<i className="mdi mdi-heart text-danger"></i> All Rights Reserved
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        <div className="col-xl-7 d-none d-md-block">

            </div>
    </div>
</div>

</>
    
  );
};

export default Login;
