import React, { useEffect, useState  } from "react";
import { Link,useParams ,useLocation,useNavigate} from "react-router-dom"; 
import Header from "./Front/Header";
import Footer from "./Front/Footer"; 
import API_BASE_URL from "../Config";
import Pagination from "./Pagination";
import PriceRangePicker from "./PriceRangePicker";
import { v4 as uuidv4 } from "uuid";

import { toast } from "react-toastify";

const FrontDoctorBooking = () => {
  const navigate = useNavigate();
 const location = useLocation();
const [userId, setUserId] = useState(localStorage.getItem("user_id"));
if(!userId){
   navigate("/login-register");
}
const user = JSON.parse(localStorage.getItem("user") || "null");

 const [userData, setUserData] = useState(user);
const doctor_id = location.state?.doctor_id;
const doctor_slug = location.state?.doctor_slug;
const booking_date = location.state?.booking_date;
const booking_time = location.state?.booking_time; 
 const [doctor, setDoctor] = useState(null);  
  const [imagesSwip, setImages] = useState(null);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const [patientName, setPatientName] = useState(userData?.name);
const [mobile, setMobile] = useState(userData?.mobile);


  
  const fetchDoctor = async (slug) => {
  const response = await fetch(`${API_BASE_URL}api/doctor/${slug}`);
  const json = await response.json();
  if (json.status) { 
    setDoctor(json.data);  
    const images = json.data.images ? json.data.images.split(",") : [];
    setImages(images); 
  }
};


useEffect(() => {
  fetchDoctor(doctor_slug); 
}, [doctor_slug]);
  


const handleBookDoctor = async () => {
 

  const bookingData = {
    doctor_id: doctor_id,
    booking_date: booking_date,
    booking_time: booking_time,
    patient_name: patientName,
    mobile: mobile
  };

  try {

    const response = await fetch(`${API_BASE_URL}api/bookDoctor`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(bookingData)
    });

    const result = await response.json();

    if (result.status) {
       toast.success(result.message);  
       navigate("/booking-confirmed", {
          state: {
            doctor_id: doctor_id,
            booking_date: booking_date,
            booking_time: booking_time,
            patient_name: patientName,
            mobile: mobile
          }
        });
        
    }else{
      toast.error(result.message); 
    }

  } catch (error) {
    console.error(error);
  }
};
 
   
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
              <li className="breadcrumb-item"><a href="index.html">Home</a></li>
              <li className="breadcrumb-item active" aria-current="page">Appointment Booking</li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </section>


   <section className="section-padding pt-0">
    <div className="container">
      <div className="row">
        <div className="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-10 col-xl-10 mx-auto">
          <div className="appointment-wrapper"> 
            <div className="appointment-card"> 
              <div className="card-header">
                <h3>In-clinic Appointment</h3>
              </div>

              <div className="card-section date-time">
                <div className="date">
                  <span>On <strong>{new Date(booking_date).toLocaleDateString("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric"
})}</strong></span>
                  <a href="doctor-detail.html">Change Date & Time</a>
                </div>
                <div className="time">
                  At <strong>{booking_time}</strong>
                </div>
              </div>

              <div className="card-section doctor-info">
                <img
                        src={
                          doctor?.images?.length
                            ? `${API_BASE_URL}public/doctorimages/${doctor.images.split(",")[0]}`
                            : `${API_BASE_URL}public/noimage.jpg`
                        }
                        alt={doctor?.name || "Doctor"} />
                <div>
                  <h4>{doctor?.name}</h4> 
                  <span>{doctor?.department_title?.name}</span>
                </div>
              </div>

              <div className="card-section hospital-info">
                <div className="hospital-logo">
                  <img
                        src={
                          doctor?.images?.length
                            ? `${API_BASE_URL}public/clinic/${doctor.clinicImage.split(",")[0]}`
                            : `${API_BASE_URL}public/noimage.jpg`
                        }
                        alt={doctor?.clinics || "Clinic"} /> 
                </div>
                <div>
                  <h5>{doctor?.clinics}</h5>
                  <p>{doctor?.address}</p>
                  <a href="#">Get Directions</a>
                </div>
              </div>

            </div> 
          </div> 
            
           <div className="patent-detail-card mt-3">
              <div className="card">
                  <h2>
                    <i className="fa-solid fa-user icon-primary"></i>
                    Patient Details
                  </h2>

                  

                  <div className="form-group">
                    <label>
                      <i className="fa-solid fa-user icon-primary"></i>
                      Full Name <span>*</span>
                    </label>
                    <input type="text"  name="name" value={userData?.name}
                    onChange={(e) => setPatientName(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label>
                      <i className="fa-solid fa-mobile-screen icon-primary"></i>
                      Mobile <span>*</span>
                    </label>
                    <div className="mobile-field">
                      <input type="text"  name="mobile" value={userData?.mobile}
                        onChange={(e) => setMobile(e.target.value)}
                      />
                      <i className="fa-solid fa-lock"></i>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>
                      <i className="fa-solid fa-envelope icon-primary"></i>
                      Your Email
                    </label>
                    <input type="email" name="email" value={userData?.email} placeholder="Enter Your Email ID (Optional)"/>
                  </div>

                  <div className="whatsapp-row">
                    <input type="checkbox" checked/>
                    <i className="fa-brands fa-whatsapp"></i>
                    Get updates on WhatsApp number +917339508079
                  </div>

                  <button className="btn btn-main btn-css-1" onClick={handleBookDoctor}>
                    <i className="fa-solid fa-circle-check"></i>
                    Confirm Clinic Visit
                  </button>

                  <div className="terms">
                    <p>1. Updates will be sent to +917339508079</p>
                    <p>
                      By booking this appointment, you agree to 
                      <a href="#terms-condition">Terms and Conditions</a>.
                      
                    </p>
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

export default FrontDoctorBooking;
