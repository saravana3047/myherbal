import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import Header from "./Header";
import Footer from "./Footer";
import API_BASE_URL from "../Config";

const Medicinetype = () => {
  const [loading, setLoading] = useState(false);
  const [medicinetype, setMedicinetype] = useState([]);
  const [filteredMedicinetype, setFilteredMedicinetype] = useState([]);
  const [filterText, setFilterText] = useState("");

  const [name, setName] = useState("");
  const [status, setStatus] = useState("Active");
  const [message, setMessage] = useState("");

  const [messagealert, setMessageAlert] = useState("");
  const [messageType, setMessageType] = useState("");

  const [isEditMode, setIsEditMode] = useState(false);
  const [editSlug, setEditSlug] = useState(null);

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const token = localStorage.getItem("authToken");

  // 🔹 Image preview handler
  useEffect(() => {
    if (!image) {
      setPreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(image);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [image]);

  // 🔹 Fetch Medicinetype
  const fetchMedicinetype = () => {
    setLoading(true);
    fetch(`${API_BASE_URL}api/medicinetype`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status && Array.isArray(data.data)) {
          setMedicinetype(data.data);
          setFilteredMedicinetype(data.data);
        } else {
          console.error("Unexpected response format:", data);
        }
      })
      .catch((err) => console.error("Error fetching medicinetype:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchMedicinetype();
  }, []);

  // 🔹 Search filter
  useEffect(() => {
    const result = medicinetype.filter((cat) => {
      return (
        cat.name?.toLowerCase().includes(filterText.toLowerCase()) ||
        cat.id?.toLowerCase().includes(filterText.toLowerCase()) ||
        cat.status?.toLowerCase().includes(filterText.toLowerCase())
      );
    });
    setFilteredMedicinetype(result);
  }, [filterText, medicinetype]);

  // 🔹 Change Status
  const handleStatusChange = (id, currentStatus) => {
    const newStatus = currentStatus === "Active" ? "InActive" : "Active";
    if (!window.confirm(`Change status to ${newStatus}?`)) return;

    fetch(`${API_BASE_URL}api/medicinetype/status/${id}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          setMessageAlert(`Status updated to ${newStatus} successfully!`);
          setMessageType("success");
          fetchMedicinetype();
        } else {
          setMessageAlert("Failed to update status.");
          setMessageType("danger");
        }
      })
      .catch((err) => {
        console.error("Error updating status:", err);
        setMessageAlert("Error while updating status.");
        setMessageType("danger");
      })
      .finally(() => {
        setTimeout(() => {
          setMessageAlert("");
          setMessageType("");
        }, 4000);
      });
  };

  // 🔹 Add or Update Medicinetype
  const handleSaveMedicinetype = (e) => {
    e.preventDefault();
    setMessage("");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("is_home", 1);
    formData.append("status", status);
    if (image) formData.append("image", image);

    const url = isEditMode
      ? `${API_BASE_URL}api/medicinetype/${editSlug}`
      : `${API_BASE_URL}api/medicinetype`;

    const method = "POST";

    fetch(url, {
      method,
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === true) {
          setMessageAlert(
            isEditMode
              ? "Medicinetype updated successfully!"
              : "Medicinetype added successfully!"
          );
          setMessageType("success");
          setName("");
          setStatus("Active");
          setImage(null);
          setPreview(null);
          setIsEditMode(false);
          fetchMedicinetype();
 
          setTimeout(() => {
            const modalEl = document.getElementById("addMedicinetypeModal");
            const modalInstance = window.bootstrap.Modal.getInstance(modalEl);

            if (modalInstance) {
              modalInstance.hide();
            }
 
            document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
 
            document.body.classList.remove('modal-open');
            document.body.style.removeProperty('padding-right');

          }, 500);

        } else {
          setMessageAlert("Failed to save medicinetype.");
          setMessageType("danger");
        }
      })
      .catch((err) => {
        console.error("Error saving medicinetype:", err);
        setMessageAlert("Something went wrong!");
        setMessageType("danger");
      })
      .finally(() => {
        setTimeout(() => {
          setMessageAlert("");
          setMessageType("");
        }, 4000);
      });
  };

  // 🔹 Edit Medicinetype
  const handleEdit = (row) => {
    setIsEditMode(true);
    setEditSlug(row.id);
    setName(row.name);
    setStatus(row.status);
    setPreview(row.image ? `${API_BASE_URL}public/medicinetype/${row.image}` : `${API_BASE_URL}public/noimage.jpg`);
    setImage(null);

    const modalEl = document.getElementById("addMedicinetypeModal");
    const modal = new window.bootstrap.Modal(modalEl);
    modal.show();
  };

  // 🔹 Delete Medicinetype
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this medicinetype?"))
      return;

    fetch(`${API_BASE_URL}api/medicinetype/${id}`, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          setMessageAlert("Medicinetype deleted successfully!");
          setMessageType("success");
          fetchMedicinetype();
        } else {
          setMessageAlert("Failed to delete medicinetype.");
          setMessageType("danger");
        }
      })
      .catch((err) => {
        console.error("Error deleting medicinetype:", err);
        setMessageAlert("Error deleting medicinetype.");
        setMessageType("danger");
      })
      .finally(() => {
        setTimeout(() => {
          setMessageAlert("");
          setMessageType("");
        }, 4000);
      });
  };

  // 🔹 Table Columns
  const columns = [
    {
      name: "ID",
      selector: (row) => row.id,
      sortable: true,
      width: "80px",
    },
    {
      name: "Name",
      selector: (row) => row.name,
      sortable: true,
    },
    {
      name: "Status",
      cell: (row) => (
        <span
          onClick={() => handleStatusChange(row.id, row.status)}
          style={{
            color: row.status === "Active" ? "green" : "red",
            fontWeight: "bold",
            cursor: "pointer",
            textDecoration: "underline",
          }}
          title="Click to change status"
        >
          {row.status}
        </span>
      ),
    },
    {
      name: "Created At",
      selector: (row) => new Date(row.created_at).toLocaleDateString("en-IN"),
    },
    {
      name: "Actions",
      cell: (row) => (
        <div className="d-flex gap-2">
          <button
            className="btn btn-sm btn-label-primary btn-icon"
            onClick={() => handleEdit(row)}
            title="Edit Medicinetype"
          >
            <i className="mdi mdi-pencil"></i>
          </button>
          <button
            className="btn btn-sm btn-label-danger btn-icon"
            onClick={() => handleDelete(row.id)}
            title="Delete Medicinetype"
          >
            <i className="mdi mdi-delete"></i>
          </button>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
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
            <div className="container-fluid">
              <div className="row">
                <div className="col-12">
                  <div className="page-title-box d-flex align-items-center justify-content-between">
                    <h4 className="mb-sm-0">Medicine Type</h4>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-12">
                  <div className="card">
                    <div className="card-header d-flex align-items-center">
                      <h4 className="card-title mb-0">Medicine Type List</h4>
                      <button
                        type="button"
                        className="btn btn-primary ms-auto"
                        data-bs-toggle="modal"
                        data-bs-target="#addMedicinetypeModal"
                        onClick={() => {
                          setIsEditMode(false);
                          setName("");
                          setStatus("Active");
                          setImage(null);
                          setPreview(null);
                        }}
                      >
                        <i className="mdi mdi-plus me-1"></i>Add Medicine Type
                      </button>
                    </div>

                    <div className="card-body">
                      {messagealert && (
                        <div
                          className={`alert alert-${messageType} alert-dismissible fade show`}
                          role="alert"
                        >
                          {messagealert}
                          <button
                            type="button"
                            className="btn-close"
                            onClick={() => setMessageAlert("")}
                          ></button>
                        </div>
                      )}

                      <div style={{ marginBottom: "15px" }}>
                        <input
                          type="text"
                          placeholder="Filter by name, id or status"
                          className="form-control"
                          value={filterText}
                          onChange={(e) => setFilterText(e.target.value)}
                          style={{ maxWidth: "300px" }}
                        />
                      </div>

                      <DataTable
                        className="table-bordered table-striped dt-responsive nowrap"
                        columns={columns}
                        data={filteredMedicinetype}
                        pagination
                        highlightOnHover
                        responsive
                        striped
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 🔹 Add/Edit Modal */}
          <div
            className="modal fade"
            id="addMedicinetypeModal"
            tabIndex="-1"
            aria-labelledby="addEventModalLabel"
            aria-hidden="true"
          >
            <div className="modal-dialog modal-dialog-centered">
              <form id="addEventForm" onSubmit={handleSaveMedicinetype}>
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title" id="addEventModalLabel">
                      {isEditMode ? "Edit Medicinetype" : "Add New Medicinetype"}
                    </h5>
                    <button
                      type="button"
                      className="btn-close"
                      data-bs-dismiss="modal"
                      aria-label="Close"
                    ></button>
                  </div>

                  <div className="modal-body">
                    <div className="row g-4">
                      <div className="col-12">
                        <label htmlFor="name" className="form-label">
                          Name
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="name"
                          placeholder="Medicinetype name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>
 

                      <div className="col-6">
                        <label className="form-label">Status</label>
                        <select
                          className="form-select"
                          id="statusData"
                          name="status"
                          value={status}
                          onChange={(e) => setStatus(e.target.value)}
                        >
                          <option value="Active">Active</option>
                          <option value="InActive">Inactive</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-light"
                      data-bs-dismiss="modal"
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      {isEditMode ? "Update Medicinetype" : "Add Medicinetype"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <Footer />
        </div>
      </div>
    </>
  );
};

export default Medicinetype;
