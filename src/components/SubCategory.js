import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import Header from "./Header";
import Footer from "./Footer";
import API_BASE_URL from "../Config";

const SubCategory = () => {
  const [loading, setLoading] = useState(false);
  const [subCategories, setSubCategories] = useState([]);
  const [filteredSubCategories, setFilteredSubCategories] = useState([]);
  const [filterText, setFilterText] = useState("");

  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [status, setStatus] = useState("Active");
  const [categories, setCategories] = useState([]);

  const [messagealert, setMessageAlert] = useState("");
  const [messageType, setMessageType] = useState("");

  const [isEditMode, setIsEditMode] = useState(false);
  const [editSlug, setEditSlug] = useState(null);

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const token = localStorage.getItem("authToken");

  // 🔹 Preview for image
  useEffect(() => {
    if (!image) {
      setPreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(image);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [image]);

  // 🔹 Fetch Subcategories
  const fetchSubCategories = () => {
    setLoading(true);
    fetch(`${API_BASE_URL}api/subcategories`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status && Array.isArray(data.data)) {
          setSubCategories(data.data);
          setFilteredSubCategories(data.data);
        }
      })
      .catch((err) => console.error("Error fetching subcategories:", err))
      .finally(() => setLoading(false));
  };

  // 🔹 Fetch Categories for dropdown
  const fetchCategories = () => {
    fetch(`${API_BASE_URL}api/categories_front`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status && Array.isArray(data.data)) {
          setCategories(data.data);
        }
      })
      .catch((err) => console.error("Error fetching categories:", err));
  };

  useEffect(() => {
    fetchSubCategories();
    fetchCategories();
  }, []);

  // 🔹 Search filter
  useEffect(() => {
    const result = subCategories.filter((sub) => {
      return (
        sub.name?.toLowerCase().includes(filterText.toLowerCase()) ||
        sub.slug?.toLowerCase().includes(filterText.toLowerCase()) ||
        sub.status?.toLowerCase().includes(filterText.toLowerCase()) ||
        sub.category_title.name?.toLowerCase().includes(filterText.toLowerCase())
      );
    });
    setFilteredSubCategories(result);
  }, [filterText, subCategories]);

  // 🔹 Change Status
  const handleStatusChange = (slug, currentStatus) => {
    const newStatus = currentStatus === "Active" ? "InActive" : "Active";
    if (!window.confirm(`Change status to ${newStatus}?`)) return;

    fetch(`${API_BASE_URL}api/subcategories/status/${slug}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          setMessageAlert(`Status updated to ${newStatus} successfully!`);
          setMessageType("success");
          fetchSubCategories();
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

  // 🔹 Add or Update Subcategory
  const handleSaveSubCategory = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("category_id", categoryId);
    formData.append("status", status);
    if (image) formData.append("image", image);

    const url = isEditMode
      ? `${API_BASE_URL}api/subcategories/${editSlug}`
      : `${API_BASE_URL}api/subcategories`;

     const method = "POST";
    // const method = isEditMode ? "PUT" : "POST";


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
              ? "Subcategory updated successfully!"
              : "Subcategory added successfully!"
          );
          setMessageType("success");
          setName("");
          setCategoryId("");
          setStatus("Active");
          setImage(null);
          setPreview(null);
          setIsEditMode(false);
          fetchSubCategories();

         

          setTimeout(() => {
            const modalEl = document.getElementById("addSubCategoryModal");
            const modalInstance = window.bootstrap.Modal.getInstance(modalEl);

            if (modalInstance) {
              modalInstance.hide();
            }
 
            document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
 
            document.body.classList.remove('modal-open');
            document.body.style.removeProperty('padding-right');

          }, 500);

        } else {
          setMessageAlert("Failed to save subcategory.");
          setMessageType("danger");
        }
      })
      .catch(() => {
        setMessageAlert("Error saving subcategory!");
        setMessageType("danger");
      })
      .finally(() => {
        setTimeout(() => {
          setMessageAlert("");
          setMessageType("");
        }, 4000);
      });
  };

  // 🔹 Edit Subcategory
  const handleEdit = (row) => {
    setIsEditMode(true);
    setEditSlug(row.slug);
    setName(row.name);
    setCategoryId(row.category_id);
    setStatus(row.status);
    setPreview(
      row.image
        ? `${API_BASE_URL}public/subcategory/${row.image}`
        : `${API_BASE_URL}public/noimage.jpg`
    );
    setImage(null);

    const modalEl = document.getElementById("addSubCategoryModal");
    const modal = new window.bootstrap.Modal(modalEl);
    modal.show();
  };

  // 🔹 Delete Subcategory
  const handleDelete = (slug) => {
    if (!window.confirm("Are you sure you want to delete this subcategory?"))
      return;

    fetch(`${API_BASE_URL}api/subcategories/${slug}`, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          setMessageAlert("Subcategory deleted successfully!");
          setMessageType("success");
          fetchSubCategories();
        } else {
          setMessageAlert("Failed to delete subcategory.");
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

  // 🔹 Table Columns
  const columns = [
    {
      name: "ID",
      selector: (row) => row.id,
      width: "80px",
    },
    {
      name: "Image",
      cell: (row) => (
        <img
          src={
            row.image
              ? `${API_BASE_URL}public/subcategory/${row.image}`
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
      name: "Category",
      selector: (row) => row.category_title?.name ?? "",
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
          >
            <i className="mdi mdi-pencil"></i>
          </button>
          <button
            className="btn btn-sm btn-label-danger btn-icon"
            onClick={() => handleDelete(row.slug)}
          >
            <i className="mdi mdi-delete"></i>
          </button>
        </div>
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
            <div className="container-fluid">
              <div className="page-title-box d-flex align-items-center justify-content-between">
                <h4 className="mb-sm-0">Subcategory</h4>
              </div>

              <div className="card">
                <div className="card-header d-flex align-items-center">
                  <h4 className="card-title mb-0">Subcategory List</h4>
                  <button
                    type="button"
                    className="btn btn-primary ms-auto"
                    data-bs-toggle="modal"
                    data-bs-target="#addSubCategoryModal"
                    onClick={() => {
                      setIsEditMode(false);
                      setName("");
                      setCategoryId("");
                      setStatus("Active");
                      setImage(null);
                      setPreview(null);
                    }}
                  >
                    <i className="mdi mdi-plus me-1"></i>Add Subcategory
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

                  <input
                    type="text"
                    placeholder="Filter by name, slug, category or status"
                    className="form-control mb-3"
                    style={{ maxWidth: "300px" }}
                    value={filterText}
                    onChange={(e) => setFilterText(e.target.value)}
                  />

                  <DataTable
                    className="table-bordered table-striped dt-responsive nowrap"
                    columns={columns}
                    data={filteredSubCategories}
                    pagination
                    highlightOnHover
                    responsive
                    striped
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 🔹 Add/Edit Modal */}
          <div
            className="modal fade"
            id="addSubCategoryModal"
            tabIndex="-1"
            aria-hidden="true"
          >
            <div className="modal-dialog modal-dialog-centered">
              <form onSubmit={handleSaveSubCategory}>
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">
                      {isEditMode ? "Edit Subcategory" : "Add Subcategory"}
                    </h5>
                    <button
                      type="button"
                      className="btn-close"
                      data-bs-dismiss="modal"
                    ></button>
                  </div>

                  <div className="modal-body">
                    <div className="row g-4">
                      <div className="col-12">
                        <label className="form-label">Category</label>
                        <select
                          className="form-select"
                          value={categoryId}
                          onChange={(e) => setCategoryId(e.target.value)}
                          required
                        >
                          <option value="">Select Category</option>
                          {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="col-12">
                        <label className="form-label">Subcategory Name</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter subcategory name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-12">
                        <label className="form-label">Image</label>
                        <input
                          type="file"
                          className="form-control"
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
                      {isEditMode ? "Update Subcategory" : "Add Subcategory"}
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

export default SubCategory;
