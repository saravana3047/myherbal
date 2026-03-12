import React, { useState, useEffect } from "react";
import Header from "../Header";
import Footer from "../Footer";
import API_BASE_URL from "../../Config";
import {  useParams } from "react-router-dom";
import Select from "react-select";

const DoctorAvailabilityAdd = () => {

  const token = localStorage.getItem("authToken");
   const { id } = useParams();
  const [doctors, setDoctors] = useState([]);
  const [doctor, setDoctor] = useState(null);

  const [availability, setAvailability] = useState([
    { day: "", from: "", to: "" }
  ]);

  useEffect(() => {
    fetchDoctors();
     if (id) {
      fetchAvailability();
    }
  }, []);

   const fetchDoctors = async () => {

  const res = await fetch(`${API_BASE_URL}api/doctors`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await res.json();

  if (data.status) {

    const doctorOptions = data.data.map((d) => ({
      value: d.id,
      label: d.name,
    }));

    setDoctors(doctorOptions);

    // set default doctor from URL
    if (id) {
      const selectedDoctor = doctorOptions.find(
        (doc) => doc.value.toString() === id
      );
      setDoctor(selectedDoctor);
    }

  }

};

const fetchAvailability = async () => {

  const res = await fetch(`${API_BASE_URL}api/doctor-availabilityfetch/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await res.json();

  if (data.status && data.data.length > 0) {

    const slots = data.data.map((d) => ({
      day: d.day,
      from: d.from_time,
      to: d.to_time,
    }));

    setAvailability(slots);

  }

};

  const handleAvailabilityChange = (index, field, value) => {

    const updated = [...availability];
    updated[index][field] = value;

    setAvailability(updated);

  };

  const addSlot = () => {

    setAvailability([
      ...availability,
      { day: "", from: "", to: "" }
    ]);

  };

  const removeSlot = (index) => {

    const updated = availability.filter((_, i) => i !== index);
    setAvailability(updated);

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const payload = {
      doctor_id: doctor?.value,
      availability: availability
    };

    const res = await fetch(`${API_BASE_URL}api/doctor-availability`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (data.status) {
      alert("Availability added successfully");
    }

  };

  return (

    <div id="layout-wrapper">

      <Header />

      <div className="main-content">

        <div className="page-content">

          <div className="container-fluid">

            <form onSubmit={handleSubmit}>

              <h4 className="mb-4">Doctor Availability</h4>

              <div className="card">
                <div className="card-body">

                  <div className="row g-4">

                    <div className="col-md-6">

                      <label>Select Doctor</label>
    
                      <Select
                        options={doctors}
                        value={doctor}
                        onChange={(selected) => setDoctor(selected)}
                      />

                    </div>

                  </div>

                </div>
              </div>


              <div className="card mt-3">

                <div className="card-body">

                  <h5 className="mb-3">Availability Slots</h5>

                  {availability.map((slot, index) => (

                    <div className="row g-3 align-items-end mb-3" key={index}>

                      <div className="col-md-4">

                        <label>Day</label>

                        <select
                          className="form-select"
                          value={slot.day}
                          onChange={(e) =>
                            handleAvailabilityChange(
                              index,
                              "day",
                              e.target.value
                            )
                          }
                        >
                          <option value="">Select Day</option>
                          <option>Monday</option>
                          <option>Tuesday</option>
                          <option>Wednesday</option>
                          <option>Thursday</option>
                          <option>Friday</option>
                          <option>Saturday</option>
                          <option>Sunday</option>
                        </select>

                      </div>

                      <div className="col-md-3">

                        <label>From Time</label>

                        <input
                          type="time"
                          className="form-control"
                          value={slot.from}
                          onChange={(e) =>
                            handleAvailabilityChange(
                              index,
                              "from",
                              e.target.value
                            )
                          }
                        />

                      </div>

                      <div className="col-md-3">

                        <label>To Time</label>

                        <input
                          type="time"
                          className="form-control"
                          value={slot.to}
                          onChange={(e) =>
                            handleAvailabilityChange(
                              index,
                              "to",
                              e.target.value
                            )
                          }
                        />

                      </div>

                      <div className="col-md-2">

                        <button
                          type="button"
                          className="btn btn-danger"
                          onClick={() => removeSlot(index)}
                        >
                          Remove
                        </button>

                      </div>

                    </div>

                  ))}

                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={addSlot}
                  >
                    Add Slot
                  </button>

                </div>

              </div>


              <div className="text-end mt-4 mb-4">

                <button className="btn btn-primary">
                  Save Availability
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

export default DoctorAvailabilityAdd;