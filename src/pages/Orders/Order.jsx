import React, { useState, useEffect } from 'react';
import './Order.css';
import { assets } from '../../assets/assets';
import { toast } from 'react-toastify';
import axios from 'axios';

const Order = ({ url }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAllOrders = async () => {
    setLoading(true);
    try {
      console.log("Fetching orders from:", url + "/api/order/list");
      const response = await axios.get(url + "/api/order/list");
      console.log("Response:", response.data);
      
      if (response.data.success) {
        setOrders(response.data.data);
        console.log(`Loaded ${response.data.data.length} orders`);
      } else {
        toast.error("Error fetching orders");
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Network error while fetching orders");
    } finally {
      setLoading(false);
    }
  };

  const statusHandler = async (event, orderId) => {
    const newStatus = event.target.value;
    console.log(`Changing order ${orderId} to status: ${newStatus}`);
    
    try {
      const response = await axios.post(url + "/api/order/status", {
        orderId: orderId,
        status: newStatus
      });
      
      console.log("Status update response:", response.data);
      
      if (response.data.success) {
        toast.success("Order status updated successfully!");
        // Refresh the orders list to show updated status
        await fetchAllOrders();
      } else {
        toast.error("Failed to update order status");
        console.error("Status update failed:", response.data.message);
      }
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Network error while updating status");
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  if (loading) {
    return <div className="loading">Loading orders...</div>;
  }

  return (
    <div className="order add">
      <h3>Order Management</h3>
      <div className="order-list">
        {orders.length === 0 ? (
          <div className="no-orders">
            <p>No orders found</p>
            <button onClick={fetchAllOrders}>Refresh</button>
          </div>
        ) : (
          orders.map((order, index) => (
            <div key={order._id || index} className="order-item">
              <img src={assets.parcel_icon} alt="Order" />
              <div className="order-details">
                <p className="order-item-food">
                  {order.items && order.items.length > 0 ? (
                    order.items.map((item, itemIndex) => {
                      if (itemIndex === order.items.length - 1) {
                        return `${item.name} x ${item.quantity}`;
                      } else {
                        return `${item.name} x ${item.quantity}, `;
                      }
                    })
                  ) : "No items"}
                </p>
                <p className="order-item-name">
                  {order.address ? 
                    `${order.address.firstName} ${order.address.lastName}` : 
                    "No customer info"
                  }
                </p>
                <div className="order-item-address">
                  {order.address ? (
                    <>
                      <p>{order.address.street}</p>
                      <p>{`${order.address.city}, ${order.address.state}, ${order.address.country}, ${order.address.zipcode}`}</p>
                    </>
                  ) : (
                    <p>No address info</p>
                  )}
                </div>
                <p className="order-item-phone">
                  Phone: {order.address?.phone || "No phone"}
                </p>
              </div>
              <p className="order-items-count">Items: {order.items?.length || 0}</p>
              <p className="order-amount">${order.amount}</p>
              <select 
                onChange={(event) => statusHandler(event, order._id)} 
                value={order.status || "Food Processing"}
                className="status-select"
              >
                <option value="Food Processing">Food Processing</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Order;