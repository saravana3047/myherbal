import React, { useEffect,useState  } from 'react';
import { useNavigate } from "react-router-dom";
import Leftmenu from './Leftmenu';
import { Link, useLocation } from 'react-router-dom';
import API_BASE_URL from "../Config";
const Header = () => {
    const navigate = useNavigate();
     const [displayName, setdisplayName] = useState(null); 
     var company_name = localStorage.getItem('company_name');
       useEffect(() => {
     setdisplayName(company_name);
    }, []); 

     const handleLogout = async () => {
    const token = localStorage.getItem("authToken");

    try {
      const response = await fetch(`${API_BASE_URL}logout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (data.status) {
        // ✅ clear token
        localStorage.removeItem("authToken");
        alert("Logged out successfully!");
        navigate("/login"); // redirect to login
      } else {
        alert("Logout failed, please try again!");
      }
    } catch (error) {
      console.error("Logout error:", error);
      alert("Something went wrong during logout!");
    }
  };

  return ( 
    <> 
    
     
        <header id="page-topbar">
        <div className="navbar-header">
     
            <div className="navbar-logo-box">
                <a href="index.html" className="logo logo-dark">
                    <span className="logo-sm">
                        <img src="assets/images/logo-sm.png" alt="logo-sm-dark" height="22"/>
                    </span>
                    <span className="logo-lg">
                        <img src="assets/images/logo-dark.png" alt="logo-dark" height="20"/>
                    </span>
                </a>
                <a href="index.html" className="logo logo-light">
                    <span className="logo-sm">
                        <img src="assets/images/logo-sm.png" alt="logo-sm-light" height="22"/>
                    </span>
                    <span className="logo-lg">
                        <img src="assets/images/logo-light.png" alt="logo-light" height="20"/>
                    </span>
                </a>
                <button type="button" className="btn btn-icon top-icon sidebar-btn" id="sidebar-btn" aria-label="Toggle navigation"><i className="mdi mdi-menu-open align-middle fs-17"></i></button>
                <button type="button" className="btn btn-icon top-icon sidebar-horizontal-btn d-none" aria-label="Toggle navigation"><i className="mdi mdi-menu align-middle fs-17"></i></button>
            </div>
            
            <div className="d-flex justify-content-between menu-sm px-4 ms-auto">
                <div className="d-flex align-items-center gap-2">
                    
                </div>
                <div className="d-flex align-items-center gap-3"> 
                    <form className="app-search d-none d-lg-block me-2">
                        <div className="position-relative">
                            <input type="text" className="form-control" placeholder="Search..."/>
                            <i data-eva="search-outline" className="align-middle"></i>
                        </div>
                    </form>
                    
                    <div className="d-inline-block activities">
                        <button type="button" aria-label="activities" className="btn btn-icon top-icon" data-bs-toggle="offcanvas" data-bs-target="#offcanvas-rightsidabar">
                            <i className="mdi mdi-table align-middle fs-17"></i>
                        </button>
                    </div>
                    <button type="button" className="btn btn-icon top-icon d-none d-md-block" id="light-dark-mode" aria-label="Toggle Light/Dark">
                        <i className="mdi mdi-brightness-7 align-middle"></i>
                        <i className="mdi mdi-white-balance-sunny align-middle"></i>
                    </button> 
                    <div className="dropdown d-inline-block">
                        <button type="button" className="btn btn-icon top-icon" id="page-header-notifications-dropdown" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Notifications">
                            <i className="mdi mdi-bell-ring-outline fs-17"></i>
                        </button>
                        <div className="dropdown-menu dropdown-menu-lg dropdown-menu-md dropdown-menu-end dropdown-menu-animated p-0 " aria-labelledby="page-header-notifications-dropdown">
                            <div className="p-4 border-bottom">
                                <div className="row align-items-center">
                                    <div className="col">
                                        <h6 className="m-0"> <i className="mdi mdi-bell-ring-outline me-1 fs-15"></i> Notifications </h6>
                                    </div>
                                    <div className="col-auto">
                                        <a href="#!" className="badge bg-info-subtle text-info"> 8+</a>
                                    </div>
                                </div>
                            </div>
                            <div data-simplebar  style={{ maxHeight: "230px" }}>
                                <a href="#!" className="text-reset notification-item">
                                    <div className="d-flex">
                                        <div className="avatar avatar-xs avatar-label-primary me-3">
                                            <span className="rounded fs-16">
                                                <i className="mdi mdi-file-document-outline"></i>
                                            </span>
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="mb-1">New report has been recived</h6>
                                            <p className="mb-0 fs-12 text-muted"><i className="mdi mdi-clock-outline"></i> 3 min ago</p>
                                        </div>
                                        <i className="mdi mdi-chevron-right align-middle ms-2"></i>
                                    </div>
                                </a>
                                <a href="#!" className="text-reset notification-item">
                                    <div className="d-flex">
                                        <div className="avatar avatar-xs avatar-label-success me-3">
                                            <span className="rounded fs-16">
                                                <i className="mdi mdi-cart-variant"></i>
                                            </span>
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="mb-1">Last order was completed</h6>
                                            <p className="mb-0 fs-12 text-muted"><i className="mdi mdi-clock-outline"></i> 1 hour ago</p>
                                        </div>
                                        <i className="mdi mdi-chevron-right align-middle ms-2"></i>
                                    </div>
                                </a>
                                <a href="#!" className="text-reset notification-item">
                                    <div className="d-flex">
                                        <div className="avatar avatar-xs avatar-label-danger me-3">
                                            <span className="rounded fs-16">
                                                <i className="mdi mdi-account-group"></i>
                                            </span>
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="mb-1">Completed meeting canceled</h6>
                                            <p className="mb-0 fs-12 text-muted"><i className="mdi mdi-clock-outline"></i> 5 hour ago</p>
                                        </div>
                                        <i className="mdi mdi-chevron-right align-middle ms-2"></i>
                                    </div>
                                </a>
                                <a href="#!" className="text-reset notification-item">
                                    <div className="d-flex">
                                        <div className="avatar avatar-xs avatar-label-warning me-3">
                                            <span className="rounded fs-16">
                                                <i className="mdi mdi-send-outline"></i>
                                            </span>
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="mb-1">New feedback received</h6>
                                            <p className="mb-0 fs-12 text-muted"><i className="mdi mdi-clock-outline"></i> 6 hour ago</p>
                                        </div>
                                        <i className="mdi mdi-chevron-right align-middle ms-2"></i>
                                    </div>
                                </a>
                                <a href="#!" className="text-reset notification-item">
                                    <div className="d-flex">
                                        <div className="avatar avatar-xs avatar-label-secondary me-3">
                                            <span className="rounded fs-16">
                                                <i className="mdi mdi-download-box"></i>
                                            </span>
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="mb-1">New update was available</h6>
                                            <p className="mb-0 fs-12 text-muted"><i className="mdi mdi-clock-outline"></i> 1 day ago</p>
                                        </div>
                                        <i className="mdi mdi-chevron-right align-middle ms-2"></i>
                                    </div>
                                </a>
                                <a href="#!" className="text-reset notification-item">
                                    <div className="d-flex">
                                        <div className="avatar avatar-xs avatar-label-info me-3">
                                            <span className="rounded fs-16">
                                                <i className="mdi mdi-hexagram-outline"></i>
                                            </span>
                                        </div>
                                        <div className="flex-1">
                                            <h6 className="mb-1">Your password was changed</h6>
                                            <p className="mb-0 fs-12 text-muted"><i className="mdi mdi-clock-outline"></i> 2 day ago</p>
                                        </div>
                                        <i className="mdi mdi-chevron-right align-middle ms-2"></i>
                                    </div>
                                </a>
                            </div>
                            <div className="p-2 border-top">
                                <div className="d-grid">
                                    <a className="btn btn-sm btn-link font-size-14 text-center" href="javascript:void(0)">
                                        <i className="mdi mdi-arrow-right-circle me-1"></i> View More..
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div> 
                    <div className="dropdown d-inline-block ps-3 ms-2 border-start admin-user-info">
                        <button type="button" aria-label="profile" className="btn btn-sm p-0" id="page-header-user-dropdown" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                            <span className="avatar avatar-xs p-1 d-inline-block">
                                <img src="assets/images/users/avatar-9.png" alt="Header Avatar" className="img-fluid"/>
                            </span>
                            <span className="d-none d-xl-inline-block ms-1 fw-semibold fs-14 admin-name">Charlie Stone</span>
                            <i className="mdi mdi-chevron-down align-middle fs-16 d-none d-xl-inline-block"></i>
                        </button>
                        <div className="dropdown-menu dropdown-menu-lg dropdown-menu-end dropdown-menu-animated overflow-hidden py-0">
                            <div className="card mb-0">
                                <div className="card-header">
                                    <div className="rich-list-item w-100 p-0">
                                        <div className="rich-list-prepend">
                                            <span className="rounded avatar-sm p-1 bg-body d-flex">
                                                <img src="assets/images/users/avatar-9.png" alt="Header Avatar" className="img-fluid"/>
                                            </span>
                                        </div>
                                        <div className="rich-list-content">
                                            <h3 className="rich-list-title fs-13 mb-1">Admin my herbal</h3>
                                            <span className="rich-list-subtitle">admin@myherbalbasket.com</span>
                                        </div>
                                        <div className="rich-list-append"><span className="badge badge-label-primary fs-6">6+</span></div>
                                    </div>
                                </div>
                                <div className="card-body p-0">
                                    <div className="grid-nav grid-nav-flush grid-nav-action grid-nav-no-rounded">
                                        <div className="grid-nav-row">
                                            <a href="pages-profile.html" className="grid-nav-item">
                                                <div className="grid-nav-icon"><i className="far fa-address-card"></i></div>
                                                <span className="grid-nav-content">Profile</span>
                                            </a>
                                            <a href="#!" className="grid-nav-item">
                                                <div className="grid-nav-icon"><i className="far fa-comments"></i></div>
                                                <span className="grid-nav-content">Messages</span>
                                            </a>
                                            <a href="pages-profile.html" className="grid-nav-item">
                                                <div className="grid-nav-icon"><i className="far fa-clone"></i></div>
                                                <span className="grid-nav-content">Activities</span>
                                            </a>
                                        </div>
                                        <div className="grid-nav-row">
                                            <a href="pages-profile.html" className="grid-nav-item">
                                                <div className="grid-nav-icon"><i className="far fa-calendar-check"></i></div>
                                                <span className="grid-nav-content">Tasks</span>
                                            </a>
                                            <a href="#!" className="grid-nav-item">
                                                <div className="grid-nav-icon"><i className="far fa-sticky-note"></i></div>
                                                <span className="grid-nav-content">Notes</span>
                                            </a>
                                            <a href="#!" className="grid-nav-item">
                                                <div className="grid-nav-icon"><i className="far fa-bell"></i></div>
                                                <span className="grid-nav-content">Notification</span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="card-footer card-footer-bordered rounded-0 border-top text-end">
                                    <button onClick={handleLogout} className="btn btn-label-danger">
                                    <span>Logout</span>
                                    </button>
                                    </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div> 
        </div>
    </header>
    <Leftmenu/>
</> 
  );
};

export default Header;
