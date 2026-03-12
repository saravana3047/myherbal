import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import Header from "../Header";
import Footer from "../Footer";
import API_BASE_URL from "../../Config";
import { Link } from "react-router-dom";

const DoctorBookings = () => {

  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [filterText, setFilterText] = useState("");
  const [messagealert, setMessageAlert] = useState("");
  const [messageType, setMessageType] = useState("");

  const token = localStorage.getItem("authToken");

  const fetchDoctors = () => {

    setLoading(true);

    fetch(`${API_BASE_URL}api/doctor-bookings`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {

        if (data.status && Array.isArray(data.data)) {

          setDoctors(data.data);
          setFilteredDoctors(data.data);

        }

      })
      .catch((err) => console.error("Error fetching doctors:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  useEffect(() => {

    // const result = doctors.filter((p) =>
    //   p?.doctor_data.name?.toLowerCase().includes(filterText.toLowerCase())
    // );

    const result = doctors.filter((p) => {

      const search = filterText.toLowerCase();

      return (
        p?.doctor_data?.name?.toLowerCase().includes(search) ||
        p?.booking_date?.toLowerCase().includes(search) ||
        p?.booking_time?.toLowerCase().includes(search) ||
        p?.patient_name?.toLowerCase().includes(search) ||
        p?.mobile?.toLowerCase().includes(search) ||
        p?.status?.toLowerCase().includes(search)
      );

    });

    setFilteredDoctors(result);

  }, [filterText, doctors]);

  const handleStatusChange = (id, currentStatus) => {

    const newStatus = currentStatus === "Booked" ? "Confirmed" : "Booked";

    if (!window.confirm(`Change status to ${newStatus}?`)) return;

    fetch(`${API_BASE_URL}api/doctorbookings/status/${id}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {

        if (data.status) {

          setMessageAlert(`Status updated to ${newStatus}`);
          setMessageType("success");

          fetchDoctors();

        } else {

          setMessageAlert("Failed to update status.");
          setMessageType("danger");

        }

      })
      .finally(() => {

        setTimeout(() => {

          setMessageAlert("");
          setMessageType("");

        }, 4000);

      });
  };

  const handleDelete = (id) => {

    if (!window.confirm("Delete this Doctor Bookings?")) return;

    fetch(`${API_BASE_URL}api/doctorbookings/${id}`, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {

        if (data.status) {

          setMessageAlert("Doctor Bookings deleted successfully!");
          setMessageType("success");

          fetchDoctors();

        } else {

          setMessageAlert("Failed to delete doctor Bookings.");
          setMessageType("danger");

        }

      });
  };

  const columns = [

    {
      name: "ID",
      selector: (row) => row.id,
      sortable: true,
      width: "70px",
    }, 

    {
      name: "Doctor Name",
      selector: (row) => row.doctor_data?.name,
      sortable: true,
      wrap: true,
    },

    {
      name: "Booking Date",
      selector: (row) => row.booking_date || "—",
      sortable: true,
      width: "120px",
    },

    {
      name: "Patient Name",
      selector: (row) => row.patient_name || "—",
      sortable: true,
      width: "150px",
    },

    {
      name: "Mobile",
      selector: (row) => row.mobile || "—",
      sortable: true,
      width: "150px",
    },
 
    {
      name: "Status",
      cell: (row) => (
        <span
          style={{
            color: row.status === "Booked" ? "green" : "red",
            fontWeight: "bold",
            cursor: "pointer",
            textDecoration: "underline",
          }}
          onClick={() => handleStatusChange(row.id, row.status)}
        >
          {row.status}
        </span>
      ),
      width: "110px",
    },

    {
      name: "Created",
      selector: (row) =>
        row.created_at
          ? new Date(row.created_at).toLocaleDateString("en-GB")
          : "—",
      sortable: true,
      width: "120px",
    },

    {
      name: "Actions",
      cell: (row) => (
        <>
          
          <button
            className="btn btn-sm btn-label-danger btn-icon"
            onClick={() => handleDelete(row.id)}
          >
            <i className="mdi mdi-delete"></i>
          </button>
        </>
      ),
      width: "120px",
    },
  ];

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

            <div className="card">

              <div className="card-header d-flex align-items-center">

                <h4 className="card-title mb-0">Doctor Bookings List</h4>

               

              </div>

              <div className="card-body">

                {messagealert && (
                  <div className={`alert alert-${messageType}`}>
                    {messagealert}
                  </div>
                )}

                <input
                  type="text"
                  placeholder="Search Doctor"
                  value={filterText}
                  onChange={(e) => setFilterText(e.target.value)}
                  className="form-control mb-3"
                  style={{ maxWidth: "300px" }}
                />

                <DataTable
                  columns={columns}
                  data={filteredDoctors}
                  pagination
                  highlightOnHover
                  striped
                  responsive
                  persistTableHead
                />

              </div>

            </div>

          </div>

        </div>

      </div>

      <Footer />

    </div>

  );
};

export default DoctorBookings;