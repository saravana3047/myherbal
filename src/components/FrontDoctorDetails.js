import React, { useEffect, useState  } from "react";
import { Link,useParams ,useNavigate } from "react-router-dom"; 
import Header from "./Front/Header";
import Footer from "./Front/Footer"; 
import API_BASE_URL from "../Config";
import { v4 as uuidv4 } from "uuid";
import parse from "html-react-parser";
import DOMPurify from "dompurify";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Thumbs } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";

   
import { toast } from "react-toastify";

 

const FrontDoctorDetails = () => {
  
  const navigate = useNavigate();
   const { slug } = useParams();
  const [doctor, setDoctor] = useState(null);  
  const [imagesSwip, setImages] = useState(null);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
   const [doctorAvialablity, setDoctorAvialablity] = useState(null);  
 const [selectedSlot, setSelectedSlot] = useState(null);
const [slots, setSlots] = useState({
  morning: [],
  afternoon: [],
  evening: []
});
const [activeDate, setActiveDate] = useState("");

 const getNextDays = () => {
  const days = [];

  for (let i = 0; i < 4; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);

    const formattedDate = date.toISOString().split("T")[0];

    let label = date.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short"
    });

    if (i === 0) label = "Today";
    if (i === 1) label = "Tomorrow";

    days.push({
      label,
      date: formattedDate
    });
  }

  return days;
};
 
const handleSlotClick = (slot) => {
  if (!slot.available) return;
  setSelectedSlot(slot.time + slot.AM_PM);
};

const days = getNextDays();

  const fetchDoctor = async (slug) => {
  const response = await fetch(`${API_BASE_URL}api/doctor/${slug}`);
  const json = await response.json();
  if (json.status) { 
    setDoctor(json.data);  
    const images = json.data.images ? json.data.images.split(",") : [];
    setImages(images); 
  }
};

const fetchDoctorAvailability = async (slug,date) => {
  try {
    const response = await fetch(`${API_BASE_URL}api/doctorAvailability/${slug}?date=${date}`);
    const json = await response.json();
      setDoctorAvialablity(json); 
      setSlots(json.slots); 
  } catch (error) {
    console.error("Error fetching doctor availability:", error);
  }
};

const handleDateClick = (date) => {
  setActiveDate(date);
  fetchDoctorAvailability(slug, date);
};

useEffect(() => {
  fetchDoctor(slug);
  const today = new Date().toISOString().split("T")[0];
  setActiveDate(today);
  fetchDoctorAvailability(slug, today);
}, [slug]);
  

const handleCallNow = () => {

  if (!selectedSlot) {
    toast.error(" Please select a slot");
    return;
  }

  navigate("/doctor-booking", {
    state: {
      doctor_id: doctor.id,
      doctor_slug:doctor.slug,
      booking_date: activeDate,
      booking_time: selectedSlot
    }
  });
};

  let deviceId = localStorage.getItem("device_id");
  if (!deviceId) {
    deviceId = uuidv4();  // generates unique universal ID
    localStorage.setItem("device_id", deviceId);
  }
  
  return (
    <>
       <Header  />
      
           <section class="py-xl-5 py-3">
    <div className="container">
      <div className="row">
        <div className="col-12">
          <nav
             
            aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><a href="index.html">Home</a></li>
              <li className="breadcrumb-item active" aria-current="page">Doctor Detail</li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </section> 
  <section className="doctor-detail pb-3">
    <div className="container">
      <div className="row">
        <div className="filter_options">
          <div className="row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-6 col-xl-6 col-xl-6">
              <div className="p-3 bg-body-tertiary rounded border mb-3">
                <div className="doctor-detail-card">
                  <div className="doctor-img-detail">
                     <img
                        src={
                          doctor?.images?.length
                            ? `${API_BASE_URL}public/doctorimages/${doctor.images.split(",")[0]}`
                            : `${API_BASE_URL}public/noimage.jpg`
                        }
                        alt={doctor?.name || "Doctor"}
                      />
                  </div>
                  <div className="d-flex flex-column">
                    <div className="d-flex align-items-center gap-2">
                      <h3 className="doctor-name">{doctor?.name}</h3> 
                    </div>
                    <div className="doctor-location">
                      <div className="doctor-designation">{doctor?.department_title?.name}</div>
                      <div className="doctor-designation">{doctor?.experience}</div>
                    </div>
                    <div className="verified">
                      <i className="fa-solid fa-circle-check"></i> Verified
                    </div>
                    <span className="mb-2 d-inline">{doctor?.name} <button
                        className="show-more-button border-0 bg-transparent">Showmore</button></span>
                    <p className="text-color line-height">Specialization: {doctor?.specializations}
                      Experience: {doctor?.experience}</p>
                    <p className="fz-14">
                     <div
                                  dangerouslySetInnerHTML={{
                                    __html: doctor?.description,
                                  }}
                                />
                    </p>
                     
                  </div>
                </div>
              </div>
              <div
                className="col-12 col-sm-12 col-md-12 col-lg-6 col-xl-6 col-xl-6 tab-section-1 d-md-block d-lg-none mb-3">
                <ul className="nav nav-tabs radio-list" id="myTab" role="tablist"> 
                  <li className="nav-item" role="presentation">
                    <label className="nav-link active d-flex align-items-center gap-2" id="home-tab" data-bs-toggle="tab"
                      data-bs-target="#home-tab-pane" role="tab">
                      <input className="form-check-input mt-0" type="radio" name="exampleRadios" id="exampleRadios1"
                        checked/>
                      <span className="form-check-label">
                        Clinic Visit
                      </span>
                    </label>
                  </li> 
                  <li className="nav-item" role="presentation">
                    <label className="nav-link d-flex align-items-center gap-2" id="profile-tab" data-bs-toggle="tab"
                      data-bs-target="#profile-tab-pane" role="tab">
                      <input className="form-check-input mt-0" type="radio" name="exampleRadios" id="exampleRadios2"/>
                      <span className="form-check-label">
                        Video Consult
                      </span>
                    </label>
                  </li>
                </ul>
                <div className="tab-content" id="myTabContent">
                  <div className="tab-pane fade show active" id="home-tab-pane" role="tabpanel">
                    <div className="appointment-card"> 
                      <div className="appointment-header">
                        <div className="left">
                          <div className="icon">
                            <i className="fa-regular fa-house"></i>
                          </div>
                          <span className="title">Clinic Appointment</span>
                        </div>
                        <div className="fee">₹ {doctor?.consult_price} fee</div>
                      </div> 
                      <div className="appointment-body">
                        <h4>{doctor?.clinics}</h4>
                        <div className="rating">
                          <span>5 ★</span>
                          <span>₹ {doctor?.consult_price}</span>
                          <a href="#">Verified details</a>
                        </div>
                        <p className="location">{doctor?.address}</p>
                      </div> 
                      <div className="content-section mt-3 w-100 tab-section-1 p-3">
                        <nav>
                          <div className="nav nav-tabs w-100 slot-tabs" id="slot-tab" role="tablist">
                            <button className="nav-link active" id="nav-home-tab" data-bs-toggle="tab"
                              data-bs-target="#nav-home" type="button" role="tab" aria-controls="nav-home"
                              aria-selected="true">Today
                              <p>5 slots Available</p>
                            </button>
                            <button className="nav-link" id="nav-profile-tab" data-bs-toggle="tab"
                              data-bs-target="#nav-profile" type="button" role="tab" aria-controls="nav-profile"
                              aria-selected="false">Tomorrow
                              <p>5 slots Available</p>
                            </button>
                            <button className="nav-link" id="nav-contact-tab" data-bs-toggle="tab"
                              data-bs-target="#nav-contact" type="button" role="tab" aria-controls="nav-contact"
                              aria-selected="false">Thu, 5 Feb
                              <p>5 slots Available</p>
                            </button>
                            <button className="nav-link" id="nav-disabled-tab" data-bs-toggle="tab"
                              data-bs-target="#nav-disabled" type="button" role="tab" aria-controls="nav-disabled"
                              aria-selected="false">Thu, 6 Feb
                              <p>5 slots Available</p>
                            </button>
                          </div>
                        </nav>
                        
                      </div>
 
                      <div className="no-slot">
                        <img src="calendar.png" alt=""/>
                        <p>No slots available for today</p>
                        <div className="d-flex gap-2 flex-wrap flex-md-nowrap">
                          <button className="btn btn-main btn-css-1 d-flex w-100 align-items-center justify-content-center">
                            Next availability on Mon, 16 Feb
                          </button>

                          <button className="btn btn-main btn-css-1 d-flex w-100 align-items-center justify-content-center">
                            <i className="bi bi-telephone"></i> Call Now
                          </button>
                        </div>

                      </div>

                    </div>

                  </div>

                  <div className="tab-pane fade" id="profile-tab-pane" role="tabpanel">
                    <div className="appointment-card"> 
                      <div className="appointment-header">
                        <div className="left">
                          <div className="icon">
                            <i className="fa-solid fa-video"></i>
                          </div>
                          <span className="title">Video Consultation</span>
                        </div>
                        <div className="fee">₹ {doctor?.videocall_price}  fee</div>
                      </div> 
                      <div className="appointment-body">
                        <h4>{doctor?.clinics}</h4>
                        <div className="rating">
                          <span>5 ★</span>
                          <span>₹ {doctor?.videocall_price}</span>
                          <a href="#">Verified details</a>
                        </div>
                        <p className="location">{doctor?.address}</p>
                      </div> 
                      <div className="content-section mt-3 w-100 tab-section-1 p-3">
                        <nav>
                          <div className="nav nav-tabs w-100 slot-tabs" id="slot-tab" role="tablist">
                            <button className="nav-link active" id="nav-home-tab" data-bs-toggle="tab"
                              data-bs-target="#nav-home" type="button" role="tab" aria-controls="nav-home"
                              aria-selected="true">Today
                              <p>5 slots Available</p>
                            </button>
                            <button className="nav-link" id="nav-profile-tab" data-bs-toggle="tab"
                              data-bs-target="#nav-profile" type="button" role="tab" aria-controls="nav-profile"
                              aria-selected="false">Tomorrow
                              <p>5 slots Available</p>
                            </button>
                            <button className="nav-link" id="nav-contact-tab" data-bs-toggle="tab"
                              data-bs-target="#nav-contact" type="button" role="tab" aria-controls="nav-contact"
                              aria-selected="false">Thu, 5 Feb
                              <p>5 slots Available</p>
                            </button>
                            <button className="nav-link" id="nav-disabled-tab" data-bs-toggle="tab"
                              data-bs-target="#nav-disabled" type="button" role="tab" aria-controls="nav-disabled"
                              aria-selected="false">Thu, 6 Feb
                              <p>5 slots Available</p>
                            </button>
                          </div>
                        </nav>
                         
                      </div>

                      <div className="no-slot">
                        <img src="calendar.png" alt=""/>
                        <p>No slots available for today</p>

                        <button className="btn btn-main btn-css-1 book-btn">
                          Next availability on Mon, 16 Feb
                        </button>

                        <button className="btn btn-main btn-css-1 book-btn">
                          <i className="bi bi-telephone"></i> Call Now
                        </button>
                      </div>

                    </div>
                  </div>
                </div>

              </div>
              <div className="tab-section-1">
                <ul className="nav nav-pills mb-3 nav-tabs" id="pills-tab" role="tablist">
                  <li className="nav-item" role="presentation">
                    <button className="nav-link active" id="pills-home-tab" data-bs-toggle="pill"
                      data-bs-target="#pills-home" type="button" role="tab" aria-controls="pills-home"
                      aria-selected="true">Info</button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button className="nav-link" id="pills-profile-tab" data-bs-toggle="pill"
                      data-bs-target="#pills-profile" type="button" role="tab" aria-controls="pills-profile"
                      aria-selected="false">Stories (292)</button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button className="nav-link" id="pills-contact-tab" data-bs-toggle="pill"
                      data-bs-target="#pills-contact" type="button" role="tab" aria-controls="pills-contact"
                      aria-selected="false">Consult Q/A</button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button className="nav-link" id="pills-disabled-tab" data-bs-toggle="pill"
                      data-bs-target="#pills-disabled" type="button" role="tab" aria-controls="pills-disabled"
                      aria-selected="false">Healthfeed</button>
                  </li>
                </ul>
                <div className="tab-content" id="pills-tabContent">
                  <div className="tab-pane fade show active " id="pills-home" role="tabpanel"
                    aria-labelledby="pills-home-tab" tabindex="0">
                    <div className="bg-white shadow rounded-5 p-3 mb-3">
                      <div className="doctor-location-1 mb-4 fw-bold">
                        Kilpauk, Chennai
                      </div>
                      <div className="d-flex gap-3">
                        <div className="w-1">
                          <a href="#">{doctor?.clinics}</a>
                          <span className="mb-4">{doctor?.address}</span>
                        </div>
                        <div className="w-1">
                          <span>Mon - Sat</span>
                          <span>11:00 AM - 06:30 PM</span>
                        </div>
                        <div className="w-1">
                          <span>₹1000</span>
                          <span>Verified details</span>
                        </div>
                      </div>
                      <a href="#" className="direction">Get Directions</a>
 
                      <div className="text-end">
                        <a href="#" className="btn btn-main btn-css-1 book-btn book-btn-5">
                          Book Appointment
                          <div>Instant Pay Available</div>
                        </a>
                      </div>
                    </div>
                    <div className="bg-white shadow rounded-5 p-3 mb-3">
                      <div className="patient-stories">

                        <h3 className="stories-title">
                          295 Patient Stories for Dr. Senthil Sivaprakasam
                        </h3>
                        <div className="review-card">
                          <div className="review-header">
                            <div className="user-info">
                              <div className="avatar">K</div>
                              <div className="name">
                                KOYELI DAS <span className="verified">(Verified)</span>
                              </div>
                            </div>
                            <div className="review-time">a month ago</div>
                          </div>
                          <div className="recommend">
                            I recommend the doctor
                          </div>

                          <div className="happy-with">
                            <span>Happy with:</span>

                            <div className="tags">
                              <span className="tag">Doctor friendliness</span>
                              <span className="tag">Explanation of the health issue</span>
                              <span className="tag">Treatment satisfaction</span>
                              <span className="tag">Value for money</span>
                              <span className="tag">Wait time</span>
                            </div>
                          </div>

                          <p className="review-text">
                            He is prompt and clear in action, without wasting time he clearly explained
                            the root cause of my problem and asked me not to invest my time over it
                            as nothing much can be done. I liked this fair attitude. Thank you doctor.
                          </p>

                        </div>

                      </div>
                      <hr/>
                      <div className="patient-stories">

                        <h3 className="stories-title">
                          295 Patient Stories for Dr. Senthil Sivaprakasam
                        </h3>
                        <div className="review-card">
                          <div className="review-header">
                            <div className="user-info">
                              <div className="avatar">K</div>
                              <div className="name">
                                KOYELI DAS <span className="verified">(Verified)</span>
                              </div>
                            </div>
                            <div className="review-time">a month ago</div>
                          </div>
                          <div className="recommend">
                            I recommend the doctor
                          </div>

                          <div className="happy-with">
                            <span>Happy with:</span>

                            <div className="tags">
                              <span className="tag">Doctor friendliness</span>
                              <span className="tag">Explanation of the health issue</span>
                              <span className="tag">Treatment satisfaction</span>
                              <span className="tag">Value for money</span>
                              <span className="tag">Wait time</span>
                            </div>
                          </div>

                          <p className="review-text">
                            He is prompt and clear in action, without wasting time he clearly explained
                            the root cause of my problem and asked me not to invest my time over it
                            as nothing much can be done. I liked this fair attitude. Thank you doctor.
                          </p>

                        </div>

                      </div>
                    </div>
                    <div className="bg-white shadow rounded-5 p-3 mb-3">
                      <div className="faq-section">
                        <h3 className="faq-title">Common questions & answers</h3>
                        <div className="faq-item">
                          <p className="question">
                            <strong>Q:</strong> Where does Dr. Senthil Sivaprakasam practice?
                          </p>
                          <p className="answer">
                            <strong>A:</strong> Dr. Senthil Sivaprakasam practices at Radiance Skin And Hair Care -
                            Kilpauk.
                            The doctor also provides <a href="#">online video consultation</a> through Practo.
                          </p>
                        </div>

                        <div className="faq-item">
                          <p className="question">
                            <strong>Q:</strong> How can I take Dr. Senthil Sivaprakasam's appointment ?
                          </p>
                          <p className="answer">
                            <strong>A:</strong> You can take
                            <a href="#">Dr. Senthil Sivaprakasam's appointment</a>
                            online through Practo for in-clinic visit or for video consultation with the doctor.
                          </p>
                        </div>

                        <div className="faq-item">
                          <p className="question">
                            <strong>Q:</strong> Why do patients visit Dr. Senthil Sivaprakasam?
                          </p>
                          <p className="answer">
                            <strong>A:</strong> Patients frequently visit Dr. Senthil Sivaprakasam for Dermabrasion,
                            Laser Resurfacing, Scar Treatment. To see more reasons visit the
                            <a href="#">doctor's profile</a> on Practo.
                          </p>
                        </div>

                        <div className="faq-item">
                          <p className="question">
                            <strong>Q:</strong> What do patients say about Dr. Senthil Sivaprakasam?
                          </p>
                          <p className="answer">
                            <strong>A:</strong> Dr. Senthil Sivaprakasam has been recommended by 286 patients and
                            has received stories from 114 patients. You can
                            <a href="#">read detailed patient stories</a> of the doctor on Practo.
                          </p>
                        </div>

                        <div className="faq-item">
                          <p className="question">
                            <strong>Q:</strong> What is Dr. Senthil Sivaprakasam's education qualification?
                          </p>
                          <p className="answer">
                            <strong>A:</strong> Dr. Senthil Sivaprakasam has the following qualifications -
                            MBBS, MD - Dermatology. You can <a href="#">book the doctor</a>
                            through the doctor's profile on Practo.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white shadow rounded-5 p-3 mb-3">
                      <div className="doctor-details"> 
                        <div className="section services">
                          <div className="section-header">
                            <h3>Services</h3> 
                            <button id="toggleServices" className="view-toggle">
                              View all (78)
                            </button>
                          </div>

                          <div className="services-grid" id="servicesList">
                            <ul>
                              <li>Dermabrasion</li>
                              <li>Acne / Pimples Treatment</li>
                              <li>Tattoo Removal</li>
                              <li>Peel, Polishing, Lasers</li>
                              <li>Dental Fillings</li>
                            </ul>

                            <ul>
                              <li>Laser Resurfacing</li>
                              <li>Wart Removal</li>
                              <li>Sun Spots, Age Spots, And Other Pigmented Lesions</li>
                              <li>Anti Aging Treatment</li>
                              <li>Dermaroller</li>
                            </ul>

                            <ul>
                              <li>Scar Treatment</li>
                              <li>Laser Hair Removal - Face</li>
                              <li>Leucoderma Treatment</li>
                              <li>Botox Injections</li>
                              <li>Electrocautry</li>
                            </ul>
                          </div>
                        </div>
 
                        <div className="details-grid">

                          <div className="detail-box">
                            <h4 className="mb-3">Specializations</h4>
                            <ul>
                              <li>Dermatologist</li>
                              <li>Aesthetic Dermatologist</li>
                              <li>Cosmetologist</li>
                            </ul>
                          </div>

                          <div className="detail-box">
                            <h4 className="mb-3">Awards and Recognitions</h4>
                            <ul>
                              <li>Winner of Dermathon 2014 at kaya skin clinic - 2014</li>
                              <li>Best Doctor Award for the year 2014 - 2015</li>
                            </ul>
                          </div>

                          <div className="detail-box">
                            <h4 className="mb-3">Education</h4>
                            <ul>
                              <li>MBBS - Sri Ramachandra University, Chennai, 2005</li>
                              <li>MD - Dermatology - Meenakshi University, 2015</li>
                            </ul>
                          </div>

                          <div className="detail-box">
                            <h4 className="mb-3">Memberships</h4>
                            <ul>
                              <li>Indian Association of Dermatologists, Venereologists and Leprologists (IADVL)</li>
                              <li>American Academy of Aesthetic Medicine</li>
                            </ul>
                          </div>

                          <div className="detail-box">
                            <h4 className="mb-3">Experience</h4>
                            <ul>
                              <li>2011 - 2012 Senior Resident In Dermatology at Apollo Hospitals</li>
                              <li>2013 - 2015 Consultant Dermatologist at Kaya Skin Clinic</li>
                              <li>2010 - 2015 Consultant Dermatology at Rrse Skin Clinic</li>
                              <li>2005 - 2016 Owner at Radiance Skin and Hair Clinic</li>
                            </ul>
                          </div>

                          <div className="detail-box">
                            <h4 className="mb-3">Registrations</h4>
                            <ul>
                              <li>77231 Tamil Nadu Medical Council, 2005</li>
                            </ul>
                          </div>

                        </div>

                      </div>
                    </div>
                  </div>
                  <div className="tab-pane fade" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab"
                    tabindex="0">
                   <div className="bg-white shadow rounded-5 p-3 mb-3">
                      <div className="patient-stories">

                        <h3 className="stories-title">
                          295 Patient Stories for Dr. Senthil Sivaprakasam
                        </h3>
                        <div className="filter-wrapper"> 
                        <div className="filter-top d-flex">
                            <h4>Filter by health problem/treatment</h4>

                            <div className="search-box">
                                <select>
                                    <option>Search other issues</option>
                                    <option>All</option>
                                    <option>Hair Fall</option>
                                    <option>Psoriasis</option>
                                    <option>Allergy</option>
                                </select>
                            </div>
                        </div> 
                        <div className="filter-tags">
                            <button className="tag active">All</button>
                            <button className="tag">Hair Fall</button>
                            <button className="tag">Acne / Pimples Treatment</button>
                            <button className="tag">Psoriasis</button>
                            <button className="tag">Allergy</button>
                        </div>
                    </div>
 
                      <div className="result-sort">

                          <div className="results">
                              114 results
                          </div>

                          <div className="sort-box">
                              <span>Sort By :</span>
                              <select>
                                  <option>Recent</option>
                                  <option>Mosthelpful</option>
                              </select>
                          </div>

                      </div>

                        <div className="review-card">
                          <div className="review-header">
                            <div className="user-info">
                              <div className="avatar">K</div>
                              <div className="name">
                                KOYELI DAS <span className="verified">(Verified)</span>
                              </div>
                            </div>
                            <div className="review-time">a month ago</div>
                          </div>
                          <div className="recommend">
                            I recommend the doctor
                          </div>

                          <div className="happy-with">
                            <span>Happy with:</span>

                            <div className="tags">
                              <span className="tag">Doctor friendliness</span>
                              <span className="tag">Explanation of the health issue</span>
                              <span className="tag">Treatment satisfaction</span>
                              <span className="tag">Value for money</span>
                              <span className="tag">Wait time</span>
                            </div>
                          </div>

                          <p className="review-text">
                            He is prompt and clear in action, without wasting time he clearly explained
                            the root cause of my problem and asked me not to invest my time over it
                            as nothing much can be done. I liked this fair attitude. Thank you doctor.
                          </p>

                        </div>

                      </div>
                      <hr/>
                      <div className="patient-stories">

                        <h3 className="stories-title">
                          295 Patient Stories for Dr. Senthil Sivaprakasam
                        </h3>
                        <div className="review-card">
                          <div className="review-header">
                            <div className="user-info">
                              <div className="avatar">K</div>
                              <div className="name">
                                KOYELI DAS <span className="verified">(Verified)</span>
                              </div>
                            </div>
                            <div className="review-time">a month ago</div>
                          </div>
                          <div className="recommend">
                            I recommend the doctor
                          </div>

                          <div className="happy-with">
                            <span>Happy with:</span>

                            <div className="tags">
                              <span className="tag">Doctor friendliness</span>
                              <span className="tag">Explanation of the health issue</span>
                              <span className="tag">Treatment satisfaction</span>
                              <span className="tag">Value for money</span>
                              <span className="tag">Wait time</span>
                            </div>
                          </div>

                          <p className="review-text">
                            He is prompt and clear in action, without wasting time he clearly explained
                            the root cause of my problem and asked me not to invest my time over it
                            as nothing much can be done. I liked this fair attitude. Thank you doctor.
                          </p>

                        </div>

                      </div>
                    </div>
                  </div>
                  <div className="tab-pane fade" id="pills-contact" role="tabpanel" aria-labelledby="pills-contact-tab"
                    tabindex="0">
                  <div className="qa-container"> 
                    <div className="qa-card">
                      <div className="qa-header">
                        <div className="qa-avatar">
                          <img src="assets/images/avatar.png" alt="avatar"/>
                        </div>
                        <div className="qa-content">
                          <h3 className="qa-title">Hair fall...</h3>
                          <p className="qa-description">
                            Hi doctor, I was covid recovered 3 months back, I was in home isolation only, recently I went for general check up and found that I am having High cholesterol...
                          </p>

                          <div className="qa-meta">
                            <span>102 views</span>
                            <span>4 years ago</span>
                          </div>
 
                          <div className="qa-answer">
                            <p className="doctor-name">
                              <strong>Dr. Senthil Sivaprakasam</strong> answered
                            </p>
                            <p className="doctor-response">
                              Your hair fall because of covid. You need to visit the doctor and take treatment for the hair loss.
                              <a href="#">View Answer</a>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div> 
                    <div className="qa-card">
                      <div className="qa-header">
                        <div className="qa-avatar">
                          <img src="assets/images/avatar.png" alt="avatar"/>
                        </div>
                        <div className="qa-content">
                          <h3 className="qa-title">Lipoma</h3>
                          <p className="qa-description">
                            I have lipomas on my hands and legs. How to get rid of them without surgery?
                          </p>

                          <div className="qa-meta">
                            <span>307 views</span>
                            <span>4 years ago</span>
                          </div>
 
                          <div className="qa-answer">
                            <p className="doctor-name">
                              <strong>Dr. Senthil Sivaprakasam</strong> answered
                            </p>
                            <p className="doctor-response">
                              You can go for a surgical removal or injection lipolysis.
                              <a href="#">View Answer</a>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>  
                  </div>
                  <div className="tab-pane fade" id="pills-disabled" role="tabpanel" aria-labelledby="pills-disabled-tab"
                    tabindex="0">
                     <div className="bg-white shadow rounded-5 p-3 mb-3">
                      <div className="d-flex align-items-center justify-content-center flex-column gap-2">
                        <img src="./assets/images/pencil-clipboard-v1.svg" alt=""/>
                      <div className="btn btn-main btn-css-1">Read all articles</div>
                     </div>
                     </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 col-sm-12 col-md-12 col-lg-6 col-xl-6 col-xl-6 tab-section-1 d-md-block d-none">
              
               <ul className="nav nav-tabs radio-list" id="myTab" role="tablist"> 
                  <li className="nav-item" role="presentation">
                    <label className="nav-link active d-flex align-items-center gap-2" id="home-tab1" data-bs-toggle="tab"
                      data-bs-target="#home-tab-pane1" role="tab">
                      <input className="form-check-input mt-0" type="radio" name="exampleRadios" id="exampleRadios1"
                        checked/>
                      <span className="form-check-label">
                        Clinic Visit
                      </span>
                    </label>
                  </li> 
                  <li className="nav-item" role="presentation">
                    <label className="nav-link d-flex align-items-center gap-2" id="profile-tab1" data-bs-toggle="tab"
                      data-bs-target="#profile-tab-pane1" role="tab">
                      <input className="form-check-input mt-0" type="radio" name="exampleRadios" id="exampleRadios2"/>
                      <span className="form-check-label">
                        Video Consult
                      </span>
                    </label>
                  </li>
                </ul>
                <div className="tab-content" id="myTabContent">
                  <div className="tab-pane fade show active" id="home-tab-pane1" role="tabpanel1">
                    <div className="appointment-card"> 
                      <div className="appointment-header">
                        <div className="left">
                          <div className="icon">
                            <i className="fa-regular fa-house"></i>
                          </div>
                          <span className="title">Clinic Appointment</span>
                        </div>
                        <div className="fee">₹ {doctor?.consult_price}</div>
                      </div> 
                      <div className="appointment-body">
                        <h4>{doctor?.clinics}</h4>
                        <div className="rating">
                          <span>5 ★</span>
                          <span>₹{doctor?.consult_price}</span>
                          <a href="#">Verified details</a>
                        </div>
                        <p className="location">{doctor?.address}</p>
                      </div> 
                      <div className="content-section mt-3 w-100 tab-section-1 p-3">
                        <nav>
                           <div className="nav nav-tabs w-100 slot-tabs" role="tablist">
                                 {days.map((day, index) => (
                                    <button
                                      key={index}
                                      className={`nav-link ${activeDate === day.date ? "active" : ""}`}
                                      onClick={() => handleDateClick(day.date)}
                                    >
                                      {day.label}
                                    </button>
                                  ))}
                            </div>
                        </nav>
                        <div className="tab-content" id="slot-tabContent">
                          <div className="tab-pane fade show active" id="nav-home" role="tabpanel"
                            aria-labelledby="nav-home-tab" tabindex="0">
                            <ul className="schedule-list"> 
                                  <p>{doctorAvialablity?.total_available_slots} slots Available</p>
                                  <br/><br/>
                                {/* Morning */}
                                {slots?.morning?.length > 0 && (
                                  <li>
                                    <div className="d-flex flex-wrap gap-2">
                                      <div className="slot-time d-flex align-items-center text-dark">
                                        <i className="fa-solid fa-cloud-sun"></i> Morning
                                      </div>

                                      <div className="d-flex flex-wrap gap-3">
                                        {slots.morning.map((slot, i) => {

                                          const slotKey = slot.time + slot.AM_PM;

                                          return (
                                            <button
                                              key={i}
                                              onClick={() => handleSlotClick(slot)}
                                              disabled={!slot.available}
                                              className={`badge badge-slot
                                                ${!slot.available ? "bg-warning" : ""}
                                                ${selectedSlot === slotKey ? "bg-primary text-white" : ""}
                                              `}
                                            >
                                              {slot.time} {slot.AM_PM}
                                            </button>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  </li>
                                )}



                                 {/* Afternoon */}
                                {slots?.afternoon?.length > 0 && (
                                  <li>
                                    <div className="d-flex flex-wrap gap-2">
                                      <div className="slot-time d-flex align-items-center text-dark">
                                        <i className="fa-solid fa-cloud-sun"></i> Afternoon
                                      </div>

                                      <div className="d-flex flex-wrap gap-3">
                                        {slots.afternoon.map((slot, i) => {

                                          const slotKey = slot.time + slot.AM_PM;

                                          return (
                                            <button
                                              key={i}
                                              onClick={() => handleSlotClick(slot)}
                                              disabled={!slot.available}
                                              className={`badge badge-slot
                                                ${!slot.available ? "bg-warning" : ""}
                                                ${selectedSlot === slotKey ? "bg-primary text-white" : ""}
                                              `}
                                            >
                                              {slot.time} {slot.AM_PM}
                                            </button>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  </li>
                                )}


                                 {/* Evening */}
                                {slots?.evening?.length > 0 && (
                                  <li>
                                    <div className="d-flex flex-wrap gap-2">
                                      <div className="slot-time d-flex align-items-center text-dark">
                                        <i className="fa-solid fa-cloud-sun"></i> Evening
                                      </div>

                                      <div className="d-flex flex-wrap gap-3">
                                        {slots.evening.map((slot, i) => {

                                          const slotKey = slot.time + slot.AM_PM;

                                          return (
                                            <button
                                              key={i}
                                              onClick={() => handleSlotClick(slot)}
                                              disabled={!slot.available}
                                              className={`badge badge-slot
                                                ${!slot.available ? "bg-warning" : ""}
                                                ${selectedSlot === slotKey ? "btn-main btn-css-1" : ""}
                                              `}
                                            >
                                              {slot.time} {slot.AM_PM}
                                            </button>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  </li>
                                )}

                              </ul> 
                          </div>
                          
                           
                           
                        </div>
                      </div>
 
                      <div className="no-slot">  
                         
                          <div className="d-flex gap-2 flex-wrap flex-md-nowrap">
                            <button
                              onClick={handleCallNow}
                              className="btn btn-main btn-css-1 d-flex w-100 align-items-center justify-content-center"
                            >
                              <i className="bi bi-telephone"></i> Call Now
                            </button>
                          </div>
                      </div>

                    </div>

                  </div>

                  <div className="tab-pane fade" id="profile-tab-pane1" role="tabpanel1">
                    <div className="appointment-card"> 
                      <div className="appointment-header">
                        <div className="left">
                          <div className="icon">
                            <i className="fa-solid fa-video"></i>
                          </div>
                          <span className="title">Video Consultation</span>
                        </div>
                        <div className="fee">₹ {doctor?.videocall_price}</div>
                      </div> 
                      <div className="appointment-body">
                        <h4>{doctor?.clinics}</h4>
                        <div className="rating">
                          <span>5 ★</span>
                          <span>₹{doctor?.videocall_price}</span>
                          <a href="#">Verified details</a>
                        </div>
                        <p className="location">{doctor?.address}</p>
                      </div> 
                      <div className="content-section mt-3 w-100 tab-section-1 p-3">
                        <nav>
                          <div className="nav nav-tabs w-100 slot-tabs" id="slot-tab" role="tablist">
                            <button className="nav-link active" id="nav-home-tab" data-bs-toggle="tab"
                              data-bs-target="#nav-home" type="button" role="tab" aria-controls="nav-home"
                              aria-selected="true">Today
                              <p>5 slots Available</p>
                            </button>
                            <button className="nav-link" id="nav-profile-tab" data-bs-toggle="tab"
                              data-bs-target="#nav-profile" type="button" role="tab" aria-controls="nav-profile"
                              aria-selected="false">Tomorrow
                              <p>5 slots Available</p>
                            </button>
                            <button className="nav-link" id="nav-contact-tab" data-bs-toggle="tab"
                              data-bs-target="#nav-contact" type="button" role="tab" aria-controls="nav-contact"
                              aria-selected="false">Thu, 5 Feb
                              <p>5 slots Available</p>
                            </button>
                            <button className="nav-link" id="nav-disabled-tab" data-bs-toggle="tab"
                              data-bs-target="#nav-disabled" type="button" role="tab" aria-controls="nav-disabled"
                              aria-selected="false">Thu, 6 Feb
                              <p>5 slots Available</p>
                            </button>
                          </div>
                        </nav>
                        
                      </div>
 
                      <div className="no-slot">
                        <img src="calendar.png" alt=""/>
                        <p>No slots available for today</p>

                        <button className="btn btn-main btn-css-1 book-btn">
                          Next availability on Mon, 16 Feb
                        </button>

                        <button className="btn btn-main btn-css-1 book-btn">
                          <i className="bi bi-telephone"></i> Call Now
                        </button>
                      </div>

                    </div>
                  </div>
                </div>
            </div>

          </div>
          <div className="col-12">
            <div className="mobile_filters">
              <div className="mobile_filters_nav d-flex w-100">
                <div className="mobile-filter w-100">
                  <div className="canvas-btn gap-2 flex-wrap flex-sm-nowrap">
                    <button data-bs-toggle="offcanvas" href="#offcanvasExample" role="button"
                      className="btn btn-main btn-css-1 book-btn-1 rounded-pill text-white w-100"
                      aria-controls="offcanvasExample">
                      Book Appointment
                    </button>
                    <a href="tel:+919874563210" className="btn btn-main btn-css-1 book-btn-1 rounded-pill text-white w-100">
                      <i className="fa-solid fa-phone text-white"></i> Call Clinic
                    </a>
                  </div> 
                  <div className="offcanvas offcanvas-start" tabindex="-1" id="offcanvasExample"
                    aria-labelledby="offcanvasExampleLabel">
                    <div className="offcanvas-header">
                      <div className="justify-content-start d-flex align-items-start gap-2">
                        <button type="button" className="btn-close pt-3" data-bs-dismiss="offcanvas"
                          aria-label="Close"></button>
                        <h5 className="offcanvas-title" id="offcanvasExampleLabel">Select a time slot</h5>
                      </div>
                      <div className="">
                        <a href="#" className="btn btn-main btn-css-1 book-btn w-100 text-white rounded-pill">
                          Sign In
                        </a>
                      </div>

                    </div>
                    <div className="offcanvas-body">
                      <div className="tab-content" id="myTabContent">
                        <div className="tab-pane fade show active" id="slot-tab" role="tablist">
                          <div className="appointment-card">
                            <div className="content-section mt-3 w-100 tab-section-1 p-3">
                              <nav>
                                <div className="nav nav-tabs w-100 slot-tabs" id="slot-tab" role="tablist">
                                  <button className="nav-link active" id="nav-home-tab" data-bs-toggle="tab"
                                    data-bs-target="#nav-home" type="button">
                                    Today
                                    <p>5 slots Available</p>
                                  </button>
                                  <button className="nav-link" id="nav-profile-tab" data-bs-toggle="tab"
                                    data-bs-target="#nav-profile" type="button">
                                    Tomorrow
                                    <p>5 slots Available</p>
                                  </button>
                                  <button className="nav-link" id="nav-contact-tab" data-bs-toggle="tab"
                                    data-bs-target="#nav-contact" type="button">
                                    Thu, 5 Feb
                                    <p>5 slots Available</p>
                                  </button>
                                  <button className="nav-link" id="nav-disabled-tab" data-bs-toggle="tab"
                                    data-bs-target="#nav-disabled" type="button">
                                    Thu, 6 Feb
                                    <p>5 slots Available</p>
                                  </button>
                                </div>
                              </nav>
                               
                            </div>
 
                            <div className="no-slot">
                              <img src="calendar.png" alt=""/>
                              <p>No slots available for today</p>
                              <div className="d-flex flex-column gap-2">
                                <button className="btn btn-main btn-css-1 w-100 text-white rounded-pill">
                                  Next availability on Mon, 16 Feb
                                </button>

                                <button className="btn btn-main btn-css-1 w-100 text-white rounded-pill">
                                  <i className="bi bi-telephone"></i> Call Now
                                </button>
                              </div>

                            </div>

                          </div>

                        </div>

                        <div className="tab-pane fade" id="profile-tab-pane" role="tabpanel">
                          <div className="appointment-card"> 
                            <div className="content-section mt-3 w-100 tab-section-1 p-3">
                              <nav>
                                <div className="nav nav-tabs w-100 slot-tabs" id="slot-tab" role="tablist">
                                  <button className="nav-link active" id="nav-home-tab" data-bs-toggle="tab"
                                    data-bs-target="#nav-home" type="button" role="tab" aria-controls="nav-home"
                                    aria-selected="true">Today
                                    <p>5 slots Available</p>
                                  </button>
                                  <button className="nav-link" id="nav-profile-tab" data-bs-toggle="tab"
                                    data-bs-target="#nav-profile" type="button" role="tab" aria-controls="nav-profile"
                                    aria-selected="false">Tomorrow
                                    <p>5 slots Available</p>
                                  </button>
                                  <button className="nav-link" id="nav-contact-tab" data-bs-toggle="tab"
                                    data-bs-target="#nav-contact" type="button" role="tab" aria-controls="nav-contact"
                                    aria-selected="false">Thu, 5 Feb
                                    <p>5 slots Available</p>
                                  </button>
                                  <button className="nav-link" id="nav-disabled-tab" data-bs-toggle="tab"
                                    data-bs-target="#nav-disabled" type="button" role="tab" aria-controls="nav-disabled"
                                    aria-selected="false">Thu, 6 Feb
                                    <p>5 slots Available</p>
                                  </button>
                                </div>
                              </nav>
                              
                            </div>
 
                            <div className="no-slot">
                              <img src="calendar.png" alt=""/>
                              <p>No slots available for today</p>
                              <button className="btn btn-main btn-css-1">
                                Next availability on Mon, 16 Feb
                              </button>

                              <button className="btn btn-main btn-css-1">
                                <i className="bi bi-telephone"></i> Call Now
                              </button>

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
    </div> 
  </section>
       <Footer/>
    </>
  );
};

export default FrontDoctorDetails;
