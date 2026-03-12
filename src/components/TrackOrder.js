import React, { useEffect, useState,useCallback } from "react";

import { useParams } from "react-router-dom";
import DataTable from "react-data-table-component";
import Header from "./Header";
import Footer from "./Footer";
import API_BASE_URL from "../Config";

const TrackOrder = () => {
  const { orderid } = useParams(); // orderid passed from route
  const [loading, setLoading] = useState(false);
  const [trackOrders, setTrackOrders] = useState([]);
  const [messageAlert, setMessageAlert] = useState("");
  const [messageType, setMessageType] = useState("");
  const [trackStatus, setTrackStatus] = useState("");
  const [trackDescription, setTrackDescription] = useState("");

  const token = localStorage.getItem("authToken");

 const fetchTrackOrders = useCallback(() => {
  setLoading(true);
  fetch(`${API_BASE_URL}api/trackorder/${orderid}`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.status) {
        setTrackOrders(data.data);
      } else {
        setTrackOrders([]);
      }
    })
    .catch((err) => console.error("Error fetching:", err))
    .finally(() => setLoading(false));
}, [orderid, token]); // dependencies here


  //  const fetchTrackOrders = () => {
  //   setLoading(true);
  //   fetch(`${API_BASE_URL}trackorder/${orderid}`, {
  //     headers: {
  //       Accept: "application/json",
  //       Authorization: `Bearer ${token}`,
  //     },
  //   })
  //     .then((res) => res.json())
  //     .then((data) => {
  //       if (data.status) {
  //         setTrackOrders(data.data);
  //       } else {
  //         setTrackOrders([]);
  //       }
  //     })
  //     .catch((err) => console.error("Error fetching:", err))
  //     .finally(() => setLoading(false));
  // };


  useEffect(() => {
    fetchTrackOrders();
  }, [orderid]);

  // ✅ Add Track Order
  const handleAddTrack = (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = {
      orderid: orderid,
      trackstatus: trackStatus,
      trackdescription: trackDescription,
    };

    fetch(`${API_BASE_URL}api/trackorder`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          setMessageType("success");
          setMessageAlert("Track order added successfully!");
          fetchTrackOrders();
          setTrackStatus("");
          setTrackDescription("");
          document.getElementById("closeAddModal").click();
        } else {
          setMessageType("danger");
          setMessageAlert("Failed to add track order.");
        }
      })
      .catch(() => {
        setMessageType("danger");
        setMessageAlert("Something went wrong.");
      })
      .finally(() => setLoading(false));
  };

  // ✅ Delete Track Order
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;

    setLoading(true);
    fetch(`${API_BASE_URL}api/trackorder/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          setMessageType("success");
          setMessageAlert("Track order deleted successfully!");
          fetchTrackOrders();
        } else {
          setMessageType("danger");
          setMessageAlert("Failed to delete record.");
        }
      })
      .catch(() => {
        setMessageType("danger");
        setMessageAlert("Something went wrong.");
      })
      .finally(() => setLoading(false));
  };

  const columns = [
    {
      name: "Track Status",
      selector: (row) => row.trackstatus,
      sortable: true,
    },
    {
      name: "Description",
      selector: (row) => row.trackdescription,
    },
    {
      name: "Created At",
      selector: (row) => new Date(row.created_at).toLocaleString(),
    },
    {
      name: "Action",
      cell: (row) => (
        <button
          className="btn btn-danger btn-sm"
          onClick={() => handleDelete(row.id)}
        >
          Delete
        </button>
      ),
    },
  ];

  return (
    <>
      <div id="layout-wrapper">
      <Header />
      {loading && (
          <div className="overlay">
            <div className="spinner"></div>
          </div>
        )}
        <div className="main-content">
          <div className="page-content">
      <div className="container-fluid px-4">
        <div className="card mt-4">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h4>Track Order - {orderid}</h4>
            <button
              className="btn btn-primary"
              data-bs-toggle="modal"
              data-bs-target="#addTrackModal"
            >
              + Add Track
            </button>
          </div>

          {messageAlert && (
            <div style={{width:"90%"}} className={`alert alert-${messageType} m-3`} role="alert">
              {messageAlert}
            </div>
          )}

          <div className="card-body">
            <DataTable
              columns={columns}
              data={trackOrders}
              progressPending={loading}
              pagination
              highlightOnHover
              noDataComponent="No track orders found for this order."
            />
          </div>
        </div>
      </div>
      </div>

      {/* ✅ Add Modal */}
      <div
        className="modal fade"
        id="addTrackModal"
        tabIndex="-1"
        aria-labelledby="addTrackModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Add Track Order</h5>
              <button
                type="button"
                className="btn-close"
                id="closeAddModal"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <form onSubmit={handleAddTrack}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Track Status</label>
                  <select
                    className="form-control"
                    value={trackStatus}
                    onChange={(e) => setTrackStatus(e.target.value)}
                    required
                  >
                    <option value="">-- Select Status --</option>
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>

                </div>
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={trackDescription}
                    onChange={(e) => setTrackDescription(e.target.value)}
                  ></textarea>
                </div>
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-primary">
                  {loading ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
      </div>
      </div>
    </>
  );
};

export default TrackOrder;
