import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import Header from "../Header";
import Footer from "../Footer";
import API_BASE_URL from "../../Config";
import { Link } from "react-router-dom";

const ProductList = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [filterText, setFilterText] = useState("");
  const [messagealert, setMessageAlert] = useState("");
  const [messageType, setMessageType] = useState("");

  const token = localStorage.getItem("authToken");

  // Fetch products
  const fetchProducts = () => {
    setLoading(true);
    fetch(`${API_BASE_URL}api/products`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status && Array.isArray(data.data)) {
          setProducts(data.data);
          setFilteredProducts(data.data);
        }
      })
      .catch((err) => console.error("Error fetching products:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Filter products
  useEffect(() => {
    const result = products.filter((p) =>
      p.name?.toLowerCase().includes(filterText.toLowerCase())
    );
    setFilteredProducts(result);
  }, [filterText, products]);

  // Toggle status (Active / InActive)
  const handleStatusChange = (id, currentStatus) => {
    const newStatus = currentStatus === "Active" ? "InActive" : "Active";
    if (!window.confirm(`Change status to ${newStatus}?`)) return;

    fetch(`${API_BASE_URL}api/products/status/${id}`, {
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
          fetchProducts();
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

  // Delete product
  const handleDelete = (id) => {
    if (!window.confirm("Delete this product?")) return;
    fetch(`${API_BASE_URL}api/products/${id}`, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          setMessageAlert("Product deleted successfully!");
          setMessageType("success");
          fetchProducts();
        } else {
          setMessageAlert("Failed to delete product.");
          setMessageType("danger");
        }
      });
  };

  // Columns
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
    let firstImage = null;

    if (Array.isArray(row.images) && row.images.length > 0) {
      // Case 1: images is an array
      firstImage = row.images[0];
    } else if (typeof row.images === "string" && row.images.includes(",")) {
      // Case 2: comma-separated string
      firstImage = row.images.split(",")[0];
    } else if (typeof row.images === "string") {
      // Case 3: single image as string
      firstImage = row.images;
    }

    return (
      <img
        src={
          firstImage
            ? `${API_BASE_URL}public/productimages/${firstImage}`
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
      name: "Name",
      selector: (row) => row.name,
      sortable: true,
      wrap: true,
    },
    {
      name: "Category",
      selector: (row) => row.category_title?.name || row.category || "—",
      sortable: true,
      width: "150px",
    },
     {
      name: "Sub Category",
      selector: (row) => row.sub_category_title?.name || row.subcategory || "—",
      sortable: true,
      width: "150px",
    },
    {
      name: "Brand",
      selector: (row) => row.brand || "—",
      sortable: true,
      width: "120px",
    },
    {
      name: "Price ($)",
      selector: (row) =>
        row.price ? parseFloat(row.price).toFixed(2) : "0.00",
      sortable: true,
      right: true,
      width: "120px",
    },
    {
      name: "Stock",
      selector: (row) => row.stock || 0,
      sortable: true,
      right: true,
      width: "100px",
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
      sortable: true,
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
            to={`/product/edit/${row.id}`}
            className="btn btn-sm btn-label-primary btn-icon me-2"
            title="Edit"
          >
            <i className="mdi mdi-pencil"></i>
          </Link>
          <button
            className="btn btn-sm btn-label-danger btn-icon"
            onClick={() => handleDelete(row.id)}
            title="Delete"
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

      {/* Loader Overlay */}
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
                <h4 className="card-title mb-0">Product List</h4>
                <Link to="/product/add" className="btn btn-primary ms-auto">
                  <i className="mdi mdi-plus me-1"></i>Add Product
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
                  placeholder="Search Product"
                  value={filterText}
                  onChange={(e) => setFilterText(e.target.value)}
                  className="form-control mb-3"
                  style={{ maxWidth: "300px" }}
                />

                <DataTable
                  columns={columns}
                  data={filteredProducts}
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

export default ProductList;
