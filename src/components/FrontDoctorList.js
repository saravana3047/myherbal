import React, { useEffect, useState  } from "react";
import { Link,useParams } from "react-router-dom"; 
import Header from "./Front/Header";
import Footer from "./Front/Footer"; 
import API_BASE_URL from "../Config";
import Pagination from "./Pagination";
import PriceRangePicker from "./PriceRangePicker";
import { v4 as uuidv4 } from "uuid";

const FrontDoctorList = () => {

  const [doctors, setDoctors] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [doctorcount, setDoctorCount] = useState([]);
  
  const [sortBy, setSortBy] = useState("");
  
  
   // Example
  
  const [lastPage, setLastPage] = useState(1); 
  const [totalPages, setTotalPages] = useState(0); 
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000);

  const fetchDoctors = async (page = 1,min=0,max=10000,sortby) => {
     
    const response = await fetch(
      `${API_BASE_URL}api/doctorFrontList?minPrice=${min}&maxPrice=${max}&sortby=${sortby}&page=${page}`
    );
  
    const json = await response.json();
  
    if (json.status) {
      const totalPages = Math.ceil(json.data.total / 10);
      setTotalPages(totalPages);
      setDoctorCount(json.data.total);
      setDoctors(json.data.data);
      setCurrentPage(json.data.current_page);
      setLastPage(json.data.last_page);
    }
  };
  
  useEffect(() => {
    fetchDoctors(1);
  }, []);

  
  let deviceId = localStorage.getItem("device_id");
  if (!deviceId) {
    deviceId = uuidv4();  // generates unique universal ID
    localStorage.setItem("device_id", deviceId);
  }

  const handleRangeChange = ([min, max]) => { 
    console.log("live", min, max);
  };

  const handleRangeAfter = ([min, max]) => { 
    console.log("final", min, max);
    setMinPrice(min);
    setMaxPrice(max)
    fetchDoctors(1,min,max,sortBy)
  };


   
  return (
    <>
       <Header  /> 

       
  <section className="py-xl-5 py-3">
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <nav 
            aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><a href="index.html">Home</a></li>
              <li className="breadcrumb-item active" aria-current="page">Doctor List</li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </section> 
  <section className="product-list section-padding pt-0 doctor-list">
    <div className="container-fluid px-lg-5">
      <div className="row product-listing-row">
        <div className="filter-web left-filter-blade sidebar-filter-block">
          <div className="sidebarfilter-menu full-border">
            <div className="sidebarfilter-menu-head">
              <div className="filter-heading"> Filters </div>
              <div className="filter-clear"> <a href="#">Clear All</a> </div>
            </div>
            <div className="accordion brand-line" id="accordionExample">
              <div className="accordion-item">
                <h2 className="accordion-header border-b-0">
                  <a className="accordion-button border-b-0" type="button" data-bs-toggle="collapse"
                    data-bs-target="#Category" aria-expanded="true" aria-controls="collapseOne">
                    Gender
                  </a>
                </h2>

               <div id="Category" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
              <div className="accordion-body accordion-scrollable pt-0">
                <div className="form-check form-check-inline d-flex align-items-center gap-3">
                  <input className="form-check-input" type="radio" name="gender" id="male"/>
                  <label className="form-check-label" for="male">
                    Male
                  </label>
                </div>

                <div className="form-check form-check-inline d-flex align-items-center gap-3">
                  <input className="form-check-input" type="radio" name="gender" id="female"/>
                  <label className="form-check-label" for="female">
                    Female
                  </label>
                </div>

              </div>
            </div>

              </div>
              <div className="accordion-item">
                <h2 className="accordion-header border-b-0">
                  <a className="accordion-button border-b-0" type="button" data-bs-toggle="collapse" data-bs-target="#brand"
                    aria-expanded="true" aria-controls="collapseOne">
                    Patient Stories
                  </a>
                </h2>

                <div id="brand" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-scrollable pt-0">
                    <div className="form-check form-check-inline d-flex align-items-center gap-3">
  <input className="form-check-input" type="radio" name="stories" id="stories10"/>
  <label className="form-check-label" for="stories10">
    10+ Patient Stories
  </label>
</div>

<div className="form-check form-check-inline d-flex align-items-center gap-3">
  <input className="form-check-input" type="radio" name="stories" id="stories30"/>
  <label className="form-check-label" for="stories30">
    30+ Patient Stories
  </label>
</div>

<div className="form-check age-parent-label d-flex align-items-center gap-3">
  <input className="form-check-input" type="radio" name="stories" id="stories100"/>
  <label className="form-check-label" for="stories100">
    100+ Patient Stories
  </label>
</div>

                  </div>
                </div>
              </div>
               <div className="accordion-item">
                <h2 className="accordion-header border-b-0">
                  <a className="accordion-button border-b-0" type="button" data-bs-toggle="collapse" data-bs-target="#brand"
                    aria-expanded="true" aria-controls="collapseOne">
                    Experience
                  </a>
                </h2>

                <div id="brand" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-scrollable pt-0">
                    <div className="form-check form-check-inline d-flex align-items-center gap-3">
  <input className="form-check-input" type="radio" name="experience" id="age5"/>
  <label className="form-check-label" for="age5">
    5+ Years of experience
  </label>
</div>

<div className="form-check form-check-inline d-flex align-items-center gap-3">
  <input className="form-check-input" type="radio" name="experience" id="age10"/>
  <label className="form-check-label" for="age10">
    10+ Years of experience
  </label>
</div>

<div className="form-check age-parent-label d-flex align-items-center gap-3">
  <input className="form-check-input" type="radio" name="experience" id="age15"/>
  <label className="form-check-label" for="age15">
    15+ Years of experience
  </label>
</div>

<div className="form-check age-parent-label d-flex align-items-center gap-3">
  <input className="form-check-input" type="radio" name="experience" id="age20"/>
  <label className="form-check-label" for="age20">
    20+ Years of experience
  </label>
</div>

                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <a className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#age"
                    aria-expanded="true" aria-controls="collapseOne">
                    Availability
                  </a>
                </h2>
                <div id="age" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-scrollable">
                   <div className="form-check form-check-inline d-flex align-items-center gap-3">
                    <input className="form-check-input  radio" type="radio" name="availability" id="avail4" value=""/>
                    <label className="form-check-label" for="avail4">
                      Available in next 4 hours
                    </label>
                  </div>

                  <div className="form-check form-check-inline d-flex align-items-center gap-3">
                    <input className="form-check-input  radio" type="radio" name="availability" id="availToday" value=""/>
                    <label className="form-check-label" for="availToday">
                      Available Today
                    </label>
                  </div>

                  <div className="form-check age-parent-label d-flex align-items-center gap-3">
                    <input className="form-check-input  radio" type="radio" name="availability" id="availTomorrow" value=""/>
                    <label className="form-check-label" for="availTomorrow">
                      Available Tomorrow
                    </label>
                  </div>

                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <a href="#" className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                    data-bs-target="#size" aria-expanded="false" aria-controls="size">
                    Consult type
                  </a>
                </h2>
                <div id="size" className="accordion-collapse collapse show" data-bs-parent="#size">
  <div className="accordion-body accordion-scrollable">
    <div className="form-check form-check-inline d-flex align-items-center gap-3">
      <input className="form-check-input" type="radio" name="consultType" id="videoConsult"/>
      <label className="form-check-label" for="videoConsult">
        Video consult
      </label>
    </div>
  </div>
</div>

              </div>
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <a className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#price"
                    aria-expanded="false" aria-controls="price">
                    Price Range
                  </a>
                </h2>
                <div id="price" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-scrollable">
                      <PriceRangePicker
                          min={0}
                          max={200000}
                          step={100}
                          initialMin={0}
                          initialMax={200000}
                          currency="₹"
                          onChange={handleRangeChange}
                          onAfterChange={handleRangeAfter}
                        />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="filter_options">
          <div className="row">
            <div className="col-12">
              <div className="sort_by_wrapper  pb-3">
                <div className="showing_items_count">
                  Showing {doctorcount}  results
                </div>
              </div>
              <div className="search_results d-flex justify-content-between mb-3">
                <div className="results_tab">
                  <h4>Doctor List</h4>
                </div>
                <div className="dropdown sort-dropdown d-lg-block d-none">
                   <select
                      className="form-select"
                      value={sortBy}
                      onChange={(e) => {
                        const value = e.target.value;
                        setSortBy(value);
 
                         fetchDoctors(1,minPrice,maxPrice,value);
                      }}
                    >
                      <option value="">Sort By</option>
                      <option value="latest">Latest</option>
                      <option value="az">Alphabetically, A–Z</option>
                      <option value="za">Alphabetically, Z–A</option> 
                      <option value="price_low_high">Price, low to high</option>
                      <option value="price_high_low">Price, high to low</option>
                    </select>
                </div>
              </div>
              <ul className="doctor-card">
                {doctors.length > 0 ? (
                  doctors.map((doctor) => (
                <li className="category-block"  key={doctor.id} >
                  <div className="category-card mt-0 mb-0">
                    <div>
                      <div className="flex-shrink-0">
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
                        <Link  key={doctor.slug} to={`views/${doctor.slug}`}>
                          <i className="fa-solid fa-chart-line"></i> 4138 Views
                        </Link>
                      </div>
                    </div>
                    <div className="d-flex flex-column">
                      <div className="d-flex align-items-center gap-2">
                        <h3 className="doctor-name">{doctor?.name}</h3>
                        <span className=" badge d-inline">{doctor?.status}</span>
                      </div>
                      <div className="verified">
                        <i className="fa-solid fa-circle-check"></i> Verified
                      </div>
                      <div className="doctor-location">
                        <div className="doctor-designation">{doctor?.department_title?.name}</div>
                        <div className="doctor-designation">{doctor?.experience}</div>
                        <div className="doctor-designation d-flex flex-wrap gap-2 align-items-center location"><a href="#"><i className="fa fa-location-dot mb-0"></i>Anna Nagar West,Chennai</a>
                            <a href="#">Shreya Medical Centre</a></div>
                      </div>
                      <div className="doctor-rating mb-2 d-flex">
                        <div className="stars">
                          <a href="#"><i className="fa-solid fa-star"></i></a>
                          <a href="#"><i className="fa-solid fa-star"></i></a>
                          <a href="#"><i className="fa-solid fa-star"></i></a>
                          <a href="#"><i className="fa-regular fa-star"></i></a>
                        </div>
                        <div className="score">(4.5/5)</div>
                      </div>
                      <div className="d-flex align-items-start flex-wrap gap-2">
                      <a href="#" className="btn btn-main btn-css-1 book-btn">
                       Book Clinic Visit 
                      </a>
                      <a href="#" className="btn btn-main btn-css-1 book-btn-1">
                        Contact Clinic
                      </a>
                      </div>
                        <div className="doctor-designation doctor-fees my-3">₹ {doctor?.videocall_price} Consultation fee at clinic</div>
                        <div className="doctor-designation doctor-fees"><i>No Booking Fee</i></div>
                    </div>
                      
                       <div className="content-section-1 mt-3 w-100 tab-section-1">
                          <p>Phone number</p>
                          <Link to={`tel:${doctor?.phone}`}>{doctor?.phone}</Link>
                      </div>

                  </div>

                   
                </li>
                 ))
                ) : (
                  <p>No Doctors found.</p>
                )}
               </ul>
            <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={fetchDoctors}
                  />

               
            </div>
            <div className="col-12">
              <div className="mobile_filters">
                <div className="mobile_filters_nav d-flex w-100">
                  <div className="mobile-filter w-100">
                    <div className="canvas-btn">
                      <a className="" data-bs-toggle="offcanvas" href="#offcanvasExample" role="button"
                        aria-controls="offcanvasExample"><i className="fa-solid fa-filter"></i> filters <span
                          id="age-filter-count-standalone">0</span></a>
                      <a className="" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasBottom"
                        aria-controls="offcanvasBottom"><i className="fa-solid fa-up-down"></i> filters <span
                          id="age-filter-count-standalone">0</span></a>
                    </div> 
                    <div className="offcanvas offcanvas-start" tabindex="-1" id="offcanvasExample"
                      aria-labelledby="offcanvasExampleLabel">
                      <div className="offcanvas-header">
                        <h5 className="offcanvas-title" id="offcanvasExampleLabel">Filters</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                      </div>
                      <div className="offcanvas-body">
                        <div className="accordion brand-line" id="accordionExample">
                          <div className="accordion-item">
                <h2 className="accordion-header border-b-0">
                  <a className="accordion-button border-b-0" type="button" data-bs-toggle="collapse"
                    data-bs-target="#Category" aria-expanded="true" aria-controls="collapseOne">
                    Gender
                  </a>
                </h2>

               <div id="Category" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
              <div className="accordion-body accordion-scrollable pt-0">
                <div className="form-check form-check-inline d-flex align-items-center gap-3">
                  <input className="form-check-input" type="radio" name="gender" id="male"/>
                  <label className="form-check-label" for="male">
                    Male
                  </label>
                </div>

                <div className="form-check form-check-inline d-flex align-items-center gap-3">
                  <input className="form-check-input" type="radio" name="gender" id="female"/>
                  <label className="form-check-label" for="female">
                    Female
                  </label>
                </div>

              </div>
            </div>

              </div>
              <div className="accordion-item">
                <h2 className="accordion-header border-b-0">
                  <a className="accordion-button border-b-0" type="button" data-bs-toggle="collapse" data-bs-target="#brand"
                    aria-expanded="true" aria-controls="collapseOne">
                    Patient Stories
                  </a>
                </h2>

                <div id="brand" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-scrollable pt-0">
                    <div className="form-check form-check-inline d-flex align-items-center gap-3">
  <input className="form-check-input" type="radio" name="stories" id="stories10"/>
  <label className="form-check-label" for="stories10">
    10+ Patient Stories
  </label>
</div>

<div className="form-check form-check-inline d-flex align-items-center gap-3">
  <input className="form-check-input" type="radio" name="stories" id="stories30"/>
  <label className="form-check-label" for="stories30">
    30+ Patient Stories
  </label>
</div>

<div className="form-check age-parent-label d-flex align-items-center gap-3">
  <input className="form-check-input" type="radio" name="stories" id="stories100"/>
  <label className="form-check-label" for="stories100">
    100+ Patient Stories
  </label>
</div>

                  </div>
                </div>
              </div>
               <div className="accordion-item">
                <h2 className="accordion-header border-b-0">
                  <a className="accordion-button border-b-0" type="button" data-bs-toggle="collapse" data-bs-target="#brand"
                    aria-expanded="true" aria-controls="collapseOne">
                    Experience
                  </a>
                </h2>

                <div id="brand" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-scrollable pt-0">
                    <div className="form-check form-check-inline d-flex align-items-center gap-3">
  <input className="form-check-input" type="radio" name="experience" id="age5"/>
  <label className="form-check-label" for="age5">
    5+ Years of experience
  </label>
</div>

<div className="form-check form-check-inline d-flex align-items-center gap-3">
  <input className="form-check-input" type="radio" name="experience" id="age10"/>
  <label className="form-check-label" for="age10">
    10+ Years of experience
  </label>
</div>

<div className="form-check age-parent-label d-flex align-items-center gap-3">
  <input className="form-check-input" type="radio" name="experience" id="age15"/>
  <label className="form-check-label" for="age15">
    15+ Years of experience
  </label>
</div>

<div className="form-check age-parent-label d-flex align-items-center gap-3">
  <input className="form-check-input" type="radio" name="experience" id="age20"/>
  <label className="form-check-label" for="age20">
    20+ Years of experience
  </label>
</div>

                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <a className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#age"
                    aria-expanded="true" aria-controls="collapseOne">
                    Availability
                  </a>
                </h2>
                <div id="age" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-scrollable">
                   <div className="form-check form-check-inline d-flex align-items-center gap-3">
                    <input className="form-check-input  radio" type="radio" name="availability" id="avail4" value=""/>
                    <label className="form-check-label" for="avail4">
                      Available in next 4 hours
                    </label>
                  </div>

                  <div className="form-check form-check-inline d-flex align-items-center gap-3">
                    <input className="form-check-input  radio" type="radio" name="availability" id="availToday" value=""/>
                    <label className="form-check-label" for="availToday">
                      Available Today
                    </label>
                  </div>

                  <div className="form-check age-parent-label d-flex align-items-center gap-3">
                    <input className="form-check-input  radio" type="radio" name="availability" id="availTomorrow" value=""/>
                    <label className="form-check-label" for="availTomorrow">
                      Available Tomorrow
                    </label>
                  </div>

                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <a href="#" className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                    data-bs-target="#size" aria-expanded="false" aria-controls="size">
                    Consult type
                  </a>
                </h2>
                <div id="size" className="accordion-collapse collapse show" data-bs-parent="#size">
  <div className="accordion-body accordion-scrollable">
    <div className="form-check form-check-inline d-flex align-items-center gap-3">
      <input className="form-check-input" type="radio" name="consultType" id="videoConsult"/>
      <label className="form-check-label" for="videoConsult">
        Video consult
      </label>
    </div>
  </div>
</div>

              </div>
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <a className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#price"
                    aria-expanded="false" aria-controls="price">
                    Price Range
                  </a>
                </h2>
                <div id="price" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-scrollable">
                    <div className="slider">
                      <div className="progress"></div>
                    </div>
                    <div className="range-input">
                      <input type="range" className="range-min" min="0" max="10000" value="2500" step="100"/>
                      <input type="range" className="range-max" min="0" max="10000" value="7500" step="100"/>
                    </div>
                    <div className="price-input">
                      <div className="field">
                        <input type="number" className="input-min" value="2500"/>
                      </div>
                      <div className="field">
                        <input type="number" className="input-max text-end" value="7500"/>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
                        </div>
                      </div>
                      <div className="sidebarfilter_menu_footer offcanvas-footer">
                        <button className="btn btn_cancel" type="button">Reset</button>
                        <button className="btn btn_apply" data-bs-dismiss="offcanvas" type="submit">Apply</button>
                      </div>
                    </div>
					


                    <div className="offcanvas offcanvas-bottom mobile-bottom" tabindex="-1" id="offcanvasBottom"
                      aria-labelledby="offcanvasBottomLabel">
                      <div className="offcanvas-header">
                        <h5 className="offcanvas-title" id="offcanvasBottomLabel">Sort by</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                      </div>
                      <div className="offcanvas-body small">
                        <div className="sort_by_list ps-3 pt-2">
                          <div className="form-check mb-3">
                            <input className="sort-by form-check-input" type="radio" name="flexRadioDefault"
                              data-bs-dismiss="offcanvas" id="flexRadioDefault-1"
                              data-sort-column-by="associate_created_at" data-order-by="desc"/> <label
                              className="form-check-label" for="flexRadioDefault-1"> Latest </label>
                          </div>
                          <div className="form-check mb-3">
                            <input className="sort-by form-check-input" type="radio" name="flexRadioDefault"
                              data-bs-dismiss="offcanvas" id="flexRadioDefault-2" data-sort-column-by="name"
                              data-order-by="asc"/> <label className="form-check-label" for="flexRadioDefault-2">
                              Alphabetically, A-Z </label>
                          </div>
                          <div className="form-check mb-3">
                            <input className="sort-by form-check-input" type="radio" name="flexRadioDefault"
                              data-bs-dismiss="offcanvas" id="flexRadioDefault-3" data-sort-column-by="name"
                              data-order-by="desc"/> <label className="form-check-label" for="flexRadioDefault-3">
                              Alphabetically, Z-A </label>
                          </div>
                          <div className="form-check mb-3">
                            <input className="sort-by form-check-input" type="radio" name="flexRadioDefault"
                              data-bs-dismiss="offcanvas" id="flexRadioDefault-4" data-sort-column-by="updated_at"
                              data-order-by="desc"/> <label className="form-check-label" for="flexRadioDefault-4"> Best
                              Selling </label>
                          </div>
                          <div className="form-check mb-3">
                            <input className="sort-by form-check-input" type="radio" name="flexRadioDefault"
                              data-bs-dismiss="offcanvas" id="flexRadioDefault-5" data-sort-column-by="price"
                              data-order-by="asc"/> <label className="form-check-label" for="flexRadioDefault-5"> Price, low
                              to high </label>
                          </div>
                          <div className="form-check mb-3">
                            <input className="sort-by form-check-input" type="radio" name="flexRadioDefault"
                              data-bs-dismiss="offcanvas" id="flexRadioDefault-6" data-sort-column-by="price"
                              data-order-by="desc"/> <label className="form-check-label" for="flexRadioDefault-6"> Price,
                              high to low </label>
                          </div>
                        </div>
                      </div>
                    </div>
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

export default FrontDoctorList;
