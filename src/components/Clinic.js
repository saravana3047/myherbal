import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import Header from "./Header";
import Footer from "./Footer";
import API_BASE_URL from "../Config";

const Clinic = () => {
  const [loading, setLoading] = useState(false);
  const [clinic, setCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [filterText, setFilterText] = useState("");

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  
  const [status, setStatus] = useState("Active");
  const [message, setMessage] = useState("");

  const [messagealert, setMessageAlert] = useState("");
  const [messageType, setMessageType] = useState("");

  const [isEditMode, setIsEditMode] = useState(false);
  const [editSlug, setEditSlug] = useState(null);

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(10);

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

  // 🔹 Fetch Categories
  const fetchCategories = (page = 1, size = perPage) => {
  setLoading(true);

  fetch(`${API_BASE_URL}api/clinic?page=${page}&per_page=${size}`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.status) {
        setCategories(data.data);
        setFilteredCategories(data.data);
        setTotalRows(data.pagination.total);
        setCurrentPage(data.pagination.current_page);
      }
    })
    .finally(() => setLoading(false));
};


  useEffect(() => {
    fetchCategories();
  }, []);

  const handlePageChange = (page) => {
  fetchCategories(page, perPage);
};

const handlePerRowsChange = (newPerPage, page) => {
  setPerPage(newPerPage);
  fetchCategories(page, newPerPage);
};

  // 🔹 Search filter
  useEffect(() => {
    const result = clinic.filter((cat) => {
      return (
        cat.name?.toLowerCase().includes(filterText.toLowerCase()) ||
        cat.slug?.toLowerCase().includes(filterText.toLowerCase()) ||
        cat.status?.toLowerCase().includes(filterText.toLowerCase())
      );
    });
    setFilteredCategories(result);
  }, [filterText, clinic]);

  // 🔹 Change Status
  const handleStatusChange = (slug, currentStatus) => {
    const newStatus = currentStatus === "Active" ? "InActive" : "Active";
    if (!window.confirm(`Change status to ${newStatus}?`)) return;

    fetch(`${API_BASE_URL}api/clinic/status/${slug}`, {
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
          fetchCategories();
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

  // 🔹 Add or Update Clinic
  const handleSaveClinic = (e) => {
    e.preventDefault();
    setMessage("");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("is_home", 1);
    formData.append("status", status);
    formData.append("address", address);
    
    if (image) formData.append("image", image);

    const url = isEditMode
      ? `${API_BASE_URL}api/clinic/${editSlug}`
      : `${API_BASE_URL}api/clinic`;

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
              ? "Clinic updated successfully!"
              : "Clinic added successfully!"
          );
          setMessageType("success");
          setName("");
          setAddress("");
          
          setStatus("Active");
          setImage(null);
          setPreview(null);
          setIsEditMode(false);
          fetchCategories();

          // Close modal
         

           setTimeout(() => {
            const modalEl = document.getElementById("addClinicModal");
            const modalInstance = window.bootstrap.Modal.getInstance(modalEl);

            if (modalInstance) {
              modalInstance.hide();
            }
 
            document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
 
            document.body.classList.remove('modal-open');
            document.body.style.removeProperty('padding-right');

          }, 500);

        } else {
          setMessageAlert("Failed to save clinic.");
          setMessageType("danger");
        }
      })
      .catch((err) => {
        console.error("Error saving clinic:", err);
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

  // 🔹 Edit Clinic
  const handleEdit = (row) => {
    setIsEditMode(true);
    setEditSlug(row.slug);
    setName(row.name);
    setAddress(row.address);
    
    setStatus(row.status);
    setPreview(row.image ? `${API_BASE_URL}public/clinic/${row.image}` : `${API_BASE_URL}public/noimage.jpg`);
    setImage(null);

    const modalEl = document.getElementById("addClinicModal");
    const modal = new window.bootstrap.Modal(modalEl);
    modal.show();
  };

  // 🔹 Delete Clinic
  const handleDelete = (slug) => {
    if (!window.confirm("Are you sure you want to delete this clinic?"))
      return;

    fetch(`${API_BASE_URL}api/clinic/${slug}`, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          setMessageAlert("Clinic deleted successfully!");
          setMessageType("success");
          fetchCategories();
        } else {
          setMessageAlert("Failed to delete clinic.");
          setMessageType("danger");
        }
      })
      .catch((err) => {
        console.error("Error deleting clinic:", err);
        setMessageAlert("Error deleting clinic.");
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
      name: "Image",
      cell: (row) => (
        <img
          src={
            row.image
              ? `${API_BASE_URL}public/clinic/${row.image}`
              : `${API_BASE_URL}public/noimage.jpg`
          }
          alt={row.name}
          style={{
            width: "50px",
            height: "50px",
            objectFit: "cover",
            borderRadius: "6px",
          }}
        />
      ),
      width: "80px",
    },
    {
      name: "Name",
      selector: (row) => row.name,
      sortable: true,
    },
    {
      name: "Slug",
      selector: (row) => row.slug,
    },
    {
      name: "Status",
      cell: (row) => (
        <span
          onClick={() => handleStatusChange(row.slug, row.status)}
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
            title="Edit Clinic"
          >
            <i className="mdi mdi-pencil"></i>
          </button>
          <button
            className="btn btn-sm btn-label-danger btn-icon"
            onClick={() => handleDelete(row.slug)}
            title="Delete Clinic"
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
                    <h4 className="mb-sm-0">Clinic</h4>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-12">
                  <div className="card">
                    <div className="card-header d-flex align-items-center">
                      <h4 className="card-title mb-0">Clinic List</h4>
                      <button
                        type="button"
                        className="btn btn-primary ms-auto"
                        data-bs-toggle="modal"
                        data-bs-target="#addClinicModal"
                        onClick={() => {
                          setIsEditMode(false);
                          setName("");
                          setAddress("");                          
                          setStatus("Active");
                          setImage(null);
                          setPreview(null);
                        }}
                      >
                        <i className="mdi mdi-plus me-1"></i>Add Clinic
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
                          placeholder="Filter by name, slug or status"
                          className="form-control"
                          value={filterText}
                          onChange={(e) => setFilterText(e.target.value)}
                          style={{ maxWidth: "300px" }}
                        />
                      </div>

                      <DataTable
                        className="table-bordered table-striped dt-responsive nowrap"
                       columns={columns}
                          data={filteredCategories}
                          pagination
                          paginationServer
                          paginationTotalRows={totalRows}
                          paginationPerPage={perPage}
                          onChangePage={handlePageChange}
                          onChangeRowsPerPage={handlePerRowsChange}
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
            id="addClinicModal"
            tabIndex="-1"
            aria-labelledby="addEventModalLabel"
            aria-hidden="true"
          >
            <div className="modal-dialog modal-dialog-centered">
              <form id="addEventForm" onSubmit={handleSaveClinic}>
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title" id="addEventModalLabel">
                      {isEditMode ? "Edit Clinic" : "Add New Clinic"}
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
                          placeholder="Clinic name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-12">
                        <label htmlFor="image" className="form-label">
                          Image
                        </label>
                        <input
                          type="file"
                          className="form-control"
                          id="image"
                          accept="image/*"
                          onChange={(e) => setImage(e.target.files[0])}
                        />
                        {preview && (
                          <img
                            src={preview}
                            alt="Preview"
                            style={{
                              width: "80px",
                              height: "80px",
                              marginTop: "10px",
                              borderRadius: "8px",
                              objectFit: "cover",
                              border: "1px solid #ccc",
                            }}
                          />
                        )}
                      </div>
                      <div className="col-12">
                        <label htmlFor="name" className="form-label">
                          Address
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="address"
                          placeholder="Clinic Address"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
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
                      {isEditMode ? "Update Clinic" : "Add Clinic"}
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

export default Clinic;
