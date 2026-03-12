import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DataTable from "react-data-table-component";
import { Modal, Button } from "react-bootstrap";
import API_BASE_URL from "../Config";
import Header from "./Header";
import Footer from "./Footer";

const OrderList = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const token = localStorage.getItem("authToken");

  useEffect(() => {
    fetch(`${API_BASE_URL}api/orders`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status && data.data?.data) {
          setOrders(data.data.data);
        }
      })
      .catch((err) => console.error("Error loading orders:", err))
      .finally(() => setLoading(false));
  }, [token]);

  const handleView = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const handleClose = () => setShowModal(false);

  const handleTrack = (orderId) => {
    navigate(`/trackorder/${orderId}`);
    // alert(`Track order clicked for: ${orderId}`);
    // You can navigate(`/track-order/${orderId}`) here if you have a route
  };

  const columns = [
    {
      name: "Order ID",
      selector: (row) => row.orderid,
      sortable: true,
      width: "140px",
    },
    {
      name: "Customer",
      selector: (row) => row.name,
      sortable: true,
      width: "160px",
    },
    {
      name: "Email",
      selector: (row) => row.email,
      width: "220px",
    },
    {
      name: "Order Date",
      selector: (row) => row.orderdate,
      width: "140px",
    },
    {
      name: "Total Amount",
      selector: (row) => `₹${row.totalamount}`,
      width: "140px",
    },
    {
      name: "Status",
      selector: (row) => row.status,
      width: "120px",
      cell: (row) => (
        <span
          className={`badge ${
            row.status === "Paid"
              ? "bg-success"
              : row.status === "Un Paid"
              ? "bg-danger"
              : "bg-secondary"
          }`}
        >
          {row.status}
        </span>
      ),
    },
  
    {
      name: "Action",
      width: "100px",
      cell: (row) => (
        <> 
        <div className="d-flex gap-2">
          <button
            className="btn btn-sm btn-label-primary btn-icon"
            onClick={() => handleView(row)}
            title="View"
          >
            <i className="mdi mdi-eye"></i>
          </button> 
          <button
            className="btn btn-sm btn-label-primary btn-icon"
            onClick={() => handleTrack(row.orderid)}
            title="Track"
          >
            <i className="mdi mdi-tractor"></i>
          </button> 
        </div>
        </>
      ),
    },
  ];

  return (
    <div id="layout-wrapper">
      <Header />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h4 className="mb-0">Order List</h4>
              </div>
              <div className="card-body">
                <DataTable
                  columns={columns}
                  data={orders}
                  progressPending={loading}
                  pagination
                  highlightOnHover
                  striped
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Modal for Product Details ===== */}
      <Modal show={showModal} onHide={handleClose} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Order Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedOrder ? (
            <>
              <h5>Order ID: {selectedOrder.orderid}</h5>
              <p>
                <strong>Customer:</strong> {selectedOrder.name} (
                {selectedOrder.email})
              </p>
              <p>
                <strong>Address:</strong> {selectedOrder.address},{" "}
                {selectedOrder.city}, {selectedOrder.state},{" "}
                {selectedOrder.country}
              </p>
              <hr />
              <div className="table-responsive">
                <table className="table table-bordered align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Image</th>
                      <th>Product Name</th>
                      <th>Price</th>
                      <th>Discount %</th>
                      <th>Quantity</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.keys(selectedOrder.order_products).map((key) => {
                      const p = selectedOrder.order_products[key];
                      return (
                        <tr key={key}>
                          <td>
                            <img
                              src={p.image}
                              alt={p.name}
                              style={{
                                width: "70px",
                                height: "70px",
                                objectFit: "cover",
                                borderRadius: "6px",
                              }}
                            />
                          </td>
                          <td>{p.name}</td>
                          <td>₹{p.price}</td>
                          <td>{p.dprice} %</td>
                          <td>{p.qty}</td> 
                          <td>₹ {p.price - (p.price * p.dprice / 100)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="text-end">
                <h5>
                  <strong>Total Amount: ₹{selectedOrder.totalamount}</strong>
                </h5>
              </div>
            </>
          ) : (
            <p>Loading order details...</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      <Footer />
    </div>
  );
};

export default OrderList;
