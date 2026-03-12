import React, { useEffect, useState  } from "react";
import { Link,useParams,useLocation  } from "react-router-dom"; 
import Header from "./Front/Header";
import Footer from "./Front/Footer";
import Pagination from "./Pagination";
import PriceRangePicker from "./PriceRangePicker";
import API_BASE_URL from "../Config";
import { v4 as uuidv4 } from "uuid";
   
import { toast } from "react-toastify";

 

const ProductList = () => { 
  const location = useLocation();
  const params = new URLSearchParams(location.search);
const search = params.get("search");
const { slug = '' } = useParams();
const [products, setProducts] = useState([]);
const [currentPage, setCurrentPage] = useState(1);
const [productcount, setProductCount] = useState([]);

const [sortBy, setSortBy] = useState("");


 // Example

const [lastPage, setLastPage] = useState(1);
const [cartCount, setCartCount] = useState(0);
const [totalPages, setTotalPages] = useState(0);
const [selected, setSelected] = useState([]);
const [categories, setCategories] = useState([]);
const [minPrice, setMinPrice] = useState(0);
const [maxPrice, setMaxPrice] = useState(10000);

const [searchCategory, setSearchCategory] = useState("");
const [selectedCat, setSelectedCat] = useState([]);

const filteredCategories = categories?.filter((cat) =>
  cat.name.toLowerCase().includes(searchCategory.toLowerCase())
);


const [searchBrand, setSearchBrand] = useState("");
const [selectedBra, setSelectedBra] = useState([]);
const [brands, setBrands] = useState([]);

const filteredBrands = brands?.filter((bra) =>
  bra.name.toLowerCase().includes(searchBrand.toLowerCase())
);


const [searchModel, setSearchModel] = useState("");
const [selectedMod, setSelectedMod] = useState([]);
const [models, setModels] = useState([]);

const filteredModels = models?.filter((mod) =>
  mod.name.toLowerCase().includes(searchModel.toLowerCase())
);


const fetchProducts = async (page = 1, category = [], brands = [], models = [],min=0,max=10000,sortby,search) => {
  const categoryParam = category.join(","); // "1,3,5"
   const brandsParm = brands.join(","); // "1,3,5"
   const modelsParm = models.join(","); // "1,3,5"
  const response = await fetch(
    `${API_BASE_URL}api/productList?categories=${categoryParam}&brands=${brandsParm}&models=${modelsParm}&minPrice=${min}&maxPrice=${max}&sortby=${sortby}&category=${slug}&search=${search}&page=${page}`
  );

  const json = await response.json();

  if (json.status) {
    const totalPages = Math.ceil(json.data.total / 10);
    setTotalPages(totalPages);
    setProductCount(json.data.total);
    setProducts(json.data.data);
    setCurrentPage(json.data.current_page);
    setLastPage(json.data.last_page);
  }
};

useEffect(() => {
 fetchProducts(1, [], [], [], 0, 100000, "latest", search);
}, []);


let deviceId = localStorage.getItem("device_id");
if (!deviceId) {
  deviceId = uuidv4();  // generates unique universal ID
  localStorage.setItem("device_id", deviceId);
}


const fetchModelData = () => {
      let isCalled = false;

      if (!isCalled) {
        fetch(`${API_BASE_URL}api/modelData`)
          .then(res => res.json())
          .then(data => {
            const list = Array.isArray(data) ? data : data.data;
            setModels(list || []);
          })
          .catch(err => console.log(err));
      }

      return () => {
        isCalled = true;
      };
  };

const fetchBrandData = () => {
      let isCalled = false;

      if (!isCalled) {
        fetch(`${API_BASE_URL}api/brandData`)
          .then(res => res.json())
          .then(data => {
            const list = Array.isArray(data) ? data : data.data;
            setBrands(list || []);
          })
          .catch(err => console.log(err));
      }

      return () => {
        isCalled = true;
      };
  };

  const fetchCategoryData = () => {
      let isCalled = false;

      if (!isCalled) {
        fetch(`${API_BASE_URL}api/categories_front`)
          .then(res => res.json())
          .then(data => {
            const list = Array.isArray(data) ? data : data.data;
            setCategories(list || []);
          })
          .catch(err => console.log(err));
      }

      return () => {
        isCalled = true;
      };
  };

const addToCart = (id, qty) => {
  const payload = {
    device_id: deviceId,  
    id: id,
    qty: qty, // or selected qty
  };

  
  fetch(`${API_BASE_URL}api/addToCart`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    }, 
    body: JSON.stringify(payload),
  })
    .then((res) => res.json())
    .then((json) => {

      const count = Object.keys(json.cart).length;
      setCartCount(count);
      const el = document.querySelector(".cartcount");
      if (el) el.innerText = count;

      console.log("Cart Updated:", json.cart,count);
      // alert("Added to Cart");
      toast.success(" Item added to Cart");
    })
    .catch((err) => console.error("Add to cart error:", err));
};
 useEffect(() => {
 fetchCategoryData();
 fetchBrandData();
 fetchModelData();
}, []);

const handleRangeChange = ([min, max]) => { 
    console.log("live", min, max);
  };

  const handleRangeAfter = ([min, max]) => { 
    console.log("final", min, max);
    setMinPrice(min);
    setMaxPrice(max)
    fetchProducts(1, selectedCat ,selectedBra,selectedMod,min,max,sortBy,search)
  };


  return (
    <>
       <Header  />
     
      <section className="py-xl-5 py-3">
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <nav 
            aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><a href="index.html">Home</a></li>
              <li className="breadcrumb-item active" aria-current="page">Product List</li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </section> 
  <section className="product-list section-padding pt-0">
    <div className="container-fluid px-lg-5">
      <div className="row product-listing-row">
        <div className="filter-web left-filter-blade sidebar-filter-block">
          <div className="sidebarfilter-menu full-border">
            <div className="sidebarfilter-menu-head">
              <div className="filter-heading"> Filters </div> 
            </div>
            <div className="accordion brand-line" id="accordionExample">
              <div className="accordion-item">
                <h2 className="accordion-header border-b-0">
                  <a className="accordion-button border-b-0" type="button" data-bs-toggle="collapse"
                    data-bs-target="#Category" aria-expanded="true" aria-controls="collapseOne">
                    Category
                  </a>
                </h2>

                <div id="Category" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                  <form>
                    <div className="mb-3 search-wrapper filter-search-wrapper position-relative">
                      <input
                        type="text"
                        className="form-control search-input mb-3"
                        placeholder="Search the Category name"
                        value={searchCategory}
                        onChange={(e) => setSearchCategory(e.target.value)}
                      />
                      {/* <div className="icon">
                        <div className="btn_keyword_search clear-filter-text">
                          <i className="fa-solid fa-circle-xmark" style={{ color: "#ced4da" }}></i>
                        </div>
                      </div> */}
                    </div>
                  </form>
                  <div className="accordion-body accordion-scrollable">
                   {filteredCategories?.map((cat) => (
                    <div key={cat.id} className="form-check form-check-inline d-flex align-items-center gap-3">
                      <input
                        type="checkbox"
                        value={cat.id}
                        checked={selectedCat.includes(String(cat.id))}
                        onChange={(e) => {
                          const value = e.target.value;

                          setSelectedCat((prev) => {
                            let updated;

                            if (e.target.checked) {
                              updated = [...prev, value]; // add
                            } else {
                              updated = prev.filter((id) => id !== value); // remove
                            }

                            //fetchProducts(1, updated);  // pass updated array
                            fetchProducts(1, updated, selectedBra,selectedMod,minPrice,maxPrice,sortBy,search);
                            return updated;
                          });
                        }}
                      />

                      <label className="form-check-label" htmlFor={`cat_${cat.id}`}>
                        {cat.name}
                        <span className="facet-count rounded-pill">{cat.products_count}</span>
                      </label>
                    </div>
                  ))} 
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header border-b-0">
                  <a className="accordion-button border-b-0" type="button" data-bs-toggle="collapse" data-bs-target="#brand"
                    aria-expanded="true" aria-controls="collapseOne">
                    Brand
                  </a>
                </h2>

                <div id="brand" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                  <form>
                    <div className="mb-3 search-wrapper filter-search-wrapper position-relative">
                       <input
                        type="text"
                        className="form-control search-input mb-3"
                        placeholder="Search the Brand name"
                        value={searchBrand}
                        onChange={(e) => setSearchBrand(e.target.value)}
                      />
                      {/* <div className="icon">
                        <div className="btn_keyword_search clear-filter-text">
                          <i className="fa-solid fa-circle-xmark" style={{ color: "#ced4da" }}></i>
                        </div>
                      </div> */}
                    </div>
                  </form>
                  <div className="accordion-body accordion-scrollable">
                    {filteredBrands?.map((bra) => (
                    <div key={bra.id} className="form-check form-check-inline d-flex align-items-center gap-3">
                      <input
                        type="checkbox"
                        value={bra.id}
                         id={`bra_${bra.id}`}
                        checked={selectedBra.includes(String(bra.id))}
                        onChange={(e) => {
                          const value = e.target.value;

                          setSelectedBra((prev) => {
                            let updated;

                            if (e.target.checked) {
                              updated = [...prev, value]; // add
                            } else {
                              updated = prev.filter((id) => id !== value); // remove
                            }

                            //fetchProducts(1, updated);  // pass updated array
                             fetchProducts(1,selectedCat , updated,selectedMod,minPrice,maxPrice,sortBy,search);
                            return updated;
                          });
                        }}
                      />

                      <label className="form-check-label" htmlFor={`bra_${bra.id}`}>
                        {bra.name}
                        <span className="facet-count rounded-pill">{bra.products_count}</span>
                      </label>
                    </div>
                  ))} 
                  

                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header border-b-0">
                  <a className="accordion-button border-b-0" type="button" data-bs-toggle="collapse" data-bs-target="#Model"
                    aria-expanded="true" aria-controls="collapseOne">
                    Model
                  </a>
                </h2>

                <div id="Model" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                  <form>
                    <div className="mb-3 search-wrapper filter-search-wrapper position-relative">
                       <input
                        type="text"
                        className="form-control search-input mb-3"
                        placeholder="Search the Model name"
                        value={searchModel}
                        onChange={(e) => setSearchModel(e.target.value)}
                      />
                      {/* <div className="icon">
                        <div className="btn_keyword_search clear-filter-text">
                          <i className="fa-solid fa-circle-xmark" style={{ color: "#ced4da" }}></i>
                        </div>
                      </div> */}
                    </div>
                  </form>
                  <div className="accordion-body accordion-scrollable">
                    {filteredModels?.map((mod) => (
                    <div key={mod.id} className="form-check form-check-inline d-flex align-items-center gap-3">
                      <input
                        type="checkbox"
                        value={mod.id}
                         id={`mod_${mod.id}`}
                        checked={selectedMod.includes(String(mod.id))}
                        onChange={(e) => {
                          const value = e.target.value;

                          setSelectedMod((prev) => {
                            let updated;

                            if (e.target.checked) {
                              updated = [...prev, value]; // add
                            } else {
                              updated = prev.filter((id) => id !== value); // remove
                            }

                            //fetchProducts(1, updated);  // pass updated array
                             fetchProducts(1,selectedCat ,selectedBra, updated,minPrice,maxPrice,sortBy,search);
                            return updated;
                          });
                        }}
                      />

                      <label className="form-check-label" htmlFor={`mod_${mod.id}`}>
                        {mod.name}
                        <span className="facet-count rounded-pill">{mod.products_count}</span>
                      </label>
                    </div>
                  ))} 
                  

                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <a className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#price"
                    aria-expanded="false" aria-controls="price">
                    Price Range
                  </a>
                </h2>
                <div id="price" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-scrollable">
                      <PriceRangePicker
                        min={0}
                        max={200000}
                        step={100}
                        initialMin={0}
                        initialMax={200000}
                        currency="₹"
                        onChange={handleRangeChange}
                        onAfterChange={handleRangeAfter}
                      />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="filter_options">
          <div className="row">
            <div className="col-12">
              <div className="sort_by_wrapper  pb-3">
                <div className="showing_items_count">
                  Showing {productcount} results
                </div>
              </div>
              <div className="search_results d-flex justify-content-between mb-3">
                <div className="results_tab">
                   
                </div>
                <div className="dropdown sort-dropdown d-lg-block d-none"> 
                  <div>
                    <select
                      className="form-select"
                      value={sortBy}
                      onChange={(e) => {
                        const value = e.target.value;
                        setSortBy(value);
 
                         fetchProducts(1, selectedCat, selectedBra,selectedMod,minPrice,maxPrice,value,search);
                      }}
                    >
                      <option value="">Sort By</option>
                      <option value="latest">Latest</option>
                      <option value="az">Alphabetically, A–Z</option>
                      <option value="za">Alphabetically, Z–A</option>
                      <option value="best_selling">Best Selling</option>
                      <option value="price_low_high">Price, low to high</option>
                      <option value="price_high_low">Price, high to low</option>
                    </select>
                  </div>
                </div>

              </div>

              <div className="grid-4 mb-xl-5 mb-3">
                {products.length > 0 ? (
                  products.map((product) => (
                    <div key={product.id} >
                      <div className="product-card">
                        <div className="product-top"> 
                            <Link  key={product.slug} to={`/product/${product.slug}`}>
                            <img
                                  src={
                                    product.images
                                      ? `${API_BASE_URL}public/productimages/${product.images.split(",")[0]}`
                                      : `${API_BASE_URL}public/noimage.jpg`
                                  }
                                  className="product-img"
                                  alt={product.name}
                                /> 
                          </Link>
                        </div>
                        <div className="product-details w-100">
                          <p className="category">{product?.category_title?.name} </p>
                          <Link  key={product.slug} to={`/product/${product.slug}`}><h4 className="title">{product.name} ( {product?.weight} {product?.medicine_title?.name})</h4></Link>
                          <div className="price-tag">
                            {product.dprice && <del>{product.price}</del>}
                            {product.dprice && <span>₹ {product.price - (product.price * product.dprice / 100)}</span>}
                            {!product.dprice && <span>₹ {product.price}</span>}
                          </div>
                          <div className="rating">
                            <a href="#"><i className="fa-solid fa-star"></i></a>
                            <a href="#"><i className="fa-solid fa-star"></i></a>
                            <a href="#"><i className="fa-solid fa-star"></i></a>
                            <a href="#"><i className="fa-regular fa-star"></i></a>
                          </div>
                          <Link
                            to="#"
                            className="btn btn-main btn-css w-100 d-block text-center"
                            onClick={() => addToCart(product.id, 1)} 
                          >
                            <span className="btn-icon">
                              <i className="fa-solid fa-cart-shopping"></i>
                            </span>
                            <span className="btn-text">Order Now</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p>No products found for this category.</p>
                )}
              </div>
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={fetchProducts}
                  />
            </div>
            <div className="col-12">
              <div className="mobile_filters">
                <div className="mobile_filters_nav d-flex w-100">
                  <div className="mobile-filter w-100">
                    <div className="canvas-btn">
                      <a className="" data-bs-toggle="offcanvas" href="#offcanvasExample" role="button"
                        aria-controls="offcanvasExample"><i className="fa-solid fa-filter"></i> filters <span
                          id="age-filter-count-standalone">0</span></a>
                      <a className="" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasBottom"
                        aria-controls="offcanvasBottom"><i className="fa-solid fa-up-down"></i> filters <span
                          id="age-filter-count-standalone">0</span></a>
                    </div>
                    <div className="offcanvas offcanvas-start" tabindex="-1" id="offcanvasExample"
                      aria-labelledby="offcanvasExampleLabel">
                      <div className="offcanvas-header">
                        <h5 className="offcanvas-title" id="offcanvasExampleLabel">Filters</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                      </div>
                      <div className="offcanvas-body">
                        <div className="accordion brand-line" id="accordionExample">
                          <div className="accordion-item">
                            <h2 className="accordion-header border-b-0">
                              <a className="accordion-button border-b-0" type="button" data-bs-toggle="collapse"
                                data-bs-target="#Category" aria-expanded="true" aria-controls="collapseOne">
                                Category
                              </a>
                            </h2>

                            <div id="Category" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                              <form>
                                <div className="mb-3 search-wrapper filter-search-wrapper position-relative">
                                  <input type="email" className="form-control search-input" id="exampleInputEmail1"
                                    aria-describedby="" placeholder="Search the brand name"/>
                                  {/* <div className="icon">
                                    <div className="btn_keyword_search clear-filter-text">
                                      <i className="fa-solid fa-circle-xmark" style={{ color: "#ced4da" }}></i>
                                    </div>
                                  </div> */}
                                </div>
                              </form>
                              <div className="accordion-body accordion-scrollable">
                                <div className="form-check form-check-inline d-flex align-items-center gap-3">
                                  <input className="form-check-input" type="checkbox" id="age1" value="option1"/>
                                  <label className="form-check-label" for="inlineCheckbox1">Himalaya
                                    <span className="facet-count rounded-pill">20</span>
                                  </label>
                                </div>
                                <div className="form-check form-check-inline d-flex align-items-center gap-3">
                                  <input className="form-check-input" type="checkbox" id="age1" value="option1"/>
                                  <label className="form-check-label" for="inlineCheckbox1">Himalaya
                                    <span className="facet-count rounded-pill">20</span>
                                  </label>
                                </div>
                                <div className="form-check age-parent-label d-flex align-items-center gap-3">
                                  <input className="form-check-input" type="checkbox" id="age2" value="option1"/>
                                  <label className="form-check-label" for="inlineCheckbox1">Himalaya
                                    <span className="facet-count rounded-pill">20</span>
                                  </label>
                                </div>
                                <div className="range-slider ms-3">
                                  <div className="form-check age-parent-label d-flex align-items-center gap-3">
                                    <input className="form-check-input" type="checkbox" id="age2" value="option1"/>
                                    <label className="form-check-label" for="inlineCheckbox1">Hand Wash
                                      <span className="facet-count rounded-pill">20</span>
                                    </label>
                                  </div>
                                  <div className="form-check age-parent-label d-flex align-items-center gap-3">
                                    <input className="form-check-input" type="checkbox" id="age2" value="option1"/>
                                    <label className="form-check-label" for="inlineCheckbox1">Face Wash
                                      <span className="facet-count rounded-pill">20</span>
                                    </label>
                                  </div>
                                </div>

                              </div>
                            </div>
                          </div>
                          <div className="accordion-item">
                            <h2 className="accordion-header border-b-0">
                              <a className="accordion-button border-b-0" type="button" data-bs-toggle="collapse"
                                data-bs-target="#brand" aria-expanded="true" aria-controls="collapseOne">
                                Brand
                              </a>
                            </h2>

                            <div id="brand" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                              <form>
                                <div className="mb-3 search-wrapper filter-search-wrapper position-relative">
                                  <input type="email" className="form-control search-input" id="exampleInputEmail1"
                                    aria-describedby="" placeholder="Search the brand name"/>
                                  {/* <div className="icon">
                                    <div className="btn_keyword_search clear-filter-text">
                                      <i className="fa-solid fa-circle-xmark" style={{ color: "#ced4da" }}></i>
                                    </div>
                                  </div> */}
                                </div>
                              </form>
                              <div className="accordion-body accordion-scrollable">
                                <div className="form-check form-check-inline d-flex align-items-center gap-3">
                                  <input className="form-check-input" type="checkbox" id="age1" value="option1"/>
                                  <label className="form-check-label" for="inlineCheckbox1">Himalaya
                                    <span className="facet-count rounded-pill">20</span>
                                  </label>
                                </div>
                                <div className="form-check form-check-inline d-flex align-items-center gap-3">
                                  <input className="form-check-input" type="checkbox" id="age1" value="option1"/>
                                  <label className="form-check-label" for="inlineCheckbox1">Himalaya
                                    <span className="facet-count rounded-pill">20</span>
                                  </label>
                                </div>
                                <div className="form-check age-parent-label d-flex align-items-center gap-3">
                                  <input className="form-check-input" type="checkbox" id="age2" value="option1"/>
                                  <label className="form-check-label" for="inlineCheckbox1">Himalaya
                                    <span className="facet-count rounded-pill">20</span>
                                  </label>
                                </div>
                                <div className="range-slider ms-3">
                                  <div className="form-check age-parent-label d-flex align-items-center gap-3">
                                    <input className="form-check-input" type="checkbox" id="age2" value="option1"/>
                                    <label className="form-check-label" for="inlineCheckbox1">Hand Wash
                                      <span className="facet-count rounded-pill">20</span>
                                    </label>
                                  </div>
                                  <div className="form-check age-parent-label d-flex align-items-center gap-3">
                                    <input className="form-check-input" type="checkbox" id="age2" value="option1"/>
                                    <label className="form-check-label" for="inlineCheckbox1">Face Wash
                                      <span className="facet-count rounded-pill">20</span>
                                    </label>
                                  </div>
                                </div>

                              </div>
                            </div>
                          </div>
                          <div className="accordion-item">
                            <h2 className="accordion-header">
                              <a className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#age"
                                aria-expanded="true" aria-controls="collapseOne">
                                Age
                              </a>
                            </h2>
                            <div id="age" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                              <div className="accordion-body accordion-scrollable">
                                <div className="form-check form-check-inline d-flex align-items-center gap-3">
                                  <input className="form-check-input" type="checkbox" id="age1" value="option1"/>
                                  <label className="form-check-label" for="inlineCheckbox1">9-12M
                                    <span className="facet-count rounded-pill">20</span>
                                  </label>
                                </div>
                                <div className="form-check form-check-inline d-flex align-items-center gap-3">
                                  <input className="form-check-input" type="checkbox" id="age1" value="option1"/>
                                  <label className="form-check-label" for="inlineCheckbox1">9-12M
                                    <span className="facet-count rounded-pill">20</span>
                                  </label>
                                </div>
                                <div className="form-check age-parent-label d-flex align-items-center gap-3">
                                  <input className="form-check-input" type="checkbox" id="age2" value="option1"/>
                                  <label className="form-check-label" for="inlineCheckbox1">9-12M
                                    <span className="facet-count rounded-pill">20</span>
                                  </label>
                                </div>
                                <div className="range-slider ms-3">
                                  <div className="form-check age-parent-label d-flex align-items-center gap-3">
                                    <input className="form-check-input" type="checkbox" id="age2" value="option1"/>
                                    <label className="form-check-label" for="inlineCheckbox1">9-12M
                                      <span className="facet-count rounded-pill">20</span>
                                    </label>
                                  </div>
                                  <div className="form-check age-parent-label d-flex align-items-center gap-3">
                                    <input className="form-check-input" type="checkbox" id="age2" value="option1"/>
                                    <label className="form-check-label" for="inlineCheckbox1">9-12M
                                      <span className="facet-count rounded-pill">20</span>
                                    </label>
                                  </div>
                                </div>

                              </div>
                            </div>
                          </div>
                          <div className="accordion-item">
                            <h2 className="accordion-header">
                              <a href="#" className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                data-bs-target="#size" aria-expanded="false" aria-controls="size">
                                Size
                              </a>
                            </h2>
                            <div id="size" className="accordion-collapse collapse" data-bs-parent="#size">
                              <div className="accordion-body accordion-scrollable">
                                <div className="form-check form-check-inline d-flex align-items-center gap-3">
                                  <input className="form-check-input" type="checkbox" id="age1" value="option1"/>
                                  <label className="form-check-label" for="inlineCheckbox1">20ml
                                    <span className="facet-count rounded-pill">20</span>
                                  </label>
                                </div>
                                <div className="form-check form-check-inline d-flex align-items-center gap-3">
                                  <input className="form-check-input" type="checkbox" id="age1" value="option1"/>
                                  <label className="form-check-label" for="inlineCheckbox1">500ml
                                    <span className="facet-count rounded-pill">20</span>
                                  </label>
                                </div>
                                <div className="form-check age-parent-label d-flex align-items-center gap-3">
                                  <input className="form-check-input" type="checkbox" id="age2" value="option1"/>
                                  <label className="form-check-label" for="inlineCheckbox1">10ml
                                    <span className="facet-count rounded-pill">20</span>
                                  </label>
                                </div>
                                <div className="range-slider ms-3">
                                  <div className="form-check age-parent-label d-flex align-items-center gap-3">
                                    <input className="form-check-input" type="checkbox" id="age2" value="option1"/>
                                    <label className="form-check-label" for="inlineCheckbox1">750ml
                                      <span className="facet-count rounded-pill">20</span>
                                    </label>
                                  </div>
                                  <div className="form-check age-parent-label d-flex align-items-center gap-3">
                                    <input className="form-check-input" type="checkbox" id="age2" value="option1"/>
                                    <label className="form-check-label" for="inlineCheckbox1">10ml
                                      <span className="facet-count rounded-pill">20</span>
                                    </label>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="accordion-item">
                            <h2 className="accordion-header">
                              <a className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                data-bs-target="#price" aria-expanded="false" aria-controls="price">
                                Price Range
                              </a>
                            </h2>
                            <div id="price" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                              <div className="accordion-body accordion-scrollable">
                                <div className="slider">
                                  <div className="progress"></div>
                                </div>
                                <div className="range-input">
                                  <input type="range" className="range-min" min="0" max="1000000" value="0" step="100"/>
                                  <input type="range" className="range-max" min="0" max="100000" value="100000" step="100"/>
                                </div>
                                <div className="price-input">
                                  <div className="field">
                                    <input type="number" className="input-min" value="0"/>
                                  </div>
                                  <div className="field">
                                    <input type="number" className="input-max text-end" value="100000"/>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="sidebarfilter_menu_footer offcanvas-footer">
                        <button className="btn btn_cancel" type="button">Reset</button>
                        <button className="btn btn_apply" data-bs-dismiss="offcanvas" type="submit">Apply</button>
                      </div>
                    </div>


                    <div className="offcanvas offcanvas-bottom mobile-bottom" tabindex="-1" id="offcanvasBottom"
                      aria-labelledby="offcanvasBottomLabel">
                      <div className="offcanvas-header">
                        <h5 className="offcanvas-title" id="offcanvasBottomLabel">Sort by</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                      </div>
                      <div className="offcanvas-body small">
                        <div className="sort_by_list ps-3 pt-2">
                          <div className="form-check mb-3"> 
                            <input className="sort-by form-check-input" type="radio"
                              name="flexRadioDefault" data-bs-dismiss="offcanvas" id="flexRadioDefault-1"
                              data-sort-column-by="associate_created_at" data-order-by="desc"/> <label
                              className="form-check-label" for="flexRadioDefault-1"> Latest </label> 
                            </div>
                          <div className="form-check mb-3"> 
                            <input className="sort-by form-check-input" type="radio"
                              name="flexRadioDefault" data-bs-dismiss="offcanvas" id="flexRadioDefault-2"
                              data-sort-column-by="name" data-order-by="asc"/> <label className="form-check-label"
                              for="flexRadioDefault-2"> Alphabetically, A-Z </label> 
                            </div>
                          <div className="form-check mb-3"> 
                            <input className="sort-by form-check-input" type="radio"
                              name="flexRadioDefault" data-bs-dismiss="offcanvas" id="flexRadioDefault-3"
                              data-sort-column-by="name" data-order-by="desc"/> <label className="form-check-label"
                              for="flexRadioDefault-3"> Alphabetically, Z-A </label>
                             </div>
                          <div className="form-check mb-3"> 
                            <input className="sort-by form-check-input" type="radio"
                              name="flexRadioDefault" data-bs-dismiss="offcanvas" id="flexRadioDefault-4"
                              data-sort-column-by="updated_at" data-order-by="desc"/> <label className="form-check-label"
                              for="flexRadioDefault-4"> Best Selling </label> 
                            </div>
                          <div className="form-check mb-3"> 
                            <input className="sort-by form-check-input" type="radio"
                              name="flexRadioDefault" data-bs-dismiss="offcanvas" id="flexRadioDefault-5"
                              data-sort-column-by="price" data-order-by="asc"/> <label className="form-check-label"
                              for="flexRadioDefault-5"> Price, low to high </label> 
                            </div>
                          <div className="form-check mb-3"> 
                            <input className="sort-by form-check-input" type="radio"
                              name="flexRadioDefault" data-bs-dismiss="offcanvas" id="flexRadioDefault-6"
                              data-sort-column-by="price" data-order-by="desc"/> <label className="form-check-label"
                              for="flexRadioDefault-6"> Price, high to low </label> 
                            </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
 
       <Footer/>
    </>
  );
};

export default ProductList;
