import React, { useState, useEffect } from "react";
import Header from "../Header";
import Footer from "../Footer";
import API_BASE_URL from "../../Config";
import { useNavigate } from "react-router-dom";
// import { Editor } from "@tinymce/tinymce-react";
import SunEditor from "suneditor-react";
import "suneditor/dist/css/suneditor.min.css";

const ProductAdd = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("authToken");
  const [loading, setLoading] = useState(false);

  // 🔹 Product state
  const [product, setProduct] = useState({
    name: "",
    sku: "",
    category: "",
    subcategory: "",
    medicine_type: "",
    generic_name: "",
    status: "Active",
    brand: "",
    model: "",
    weight: "",
    color: "",
    releaseDate: "",
    description: "",
    features: "",
    price: "",
    dprice: "",
    stock: "",
    minOrderQuantity: "",
    backorderAllowed: "No",
  });

  const [images, setImages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [medicineType, setMedicineType] = useState([]);
  const [brands, setBrands] = useState([]);
  const [models, setModels] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  // 🔹 Handle input
  const handleChange = (e) => {
    const { id, value } = e.target;
    setProduct({ ...product, [id]: value });

    // When category changes, fetch related subcategories
    if (id === "category") {
      setProduct({ ...product, category: value, subcategory: "" }); // reset subcategory
      fetchSubcategories(value);
    }
  };

  // 🔹 Handle image upload
  const handleFileChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  // 🔹 Fetch categories
  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}api/categories_front`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.status) setCategories(data.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchMedicineType = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}api/medicinetype`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.status) setMedicineType(data.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };


   const fetchModel = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}api/models`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.status) setModels(data.data);
    } catch (error) {
      console.error("Error fetching models:", error);
    }
  };

   const fetchBrands = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}api/brands`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.status) setBrands(data.data);
    } catch (error) {
      console.error("Error fetching brands:", error);
    }
  };

  // 🔹 Fetch subcategories
  const fetchSubcategories = async (categoryId) => {
    if (!categoryId) {
      setSubcategories([]);
      return;
    }
    try {
      const res = await fetch(`${API_BASE_URL}api/subcategories/category/${categoryId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.status) setSubcategories(data.data);
    } catch (error) {
      console.error("Error fetching subcategories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchBrands();
    fetchModel();
    fetchMedicineType();
  }, []);

  // 🔹 Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

      if (!validateForm()) {
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }

    setLoading(true);

    const formData = new FormData();
    Object.keys(product).forEach((key) => formData.append(key, product[key]));
    images.forEach((file, i) => formData.append(`images[${i}]`, file));

    try {
      const response = await fetch(`${API_BASE_URL}api/products`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await response.json();
      if (data.status) {
        alert("✅ Product added successfully!");
        navigate("/product");
      } else {
        setMessage("❌ Failed to add product");
      }
    } catch (error) {
      console.error(error);
      setMessage("⚠️ Something went wrong.");
    } finally {
      setLoading(false);
    }
  };


  const validateForm = () => {
  let newErrors = {};

  if (!product.category) newErrors.category = "Category is required";
  if (!product.generic_name.trim()) newErrors.generic_name = "Generic name is required";
  if (!product.name.trim()) newErrors.name = "Product name is required";
  if (!product.brand) newErrors.brand = "Brand is required";
  if (!product.model) newErrors.model = "Model is required";
  if (!product.medicine_type) newErrors.medicine_type = "Medicine type is required";

  if (!product.price) newErrors.price = "Price is required";
  else if (product.price <= 0) newErrors.price = "Price must be greater than 0";

  if (!product.stock) newErrors.stock = "Stock is required";
  else if (product.stock < 0) newErrors.stock = "Stock cannot be negative";

  // SunEditor validation
  if (!product.description || product.description === "<p><br></p>") {
    newErrors.description = "Product description is required";
  }
  console.log(newErrors);
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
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
              {/* 🔹 Title */}
              <div className="row">
                <div className="col-12">
                  <div className="page-title-box d-flex align-items-center justify-content-between">
                    <h4 className="mb-sm-0">Create Product</h4>
                    <nav aria-label="breadcrumb" className="page-title-right">
                      <ol className="breadcrumb border-0">
                        <li className="breadcrumb-item">
                          <i className="mdi mdi-home-outline fs-18 lh-1"></i>
                        </li>
                        <li className="breadcrumb-item">Ecommerce</li>
                        <li className="breadcrumb-item active">Create Product</li>
                      </ol>
                    </nav>
                  </div>
                </div>
              </div>

              {/* 🔹 Category Info */}
              <div className="card">
                <div className="card-header">
                  <h5 className="card-title">Category Info</h5>
                </div>
                <div className="card-body">
                  <div className="row g-4">
                    <div className="col-md-6">
                      <label htmlFor="category" className="form-label">
                        Category *
                      </label>
                      <select
                        id="category"
                        className="form-select"
                        value={product.category}
                        onChange={handleChange}
                        
                      >
                        <option value="">Select Category</option>
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                      {errors.category && <div className="text-danger mt-1">{errors.category}</div>}
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="subcategory" className="form-label">
                        Subcategory
                      </label>
                      <select
                        id="subcategory"
                        className="form-select"
                        value={product.subcategory}
                        onChange={handleChange}
                        disabled={!subcategories.length}
                      >
                        <option value="">Select Subcategory</option>
                        {subcategories.map((sub) => (
                          <option key={sub.id} value={sub.id}>
                            {sub.name}
                          </option>
                        ))}
                      </select>
                    </div>
                   
                    <div className="col-md-6">
                      <label htmlFor="generic_name" className="form-label">
                        Generic Name *
                      </label>
                      <input
                        id="generic_name"
                        type="text"
                        className="form-control"
                        placeholder="Enter Generic Name"
                        value={product.generic_name}
                        onChange={handleChange}
                        
                      />
                      {errors.generic_name && <div className="text-danger mt-1">{errors.generic_name}</div>}
                    </div>
                  </div>
                </div>
              </div>

              {/* 🔹 General Info */}
              <div className="card mt-3">
                <div className="card-header">
                  <h5 className="card-title">General Info</h5>
                </div>
                <div className="card-body">
                  <div className="row g-4">
                    <div className="col-md-4">
                      <label htmlFor="name" className="form-label">
                        Product Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        className="form-control"
                        placeholder="Enter product name"
                        value={product.name}
                        onChange={handleChange}
                        
                      />
                      {errors.name && <div className="text-danger mt-1">{errors.name}</div>}
                    </div>

                    {/* <div className="col-md-4">
                      <label htmlFor="sku" className="form-label">
                        SKU
                      </label>
                      <input
                        id="sku"
                        type="text"
                        className="form-control"
                        placeholder="Stock Keeping Unit"
                        value={product.sku}
                        onChange={handleChange}
                      />
                    </div> */}

                    <div className="col-md-4">
                      <label htmlFor="status" className="form-label">
                        Status
                      </label>
                      <select
                        id="status"
                        className="form-select"
                        value={product.status}
                        onChange={handleChange}
                      >
                        <option>Active</option>
                        <option>InActive</option>
                      </select>
                    </div>

                    <div className="col-md-4">
                      <label htmlFor="brand" className="form-label">
                        Brand
                      </label>
                      <select
                        id="brand"
                        className="form-select"
                        value={product.brand}
                        onChange={handleChange}
                        
                      >
                        <option value="">Select Brand</option>
                        {brands.map((brand) => (
                          <option key={brand.id} value={brand.id}>
                            {brand.name}
                          </option>
                        ))}
                      </select>
                      {errors.brand && <div className="text-danger mt-1">{errors.brand}</div>}
                    </div>

                    <div className="col-md-4">
                      <label htmlFor="model" className="form-label">
                        Model *
                      </label>
                      <select
                        id="model"
                        className="form-select"
                        value={product.model}
                        onChange={handleChange}
                        
                      >
                        <option value="">Select Model</option>
                        {models.map((model) => (
                          <option key={model.id} value={model.id}>
                            {model.name}
                          </option>
                        ))}
                      </select> 
                      {errors.model && <div className="text-danger mt-1">{errors.model}</div>}
                    </div>

                    <div className="col-md-4">
                      <label htmlFor="weight" className="form-label">
                        Weight  
                      </label>
                      <input
                        id="weight"
                        type="number"
                        className="form-control"
                        placeholder="Enter weight"
                        value={product.weight}
                        onChange={handleChange}
                      />
                    </div>

                     <div className="col-md-4">
                      <label htmlFor="medicine_type" className="form-label">
                        Medicine Type *
                      </label>
                      <select
                        id="medicine_type"
                        className="form-select"
                        value={product.medicine_type}
                        onChange={handleChange}
                        
                      >
                        <option value="">Select Medicine Type</option>
                        {medicineType.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                      {errors.medicine_type && <div className="text-danger mt-1">{errors.medicine_type}</div>}
                    </div>

                    <div className="col-md-4">
                      <label htmlFor="color" className="form-label">
                        Color
                      </label>
                      <input
                        id="color"
                        type="text"
                        className="form-control"
                        placeholder="Enter color"
                        value={product.color}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-4">
                      <label htmlFor="releaseDate" className="form-label">
                        Release Date
                      </label>
                      <input
                        id="releaseDate"
                        type="date"
                        className="form-control"
                        value={product.releaseDate}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 🔹 Description */}
              <div className="card mt-3">
                <div className="card-header">
                  <h5 className="card-title">Description</h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    <div className="col-12">
                      <label htmlFor="description" className="form-label">
                        Product Description *
                      </label>
                      <SunEditor
                      setContents={product.description}
                      setOptions={{
                        height: 300,
                        buttonList: [
                          ["undo", "redo"],
                          ["bold", "italic", "underline"],
                          ["list", "align"],
                          ["link", "image"],
                          ["codeView"]
                        ]
                      }}
                      onChange={(content) =>
                        setProduct((prev) => ({ ...prev, description: content }))
                      }
                    />
                    {errors.description && <div className="text-danger mt-1">{errors.description}</div>}
                      {/* <Editor
                        apiKey="l0cdcxpivmio7eel18exoz3usftja53m3k25jfg0a7uhpp04"
                        value={product.description}
                        init={{
                          height: 300,
                          menubar: false,
                          plugins: "lists link image code",
                          toolbar: "undo redo | bold italic | alignleft aligncenter alignright | bullist numlist | code"}}
                        onEditorChange={(content) =>
                          setProduct((prev) => ({ ...prev, description: content }))
                        }
                      />  */}
                       
                    </div>

                    <div className="col-12">
                      <label htmlFor="features" className="form-label">
                        Special Features
                      </label>


                  <SunEditor
                      setContents={product.features}
                      setOptions={{
                        height: 300,
                        buttonList: [
                          ["undo", "redo"],
                          ["bold", "italic", "underline"],
                          ["list", "align"],
                          ["link", "image"],
                          ["codeView"]
                        ]
                      }}
                    />
                      {/* <Editor
                        apiKey="l0cdcxpivmio7eel18exoz3usftja53m3k25jfg0a7uhpp04"
                        value={product.features}
                        init={{
                          height: 300,
                          menubar: false,
                          plugins: "lists link image code",
                          toolbar: "undo redo | bold italic | alignleft aligncenter alignright | bullist numlist | code"}}
                      />  */}
                    </div>
                  </div>
                </div>
              </div>

              {/* 🔹 Pricing & Stock */}
              <div className="card mt-3">
                <div className="card-header">
                  <h5 className="card-title">Pricing & Stock</h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    <div className="col-md-4">
                      <label htmlFor="price" className="form-label">
                        Price ($) *
                      </label>
                      <input
                        id="price"
                        type="number"
                        className="form-control"
                        placeholder="Enter price"
                        value={product.price}
                        onChange={handleChange}
                        
                      />
                      {errors.price && <div className="text-danger mt-1">{errors.price}</div>}
                    </div>

                    <div className="col-md-4">
                      <label htmlFor="dprice" className="form-label">
                        Discount (%)
                      </label>
                      <input
                        id="dprice"
                        type="number"
                        className="form-control"
                        placeholder="Enter discount"
                        value={product.dprice}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-4">
                      <label htmlFor="stock" className="form-label">
                        Stock Quantity *
                      </label>
                      <input
                        id="stock"
                        type="number"
                        className="form-control"
                        placeholder="Enter stock quantity"
                        value={product.stock}
                        onChange={handleChange}
                        
                      />
                      {errors.stock && <div className="text-danger mt-1">{errors.stock}</div>}
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="minOrderQuantity" className="form-label">
                        Minimum Order Quantity
                      </label>
                      <input
                        id="minOrderQuantity"
                        type="number"
                        className="form-control"
                        placeholder="Enter minimum order"
                        value={product.minOrderQuantity}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="backorderAllowed" className="form-label">
                        Backorder Allowed
                      </label>
                      <select
                        id="backorderAllowed"
                        className="form-select"
                        value={product.backorderAllowed}
                        onChange={handleChange}
                      >
                        <option>No</option>
                        <option>Yes</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* 🔹 Images */}
              <div className="card mt-3">
                <div className="card-header">
                  <h5 className="card-title">Images</h5>
                </div>
                <div className="card-body">
                  <div className="col-12">
                    <label htmlFor="productImages" className="form-label">
                      Product Images
                    </label>
                    <input
                      id="productImages"
                      className="form-control"
                      type="file"
                      multiple
                      onChange={handleFileChange}
                    />
                  </div>
                </div>
              </div>

              {/* 🔹 Submit */}
              <div className="text-end mt-4 mb-4">
                <button type="submit" className="btn btn-primary">
                  Create Product
                </button>
              </div>

              {message && <p className="text-danger">{message}</p>}
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductAdd;
