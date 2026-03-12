import React, { useState, useEffect } from "react";
import Header from "../Header";
import Footer from "../Footer";
import API_BASE_URL from "../../Config";
import { useNavigate } from "react-router-dom";
import SunEditor from "suneditor-react";
import "suneditor/dist/css/suneditor.min.css";
import Select from "react-select";

const DoctorAdd = () => {

  const navigate = useNavigate();
  const token = localStorage.getItem("authToken");

  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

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
     timeslot: "15",
     phone:""
  });

  useEffect(() => {
    fetchDepartments();
    fetchSpecializations();
    fetchClinics();
  }, []);

  const fetchDepartments = async () => {

    const res = await fetch(`${API_BASE_URL}api/department`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();

    if (data.status) {
      setDepartments(
        data.data.map((d) => ({
          value: d.id,
          label: d.name,
        }))
      );
    }
  };

  const fetchSpecializations = async () => {

    const res = await fetch(`${API_BASE_URL}api/specialization`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();

    if (data.status) {
      setSpecializations(
        data.data.map((d) => ({
          value: d.id,
          label: d.name,
        }))
      );
    }
  };

  const fetchClinics = async () => {

    const res = await fetch(`${API_BASE_URL}api/clinic`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();

    if (data.status) {
      setClinics(
        data.data.map((d) => ({
          value: d.id,
          label: d.name,
        }))
      );
    }
  };

  const handleChange = (e) => {

    const { id, value } = e.target;

    setDoctor({
      ...doctor,
      [id]: value,
    });

  };

  const handleFileChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const validateForm = () => {

    let newErrors = {};

    if (!doctor.name) newErrors.name = "Doctor name required";
    if (!doctor.department) newErrors.department = "Department required";
    if (!doctor.gender) newErrors.gender = "Gender required";
    if (!doctor.consult_price) newErrors.consult_price = "Consult price required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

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
      doctor.specialization.map((s) => s.value).join(",")
    );

    formData.append(
      "clinic",
      doctor.clinic.map((c) => c.value).join(",")
    );

    images.forEach((file, i) => {
      formData.append(`images[${i}]`, file);
    });

    try {

      const response = await fetch(`${API_BASE_URL}api/doctors`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (data.status) {

        alert("Doctor created successfully");

        navigate("/doctor");

      } else {

        setMessage("Failed to create doctor");

      }

    } catch (error) {

      console.error(error);
      setMessage("Something went wrong");

    } finally {

      setLoading(false);

    }
  };

  return (

    <div id="layout-wrapper">

      <Header />

      {loading && (
        <div className="overlay">
          <div className="spinner"></div>
        </div>
      )}

      <div className="main-content">

        <div className="page-content">

          <div className="container-fluid">

            <form onSubmit={handleSubmit}>

              <h4 className="mb-4">Create Doctor</h4>

              <div className="card">
                <div className="card-body">

                  <div className="row g-4">

                    <div className="col-md-6">
                      <label>Doctor Name *</label>
                      <input
                        id="name"
                        className="form-control"
                        value={doctor.name}
                        onChange={handleChange}
                      />
                      {errors.name && (
                        <div className="text-danger">{errors.name}</div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label>Department *</label>

                      <Select
                        options={departments}
                        onChange={(selected) =>
                          setDoctor({
                            ...doctor,
                            department: selected.value,
                          })
                        }
                      />

                    </div>

                    <div className="col-md-6">
                      <label>Gender *</label>

                      <select
                        id="gender"
                        className="form-select"
                        value={doctor.gender}
                        onChange={handleChange}
                      >
                        <option value="">Select Gender</option>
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
                        isSearchable
                        onChange={(selected) =>
                          setDoctor({
                            ...doctor,
                            specialization: selected,
                          })
                        }
                      />

                    </div>

                    <div className="col-md-6">

                      <label>Clinic</label>

                      <Select
                        options={clinics}
                        isMulti
                        isSearchable
                        onChange={(selected) =>
                          setDoctor({
                            ...doctor,
                            clinic: selected,
                          })
                        }
                      />

                    </div>

                    <div className="col-md-6">

                      <label>Consult Price *</label>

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

                     <div className="col-md-6">

                      <label>Phone</label>

                      <input
                        id="phone"
                        type="text"
                        className="form-control"
                        value={doctor.phone}
                        onChange={handleChange}
                      />

                    </div>
                    

                    <div className="col-md-12">

                      <label>Short Description</label>

                      <textarea
                        id="short_desc"
                        className="form-control"
                        rows="3"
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
                      setDoctor({
                        ...doctor,
                        description: content,
                      })
                    }
                    setOptions={{ height: 300 }}
                  />

                </div>
              </div>

              <div className="card mt-3">
                <div className="card-body">

                  <label>Doctor Images</label>

                  <input
                    type="file"
                    className="form-control"
                    multiple
                    onChange={handleFileChange}
                  />

                </div>
              </div>

              <div className="text-end mt-4 mb-4">

                <button className="btn btn-primary">
                  Create Doctor
                </button>

              </div>

              {message && (
                <p className="text-danger">{message}</p>
              )}

            </form>

          </div>

        </div>

      </div>

      <Footer />

    </div>
  );
};

export default DoctorAdd;