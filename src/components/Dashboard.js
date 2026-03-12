import React, { useEffect, useState,useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer'; 
import API_BASE_URL from "../Config"; 
import { CiHome } from "react-icons/ci";
import { IoIosTrendingUp } from "react-icons/io";
import { IoIosTrendingDown } from "react-icons/io";
import { IoMdRemove } from "react-icons/io";
import { FaShoppingCart } from "react-icons/fa";
import { CiCreditCard1 } from "react-icons/ci"; 
import { FaPeopleGroup } from "react-icons/fa6"; 
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";



const Home = () => {  
  const [loading, setLoading] = useState(false);
  const [chartData, setChartData] = useState([]);
  const [dashboardData, setDashboardData] = useState([]);
  
  const token = localStorage.getItem("authToken");
  
 const fetchDashboardData = useCallback(() => {
  setLoading(true);
  fetch(`${API_BASE_URL}api/dashboardData`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.status) {
        setDashboardData(data);
      } else {
        setDashboardData([]);
      }
    })
    .catch((err) => console.error("Error fetching:", err))
    .finally(() => setLoading(false));
}, [ token]); // dependencies here
  useEffect(() => {
    fetchDashboardData();
  }, []);

   

   const fetchSalesData = () => {
    fetch(`${API_BASE_URL}api/salesSummaryGraph`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setChartData(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching graph data:", error);
        setLoading(false);
      });
  };
  useEffect(() => {
    fetchSalesData();
  }, []);
  return ( 
    <>   
    <div id="layout-wrapper">
        <Header /> 
        {loading &&  <div className="overlay"><div className="spinner "></div></div>} 

        <div className="main-content">

        <div className="page-content">
            <div className="container-fluid">
 
                <div className="row">
                    <div className="col-12">
                        <div className="page-title-box d-flex align-items-center justify-content-between">
                            <h4 className="mb-sm-0">Ecommerce</h4>
                            <nav aria-label="breadcrumb" className="page-title-right">
                                <ol className="breadcrumb border-0">
                                    <li className="breadcrumb-item">
                                        <a href="#!">
                                            <CiHome />
                                            <span className="visually-hidden">Home</span>
                                        </a>
                                    </li>
                                    <li className="breadcrumb-item"><a href="#!">Dashboard</a></li>
                                    <li className="breadcrumb-item active" aria-current="page">Ecommerce</li>
                                </ol>
                            </nav>
                        </div>
                    </div>
                </div> 
                <div className="row">
                    <div className="col-xl-8 col-xxl-9">
                        <div className="row">
                            <div className="col-xxl-5">
                                <div className="card overflow-hidden card-h-100">
                                    <div className="card-body d-flex flex-column h-100 justify-content-between">
                                        <div>
                                            <h4 className="fw-medium mb-4">Welcome Back, Admin!</h4>
                                            <p className="mb-6 text-muted fs-14 lh-base max-w-96">Here’s a quick look at your store’s performance today.Stay on top of your sales, orders, and customers.</p>
                                        </div>
                                        <div>
                                            <h3 className="fw-normal mb-2">₹{dashboardData.total_sales}</h3>
                                            <p className="text-muted fs-14 mb-6">Monthly Sales <span className="text-success me-1">
                                                {dashboardData.sales_status === "Increase" ? (
                                                    <IoIosTrendingUp className="size-4 me-1 text-success" />
                                                ) : dashboardData.sales_status === "Decrease" ? (
                                                    <IoIosTrendingDown className="size-4 me-1 text-danger" />
                                                ) : (
                                                    <IoMdRemove className="size-4 me-1 text-secondary" />
                                                )}{dashboardData.sales_change_percentage}%</span></p>
                                                <Link to="/orderlist" className="btn btn-primary">
                                                View Reports
                                                </Link>     
                                        </div>
                                        <img src="assets/images/dashboard/ecommerce/welcome.png" alt="Welcome" className="img-fluid position-absolute z-2 welcome-vector" />
                                        <div className="position-absolute h-44 w-44 bg-primary me-16 bottom-0 end-0 rounded-circle blury-effect"></div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xxl-7">
                                <div className="card">
                                    <div className="card-header">
                                        <h5 className="card-title">Sales Summary</h5>
                                        <div className="dropdown">
                                            <a href="#!" className="text-muted dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false" aria-label="more">Monthly</a>
                                            <ul className="dropdown-menu dropdown-menu-animated dropdown-menu-end">
                                                <li><a className="dropdown-item" href="#!">Weekly</a></li>
                                                <li><a className="dropdown-item" href="#!">Monthly</a></li>
                                                <li><a className="dropdown-item" href="#!">Yearly</a></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="card-body">
                                          <div style={{ width: "100%", height: 350 }}>
                                            <ResponsiveContainer>
                                                <LineChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
                                                <CartesianGrid strokeDasharray="3 3" />
                                                <XAxis dataKey="month" />
                                                <YAxis />
                                                <Tooltip />
                                                <Line type="monotone" dataKey="total" stroke="#4f46e5" strokeWidth={3} />
                                                </LineChart>
                                            </ResponsiveContainer>
                                            </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6 col-xxl-3">
                                <div className="card shadow-sm border-0">
                                    <div className="card-body">
                                        <div className="d-flex align-items-start justify-content-between mb-6">
                                            <div>
                                                <h6 className="mb-3">Total Sales</h6>
                                                <p className="text-muted mb-0"><span className="text-success me-1">
                                                    {dashboardData.sales_status === "Increase" ? (
                                                    <IoIosTrendingUp className="size-4 me-1 text-success" />
                                                ) : dashboardData.sales_status === "Decrease" ? (
                                                    <IoIosTrendingDown className="size-4 me-1 text-danger" />
                                                ) : (
                                                    <IoMdRemove className="size-4 me-1 text-secondary" />
                                                )}{dashboardData.sales_change_percentage}%</span> vs last month</p>
                                            </div>
                                            <div className="position-relative d-inline-block avatar-progress progress-75">
                                                <svg className="position-absolute top-0 start-0 progress-svg">
                                                    <circle className="progress-bg"></circle>
                                                    <circle className="progress-circle stroke-info"></circle>
                                                </svg>
                                                <div className="avatar size-11 avatar-label-info avatar-circle">
                                                    <FaShoppingCart />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <h4 className="mb-0 fw-medium"> ₹{dashboardData.total_sales} <span className="small fw-normal text-muted">/Monthly</span></h4> 
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6 col-xxl-3">
                                <div className="card shadow-sm border-0">
                                    <div className="card-body">
                                        <div className="d-flex align-items-start justify-content-between mb-6">
                                            <div>
                                                <h6 className="mb-3">Revenue</h6>
                                                <p className="text-muted mb-0"><span className="text-success me-1">{dashboardData.revenue_status === "Increase" ? (
                                                    <IoIosTrendingUp className="size-4 me-1 text-success" />
                                                ) : dashboardData.revenue_status === "Decrease" ? (
                                                    <IoIosTrendingDown className="size-4 me-1 text-danger" />
                                                ) : (
                                                    <IoMdRemove className="size-4 me-1 text-secondary" />
                                                )}{dashboardData.revenue_change_percentage}%</span> vs last month</p>
                                            </div>
                                            <div className="position-relative d-inline-block avatar-progress progress-80">
                                                <svg className="position-absolute top-0 start-0 progress-svg">
                                                    <circle className="progress-bg"></circle>
                                                    <circle className="progress-circle stroke-success"></circle>
                                                </svg>
                                                <div className="avatar size-11 avatar-label-success avatar-circle">
                                                    <CiCreditCard1 />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <h4 className="mb-0 fw-medium">₹{dashboardData.total_revenue} <span className="small fw-normal text-muted">/Monthly</span></h4> 
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6 col-xxl-3">
                                <div className="card shadow-sm border-0">
                                    <div className="card-body">
                                        <div className="d-flex align-items-start justify-content-between mb-6">
                                            <div>
                                                <h6 className="mb-3">Total Orders</h6>
                                                <p className="text-muted mb-0"><span className="text-danger me-1">
                                                   {dashboardData.orders_status === "Increase" ? (
                                                    <IoIosTrendingUp className="size-4 me-1 text-success" />
                                                ) : dashboardData.orders_status === "Decrease" ? (
                                                    <IoIosTrendingDown className="size-4 me-1 text-danger" />
                                                ) : (
                                                    <IoMdRemove className="size-4 me-1 text-secondary" />
                                                )}{dashboardData.orders_change_percentage}%</span> vs last month</p>
                                            </div>
                                            <div className="position-relative d-inline-block avatar-progress progress-60">
                                                <svg className="position-absolute top-0 start-0 progress-svg">
                                                    <circle className="progress-bg"></circle>
                                                    <circle className="progress-circle stroke-warning"></circle>
                                                </svg>
                                                <div className="avatar size-11 avatar-label-warning avatar-circle">
                                                    <FaShoppingCart />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <h4 className="mb-0 fw-medium">₹{dashboardData.total_orders} <span className="small fw-normal text-muted">/Monthly</span></h4>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6 col-xxl-3">
                                <div className="card shadow-sm border-0">
                                    <div className="card-body">
                                        <div className="d-flex align-items-start justify-content-between mb-6">
                                            <div>
                                                <h6 className="mb-3">New Customers</h6>
                                                <p className="text-muted mb-0"><span className="text-success me-1"> {dashboardData.new_users_status === "Increase" ? (
                                                    <IoIosTrendingUp className="size-4 me-1 text-success" />
                                                ) : dashboardData.new_users_status === "Decrease" ? (
                                                    <IoIosTrendingDown className="size-4 me-1 text-danger" />
                                                ) : (
                                                    <IoMdRemove className="size-4 me-1 text-secondary" />
                                                )}{dashboardData.new_users_change_percentage}%</span> vs last week</p>
                                            </div>
                                            <div className="position-relative d-inline-block avatar-progress progress-66">
                                                <svg className="position-absolute top-0 start-0 progress-svg">
                                                    <circle className="progress-bg"></circle>
                                                    <circle className="progress-circle stroke-danger"></circle>
                                                </svg>
                                                <div className="avatar size-11 avatar-label-danger avatar-circle">

                                                    <FaPeopleGroup />

                                                </div>
                                            </div>
                                        </div>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <h4 className="mb-0 fw-medium">{dashboardData.new_users} <span className="small fw-normal text-muted">/weekly</span></h4>
                                        </div>
                                    </div>
                                </div>
                            </div> 
                            
                        </div>
                    </div>
                    <div className="col-xl-4 col-xxl-3">
                        <div className="card sticky-top">
                            <div className="card-body">
                                <div className="mb-5">
                                    <h5 className="card-title mb-2">Platforms :</h5>
                                    
                                </div>
                                <div className="mb-8">
                                    <h5 className="card-title mb-4">Order Statistics :</h5>
                                    <div className="d-flex align-items-start justify-content-between mb-5">
                                        <div>
                                            <h5 className="fw-medium mb-1">₹{dashboardData.total_sales}</h5>
                                            <p className="text-muted mb-0">Monthly Earnings</p>
                                        </div>
                                        <span className="text-muted">{dashboardData.sales_status === "Increase" ? (
                                                    <IoIosTrendingUp className="size-4 me-1 text-success" />
                                                ) : dashboardData.sales_status === "Decrease" ? (
                                                    <IoIosTrendingDown className="size-4 me-1 text-danger" />
                                                ) : (
                                                    <IoMdRemove className="size-4 me-1 text-secondary" />
                                                )}{dashboardData.sales_change_percentage}% {dashboardData.sales_status}</span>
                                    </div>
                                    <div id="orderStatistics" data-colors='["var(--bs-primary)"]' className="apex-charts" dir="ltr"></div>
                                </div> 
                            </div>
                        </div>
                    </div>
                </div>
                
            </div>
        </div> 
        <Footer />
        
          <div className="progress-wrap" id="progress-scroll">
            <svg className="progress-circle" width="100%" height="100%" viewBox="-1 -1 102 102">
              <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
            </svg>
          </div> 
    </div>

        
    </div>
    </>
  );
};

export default Home;
