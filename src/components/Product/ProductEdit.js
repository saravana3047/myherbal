import React, { useState, useEffect } from "react";
import Header from "../Header";
import Footer from "../Footer";
import API_BASE_URL from "../../Config";
import { useNavigate, useParams } from "react-router-dom";
// import { Editor } from "@tinymce/tinymce-react";
import SunEditor from "suneditor-react";
import "suneditor/dist/css/suneditor.min.css";


const ProductEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // product id from URL
  const token = localStorage.getItem("authToken");

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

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
  const [existingImages, setExistingImages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [medicineType, setMedicineType] = useState([]);
  const [brands, setBrands] = useState([]);
  const [models, setModels] = useState([]);
  const [subcategories, setSubcategories] = useState([]);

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

  // 🔹 Fetch subcategories for a category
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

  // 🔹 Fetch product by ID
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}api/products/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        if (data.status && data.product) {
          const p = data.product;
          setProduct({
            name: p.name || "",
            sku: p.sku || "",
            category: p.category || "",
            subcategory: p.subcategory || "",
            medicine_type: p.medicine_type || "",
            generic_name: p.generic_name || "",
            status: p.status || "Active",
            brand: p.brand || "",
            model: p.model || "",
            weight: p.weight || "",
            color: p.color || "",
            releaseDate: p.release_date || "",
            description: p.description || "",
            features: p.features || "",
            price: p.price || "",
            dprice: p.dprice || "",
            stock: p.stock || "",
            minOrderQuantity: p.min_order_quantity || "",
            backorderAllowed: p.backorder_allowed || "No",
          });

          const normalized = buildImageUrls(p.images || p.image || p.images_url || p.images_list);
          setExistingImages(normalized);
          if (p.category) fetchSubcategories(p.category);
        }
      } catch (err) {
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
    fetchProduct();
     fetchBrands();
    fetchModel();
    fetchMedicineType();
  }, [id, token]);

  // 🔹 Normalize image URLs
  const buildImageUrls = (imagesField) => {
    if (!imagesField) return [];
    if (Array.isArray(imagesField)) {
      return imagesField
        .map((it) => {
          if (typeof it === "string") {
            return it.startsWith("http")
              ? it
              : `${API_BASE_URL}public/productimages/${it}`;
          }
          if (typeof it === "object" && it !== null) {
            if (it.url) return it.url;
            if (it.path)
              return it.path.startsWith("http")
                ? it.path
                : `${API_BASE_URL}${it.path}`;
            if (it.image)
              return it.image.startsWith("http")
                ? it.image
                : `${API_BASE_URL}public/productimages/${it.image}`;
          }
          return null;
        })
        .filter(Boolean);
    }

    if (typeof imagesField === "string") {
      try {
        const parsed = JSON.parse(imagesField);
        if (Array.isArray(parsed)) return buildImageUrls(parsed);
      } catch {
        if (imagesField.indexOf(",") !== -1) {
          return imagesField
            .split(",")
            .map((f) => f.trim())
            .filter(Boolean)
            .map((f) =>
              f.startsWith("http")
                ? f
                : `${API_BASE_URL}public/productimages/${f}`
            );
        }
        return [
          imagesField.startsWith("http")
            ? imagesField
            : `${API_BASE_URL}public/productimages/${imagesField}`,
        ];
      }
    }

    if (typeof imagesField === "object") {
      if (imagesField.url) return [imagesField.url];
      if (imagesField.path)
        return [
          imagesField.path.startsWith("http")
            ? imagesField.path
            : `${API_BASE_URL}${imagesField.path}`,
        ];
      if (imagesField.image)
        return [
          imagesField.image.startsWith("http")
            ? imagesField.image
            : `${API_BASE_URL}public/productimages/${imagesField.image}`,
        ];
    }

    return [];
  };

  // 🔹 Handle input change
  const handleChange = (e) => {
    const { id, value } = e.target;
    setProduct({ ...product, [id]: value });

    // when category changes, fetch subcategories
    if (id === "category") {
      setProduct({ ...product, category: value, subcategory: "" });
      fetchSubcategories(value);
    }
  };

  // 🔹 Handle file upload
  const handleFileChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  // 🔹 Submit (PUT request)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    const formData = new FormData();
    Object.keys(product).forEach((key) => formData.append(key, product[key]));
    images.forEach((file, i) => formData.append(`images[${i}]`, file));

    try {
      const response = await fetch(`${API_BASE_URL}api/products/${id}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await response.json();
      if (data.status) {
        alert("✅ Product updated successfully!");
        navigate("/product");
      } else {
        setMessage("❌ Failed to update product");
      }
    } catch (error) {
      console.error(error);
      setMessage("⚠️ Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div id="layout-wrapper">
        <Header />
        <div className="main-content text-center mt-5">
          <h4>Loading product...</h4>
        </div>
        <Footer />
      </div>
    );
  }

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
                    <h4 className="mb-sm-0">Edit Product</h4>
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

                    {/* <div className="col-md-6">
                      <label htmlFor="medicine_type" className="form-label">
                        Medicine Type *
                      </label>
                      <select
                        id="medicine_type"
                        className="form-select"
                        value={product.medicine_type}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Medicine Type</option>
                        {medicineType.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </div> */}
                    <div className="col-md-6">
                      <label htmlFor="generic_name" className="form-label">
                        Generic Naeme *
                      </label>
                      <input
                        id="generic_name"
                        type="text"
                        className="form-control"
                        placeholder="Enter Generic Name"
                        value={product.generic_name}
                        onChange={handleChange}
                        required
                      />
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
                   {[
                  { id: "name", label: "Product Name *", type: "text", required: true },
                  { id: "sku", label: "SKU", type: "text" },

                  {
                    id: "brand",
                    label: "Brand",
                    fieldType: "select",
                    options: brands,
                  },
                  {
                    id: "model",
                    label: "Model",
                    fieldType: "select",
                    options: models,
                  },

                  { id: "weight", label: "Weight ", type: "number" },
                   {
                    id: "medicine_type",
                    label: "Medicine Type",
                    fieldType: "select",
                    options: medicineType,
                  },
                  
                  { id: "color", label: "Color", type: "text" },
                  { id: "releaseDate", label: "Release Date", type: "date" },
                ].map((f) => (
                      <div key={f.id} className="col-md-4">
                        <label htmlFor={f.id} className="form-label">
                          {f.label}
                        </label>

                        {f.fieldType === "select" ? (
                           <select
                            id={f.id}
                            className="form-select"
                            value={product[f.id] || ""}
                            onChange={handleChange}
                            required={f.required}
                          >
                            <option value="">Select {f.label}</option>

                            {f.options.map((opt) => (
                              <option key={opt.id} value={opt.id}>
                                {opt.name}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            id={f.id}
                            type={f.type}
                            className="form-control"
                            value={product[f.id]}
                            onChange={handleChange}
                            required={f.required}
                          />
                        )}
                      </div>

                    ))}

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
                  </div>
                </div>
              </div>

              {/* 🔹 Description */}
              <div className="card mt-3">
                <div className="card-header">
                  <h5 className="card-title">Description</h5>
                </div>
                <div className="card-body">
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
                      onChange={(content) =>
                        setProduct((prev) => ({ ...prev, features: content }))
                      }
                    />

              

                      {/* <Editor
                      apiKey="l0cdcxpivmio7eel18exoz3usftja53m3k25jfg0a7uhpp04"
                        value={product.features}
                        init={{
                          height: 300,
                          menubar: false,
                          plugins: "lists link image code",
                          toolbar: "undo redo | bold italic | alignleft aligncenter alignright | bullist numlist | code"}}
                        onEditorChange={(content) =>
                          setProduct((prev) => ({ ...prev, features: content }))
                        }
                      />   */}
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
                        Price ($)
                      </label>
                      <input
                        id="price"
                        type="number"
                        className="form-control"
                        value={product.price}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-4">
                      <label htmlFor="dprice" className="form-label">
                        Discount (%)
                      </label>
                      <input
                        id="dprice"
                        type="number"
                        className="form-control"
                        value={product.dprice}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-4">
                      <label htmlFor="stock" className="form-label">
                        Stock Quantity
                      </label>
                      <input
                        id="stock"
                        type="number"
                        className="form-control"
                        value={product.stock}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="minOrderQuantity" className="form-label">
                        Minimum Order Quantity
                      </label>
                      <input
                        id="minOrderQuantity"
                        type="number"
                        className="form-control"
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
                  {existingImages.length > 0 && (
                    <div className="d-flex flex-wrap gap-3 mb-3">
                      {existingImages.map((img, i) => (
                        <img
                          key={i}
                          src={img}
                          alt="Product"
                          style={{
                            width: "100px",
                            height: "100px",
                            objectFit: "cover",
                            borderRadius: "6px",
                          }}
                        />
                      ))}
                    </div>
                  )}
                  <input
                    id="productImages"
                    className="form-control"
                    type="file"
                    multiple
                    onChange={handleFileChange}
                  />
                </div>
              </div>

              {/* 🔹 Submit */}
              <div className="text-end mt-4 mb-4">
                <button type="submit" className="btn btn-success">
                  Update Product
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

export default ProductEdit;
