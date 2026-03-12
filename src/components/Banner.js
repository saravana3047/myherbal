import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import Header from "./Header";
import Footer from "./Footer";
import API_BASE_URL from "../Config";

const Banner = () => {
  const [loading, setLoading] = useState(false);
  const [banners, setBanners] = useState([]);
  const [filteredBanners, setFilteredBanners] = useState([]);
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

  // 🔹 Fetch Banners
  const fetchBanners = () => {
    setLoading(true);
    fetch(`${API_BASE_URL}api/banners`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status && Array.isArray(data.data)) {
          setBanners(data.data);
          setFilteredBanners(data.data);
         
        } else {
          console.error("Unexpected response format:", data);
        }
      })
      .catch((err) => console.error("Error fetching banners:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  // 🔹 Search filter
  useEffect(() => {
    const result = banners.filter((cat) => {
      return (
        cat.name?.toLowerCase().includes(filterText.toLowerCase()) ||
         cat.id?.toLowerCase().includes(filterText.toLowerCase()) ||
        cat.status?.toLowerCase().includes(filterText.toLowerCase())
      );
    });
    setFilteredBanners(result);
  }, [filterText, banners]);

  // 🔹 Change Status
  const handleStatusChange = (id, currentStatus) => {
    const newStatus = currentStatus === "Active" ? "InActive" : "Active";
    if (!window.confirm(`Change status to ${newStatus}?`)) return;

    fetch(`${API_BASE_URL}api/banners/status/${id}`, {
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
          fetchBanners();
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

  // 🔹 Add or Update Banner
  const handleSaveBanner = (e) => {
    e.preventDefault();
    setMessage("");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("is_home", 1);
    formData.append("status", status);
    if (image) formData.append("image", image);

    const url = isEditMode
      ? `${API_BASE_URL}api/banners/${editSlug}`
      : `${API_BASE_URL}api/banners`;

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
              ? "Banner updated successfully!"
              : "Banner added successfully!"
          );
          setMessageType("success");
          setName("");
          setStatus("Active");
          setImage(null);
          setPreview(null);
          setIsEditMode(false);
          fetchBanners();

          // Close modal
         
           setTimeout(() => {
            const modalEl = document.getElementById("addBannerModal");
            const modalInstance = window.bootstrap.Modal.getInstance(modalEl);

            if (modalInstance) {
              modalInstance.hide();
            }
 
            document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
 
            document.body.classList.remove('modal-open');
            document.body.style.removeProperty('padding-right');

          }, 500);

        } else {
          setMessageAlert("Failed to save banner.");
          setMessageType("danger");
        }
      })
      .catch((err) => {
        console.error("Error saving banner:", err);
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

  // 🔹 Edit Banner
  const handleEdit = (row) => {
    setIsEditMode(true);
    setEditSlug(row.id);
    setName(row.name);
    setStatus(row.status);
    setPreview(row.image ? `${API_BASE_URL}public/banner/${row.image}` : `${API_BASE_URL}public/noimage.jpg`);
    setImage(null);

    const modalEl = document.getElementById("addBannerModal");
    const modal = new window.bootstrap.Modal(modalEl);
    modal.show();
  };

  // 🔹 Delete Banner
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this banner?"))
      return;

    fetch(`${API_BASE_URL}api/banners/${id}`, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          setMessageAlert("Banner deleted successfully!");
          setMessageType("success");
          fetchBanners();
        } else {
          setMessageAlert("Failed to delete banner.");
          setMessageType("danger");
        }
      })
      .catch((err) => {
        console.error("Error deleting banner:", err);
        setMessageAlert("Error deleting banner.");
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
              ? `${API_BASE_URL}public/banner/${row.image}`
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
      name: "ID",
      selector: (row) => row.id,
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
            title="Edit Banner"
          >
            <i className="mdi mdi-pencil"></i>
          </button>
          <button
            className="btn btn-sm btn-label-danger btn-icon"
            onClick={() => handleDelete(row.id)}
            title="Delete Banner"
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
                    <h4 className="mb-sm-0">Banner</h4>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-12">
                  <div className="card">
                    <div className="card-header d-flex align-items-center">
                      <h4 className="card-title mb-0">Banner List</h4>
                      <button
                        type="button"
                        className="btn btn-primary ms-auto"
                        data-bs-toggle="modal"
                        data-bs-target="#addBannerModal"
                        onClick={() => {
                          setIsEditMode(false);
                          setName("");
                          setStatus("Active");
                          setImage(null);
                          setPreview(null);
                        }}
                      >
                        <i className="mdi mdi-plus me-1"></i>Add Banner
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
                        data={filteredBanners}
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
            id="addBannerModal"
            tabIndex="-1"
            aria-labelledby="addEventModalLabel"
            aria-hidden="true"
          >
            <div className="modal-dialog modal-dialog-centered">
              <form id="addEventForm" onSubmit={handleSaveBanner}>
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title" id="addEventModalLabel">
                      {isEditMode ? "Edit Banner" : "Add New Banner"}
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
                          placeholder="Banner name"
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
                      {isEditMode ? "Update Banner" : "Add Banner"}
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

export default Banner;
