import React, { useState, useEffect } from "react";
import Header from "../Header";
import Footer from "../Footer";
import API_BASE_URL from "../../Config";
import { useNavigate, useParams } from "react-router-dom";
import SunEditor from "suneditor-react";
import "suneditor/dist/css/suneditor.min.css";
import Select from "react-select";

const DoctorEdit = () => {

  const navigate = useNavigate();
  const { id } = useParams();
  const token = localStorage.getItem("authToken");

  const [loading, setLoading] = useState(true);
  const [images, setImages] = useState([]);
  const [existingImages, setExistingImages] = useState([]);

  const [departments, setDepartments] = useState([]);
  const [specializations, setSpecializations] = useState([]);
  const [clinics, setClinics] = useState([]);

  const [doctor, setDoctor] = useState({
    name: "",
    department: "",
    specialization: [],
    clinic: [],
    gender: "",
    experience: "",
    status: "Active",
    short_desc: "",
    description: "",
    consult_price: "",
    videocall_price: "",
    timeslot: "",
    phone:""
  });

  useEffect(() => {
    fetchDoctor();
    fetchDepartments();
    fetchSpecializations();
    fetchClinics();
  }, [id]);

  const fetchDoctor = async () => {

    const res = await fetch(`${API_BASE_URL}api/doctors/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const data = await res.json();

    if (data.status) {

      const d = data.doctor;

      setDoctor({
        name: d.name || "",
        department: d.department || "",
        specialization: d.specialization
          ? d.specialization.split(",").map(v => ({ value: v, label: v }))
          : [],
        clinic: d.clinic
          ? d.clinic.split(",").map(v => ({ value: v, label: v }))
          : [],
        gender: d.gender || "",
        experience: d.experience || "",
        status: d.status || "Active",
        short_desc: d.short_desc || "",
        description: d.description || "",
        consult_price: d.consult_price || "",
        videocall_price: d.videocall_price || "",
        timeslot: d.timeslot || "",
        phone: d.phone || "",
        
      });

      if (d.images) {
        setExistingImages(d.images.split(","));
      }

    }

    setLoading(false);
  };

  const fetchDepartments = async () => {

    const res = await fetch(`${API_BASE_URL}api/department`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const data = await res.json();

    if (data.status) {
      setDepartments(
        data.data.map(d => ({
          value: d.id,
          label: d.name
        }))
      );
    }

  };

  const fetchSpecializations = async () => {

    const res = await fetch(`${API_BASE_URL}api/specialization`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const data = await res.json();

    if (data.status) {
      setSpecializations(
        data.data.map(d => ({
          value: d.id,
          label: d.name
        }))
      );
    }

  };

  const fetchClinics = async () => {

    const res = await fetch(`${API_BASE_URL}api/clinic`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const data = await res.json();

    if (data.status) {
      setClinics(
        data.data.map(d => ({
          value: d.id,
          label: d.name
        }))
      );
    }

  };


  
  const handleChange = (e) => {

    const { id, value } = e.target;

    setDoctor({
      ...doctor,
      [id]: value
    });

  };

  const handleFileChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const formData = new FormData();

    formData.append("name", doctor.name);
    formData.append("department", doctor.department);
    formData.append("gender", doctor.gender);
    formData.append("experience", doctor.experience);
    formData.append("status", doctor.status);
    formData.append("short_desc", doctor.short_desc);
    formData.append("description", doctor.description);
    formData.append("consult_price", doctor.consult_price);
    formData.append("videocall_price", doctor.videocall_price);
    formData.append("timeslot", doctor.timeslot);
    formData.append("phone", doctor.phone);

    formData.append(
      "specialization",
      doctor.specialization.map(s => s.value).join(",")
    );

    formData.append(
      "clinic",
      doctor.clinic.map(c => c.value).join(",")
    );

    images.forEach((file, i) => {
      formData.append(`images[${i}]`, file);
    });

    const response = await fetch(`${API_BASE_URL}api/doctors/${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    });

    const data = await response.json();

    if (data.status) {
      alert("Doctor updated successfully");
      navigate("/doctor");
    }

  };

  if (loading) {

    return (
      <div id="layout-wrapper">
        <Header />
        <div className="main-content text-center mt-5">
          <h4>Loading doctor...</h4>
        </div>
        <Footer />
      </div>
    );

  }

  return (

    <div id="layout-wrapper">

      <Header />

      <div className="main-content">
      <div className="page-content">
      <div className="container-fluid">

      <form onSubmit={handleSubmit}>

      <h4 className="mb-4">Edit Doctor</h4>

      <div className="card">
      <div className="card-body">

      <div className="row g-4">

      <div className="col-md-6">
      <label>Doctor Name</label>
      <input
        id="name"
        className="form-control"
        value={doctor.name}
        onChange={handleChange}
      />
      </div>

      <div className="col-md-6">
      <label>Department</label>

      <Select
        options={departments}
        value={departments.find(d => d.value == doctor.department)}
        onChange={(selected) =>
          setDoctor({ ...doctor, department: selected.value })
        }
      />

      </div>

      <div className="col-md-6">
      <label>Gender</label>

      <select
        id="gender"
        className="form-select"
        value={doctor.gender}
        onChange={handleChange}
      >
        <option value="">Select</option>
        <option>Male</option>
        <option>Female</option>
        <option>Other</option>
      </select>

      </div>

      <div className="col-md-6">
      <label>Experience</label>

      <input
        id="experience"
        className="form-control"
        value={doctor.experience}
        onChange={handleChange}
      />

      </div>

      <div className="col-md-6">
      <label>Specialization</label>

      <Select
        options={specializations}
        isMulti
        value={doctor.specialization}
        onChange={(selected) =>
          setDoctor({ ...doctor, specialization: selected })
        }
      />

      </div>

      <div className="col-md-6">
      <label>Clinic</label>

      <Select
        options={clinics}
        isMulti
        value={doctor.clinic}
        onChange={(selected) =>
          setDoctor({ ...doctor, clinic: selected })
        }
      />

      </div>

      <div className="col-md-6">
      <label>Consult Price</label>

      <input
        id="consult_price"
        type="number"
        className="form-control"
        value={doctor.consult_price}
        onChange={handleChange}
      />

      </div>

      <div className="col-md-6">
      <label>Video Call Price</label>

      <input
        id="videocall_price"
        type="number"
        className="form-control"
        value={doctor.videocall_price}
        onChange={handleChange}
      />

      </div>
      <div className="col-md-6">
      <label>phone</label>

      <input
        id="phone"
        type="text"
        className="form-control"
        value={doctor.phone}
        onChange={handleChange}
      />

      </div>

      
      <div className="col-md-6">

        <label>Appointment Slot Duration</label>

        <select
          id="timeslot"
          className="form-select"
          value={doctor.timeslot}
          onChange={handleChange}
        >
          <option value="">Select Slot</option>
          <option value="10">10 Minutes</option>
          <option value="15">15 Minutes</option>
          <option value="20">20 Minutes</option>
          <option value="30">30 Minutes</option>
        </select>

      </div>

      <div className="col-md-12">
      <label>Short Description</label>

      <textarea
        id="short_desc"
        rows="3"
        className="form-control"
        value={doctor.short_desc}
        onChange={handleChange}
      ></textarea>

      </div>

      </div>
      </div>
      </div>

      <div className="card mt-3">
      <div className="card-body">

      <label>Description</label>

      <SunEditor
        setContents={doctor.description}
        onChange={(content) =>
          setDoctor({ ...doctor, description: content })
        }
        setOptions={{ height: 300 }}
      />

      </div>
      </div>

      <div className="card mt-3">
      <div className="card-body">

      {existingImages.length > 0 && (
        <div className="d-flex gap-3 mb-3">
          {existingImages.map((img, i) => (
            <img
              key={i}
              src={`${API_BASE_URL}public/doctorimages/${img}`}
              alt=""
              style={{
                width: "100px",
                height: "100px",
                objectFit: "cover"
              }}
            />
          ))}
        </div>
      )}

      <input
        type="file"
        className="form-control"
        multiple
        onChange={handleFileChange}
      />

      </div>
      </div>

      <div className="text-end mt-4 mb-4">
      <button className="btn btn-success">
      Update Doctor
      </button>
      </div>

      </form>

      </div>
      </div>
      </div>

      <Footer />

    </div>

  );

};

export default DoctorEdit;