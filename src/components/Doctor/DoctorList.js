import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import Header from "../Header";
import Footer from "../Footer";
import API_BASE_URL from "../../Config";
import { Link } from "react-router-dom";

const DoctorList = () => {

  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [filterText, setFilterText] = useState("");
  const [messagealert, setMessageAlert] = useState("");
  const [messageType, setMessageType] = useState("");

  const token = localStorage.getItem("authToken");

  const fetchDoctors = () => {

    setLoading(true);

    fetch(`${API_BASE_URL}api/doctors`, {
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

    const result = doctors.filter((p) =>
      p.name?.toLowerCase().includes(filterText.toLowerCase())
    );

    setFilteredDoctors(result);

  }, [filterText, doctors]);

  const handleStatusChange = (id, currentStatus) => {

    const newStatus = currentStatus === "Active" ? "Inactive" : "Active";

    if (!window.confirm(`Change status to ${newStatus}?`)) return;

    fetch(`${API_BASE_URL}api/doctors/status/${id}`, {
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

    if (!window.confirm("Delete this doctor?")) return;

    fetch(`${API_BASE_URL}api/doctors/${id}`, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {

        if (data.status) {

          setMessageAlert("Doctor deleted successfully!");
          setMessageType("success");

          fetchDoctors();

        } else {

          setMessageAlert("Failed to delete doctor.");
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
      name: "Image",
      cell: (row) => {

        let image = null;

        try {

          const imgs = JSON.parse(row.images);

          image = imgs[0];

        } catch {

          image = row.images;

        }

        return (
          <img
            src={
              image
                ? `${API_BASE_URL}public/doctorimages/${image}`
                : `${API_BASE_URL}public/noimage.jpg`
            }
            alt={row.name}
            style={{
              width: "70px",
              height: "70px",
              borderRadius: "8px",
              objectFit: "cover",
            }}
          />
        );
      },
      width: "100px",
    },

    {
      name: "Doctor Name",
      selector: (row) => row.name,
      sortable: true,
      wrap: true,
    },

    {
      name: "Department",
      selector: (row) => row.department || "—",
      sortable: true,
      width: "120px",
    },

    {
      name: "Gender",
      selector: (row) => row.gender || "—",
      sortable: true,
      width: "100px",
    },

    {
      name: "Experience",
      selector: (row) => row.experience || "—",
      sortable: true,
      width: "120px",
    },

    {
      name: "Consult Price",
      selector: (row) =>
        row.consult_price ? parseFloat(row.consult_price).toFixed(2) : "0.00",
      sortable: true,
      right: true,
      width: "140px",
    },

    {
      name: "Video Call Price",
      selector: (row) =>
        row.videocall_price
          ? parseFloat(row.videocall_price).toFixed(2)
          : "0.00",
      sortable: true,
      right: true,
      width: "150px",
    },

    {
      name: "Status",
      cell: (row) => (
        <span
          style={{
            color: row.status === "Active" ? "green" : "red",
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
          <Link
            to={`/doctor/edit/${row.id}`}
            className="btn btn-sm btn-label-primary btn-icon me-2"
          >
            <i className="mdi mdi-pencil"></i>
          </Link>
           <Link
            to={`/doctor/availablity/${row.id}`}
            className="btn btn-sm btn-label-warning btn-icon me-2"
          >
            <i className="mdi mdi-calendar-check"></i>
          </Link>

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

                <h4 className="card-title mb-0">Doctor List</h4>

                <Link to="/doctor/add" className="btn btn-primary ms-auto">
                  <i className="mdi mdi-plus me-1"></i>Add Doctor
                </Link>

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

export default DoctorList;