import React, { useEffect,useState  } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AiOutlineDashboard } from "react-icons/ai";
import { MdFormatListBulleted } from "react-icons/md";
import { FaCartArrowDown } from "react-icons/fa";
import { IoCall } from "react-icons/io5";

const Leftmenu = () => {
    const location = useLocation(); 
    const [configId, setConfigId] = useState(null);
    const [company, setCompanyId] = useState(null); 
    useEffect(() => {
        if(localStorage.getItem('config_id')!=null){
            setConfigId(localStorage.getItem('config_id')); 
        }
        setCompanyId(localStorage.getItem('company_name')); 
    }, []); 
    return (
     <div className="sidebar-left">
    
        <div className="sidebar-slide h-100" data-simplebar>
     
            <div id="sidebar-menu"> 
                <ul className="left-menu list-unstyled" id="side-menu">
                    <li>
                        <Link to="/dashboard" className={`nav-item nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}>
                            <AiOutlineDashboard />
                            <span>Dashboard</span>
                    </Link> 
                    </li>
                    <li className="menu-title">Master</li>
                    <li>
                        <Link to="/category" className={`nav-item nav-link ${location.pathname === '/category' ? 'active' : ''}`}>
                        <MdFormatListBulleted />
                            <span>Category</span>
                        </Link>
                    </li>
                    <li>
                        <Link to="/subcategory" className={`nav-item nav-link ${location.pathname === '/subcategory' ? 'active' : ''}`}>
                        <MdFormatListBulleted />
                            <span>Sub Category</span>
                        </Link>
                    </li>
                    <li>
                        <Link to="/brand" className={`nav-item nav-link ${location.pathname === '/brand' ? 'active' : ''}`}>
                        <MdFormatListBulleted />
                            <span>Brand</span>
                        </Link>
                    </li>
                    <li>
                        <Link to="/model" className={`nav-item nav-link ${location.pathname === '/model' ? 'active' : ''}`}>
                        <MdFormatListBulleted />
                            <span>Model</span>
                        </Link>
                    </li>
                     <li>
                        <Link to="/medicinetype" className={`nav-item nav-link ${location.pathname === '/model' ? 'active' : ''}`}>
                        <MdFormatListBulleted />
                            <span>Medicine Type</span>
                        </Link>
                    </li>
                    <li>
                        <Link to="/banner" className={`nav-item nav-link ${location.pathname === '/banner' ? 'active' : ''}`}>
                        <MdFormatListBulleted />
                            <span>Banner</span>
                        </Link>
                    </li>
                    <li>
                        <Link to="/product" className={`nav-item nav-link ${location.pathname === '/product' ? 'active' : ''}`}>
                        <MdFormatListBulleted />
                            <span>Product</span>
                        </Link>
                    </li>
                     <li>
                        <Link to="/orderlist" className={`nav-item nav-link ${location.pathname === '/orderlist' ? 'active' : ''}`}>
                        <FaCartArrowDown />
                            <span>Order List</span>
                        </Link>
                    </li>

                    <li>
                        <Link to="/department" className={`nav-item nav-link ${location.pathname === '/department' ? 'active' : ''}`}>
                        <MdFormatListBulleted />
                            <span>Doctor Department</span>
                        </Link>
                    </li>
                    <li>
                        <Link to="/specialization" className={`nav-item nav-link ${location.pathname === '/specialization' ? 'active' : ''}`}>
                        <MdFormatListBulleted />
                            <span>Doctor Specialization</span>
                        </Link>
                    </li>
                    <li>
                        <Link to="/clinic" className={`nav-item nav-link ${location.pathname === '/clinic' ? 'active' : ''}`}>
                        <MdFormatListBulleted />
                            <span>Clinic</span>
                        </Link>
                    </li>
                     <li>
                        <Link to="/doctor" className={`nav-item nav-link ${location.pathname === '/doctor' ? 'active' : ''}`}>
                        <MdFormatListBulleted />    
                            <span>Doctor</span>
                        </Link>
                    </li>
                     <li>
                        <Link to="/doctor-bookings" className={`nav-item nav-link ${location.pathname === '/doctor-bookings' ? 'active' : ''}`}>
                        <MdFormatListBulleted />    
                            <span>Doctor Bookings</span>
                        </Link>
                    </li>

                    
                     
                    <li>
                        <a href="pages-contact.html"><IoCall /> <span>Contact</span></a>
                    </li>
                </ul>
            </div> 
        </div>
    </div>
   
    );
};

export default Leftmenu;
