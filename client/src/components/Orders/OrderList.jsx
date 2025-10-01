import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrders } from '../../features/ordersSlice';

function OrderList() {
  const dispatch = useDispatch();
  const { orders, loading, error } = useSelector(state => state.orders);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  if (loading) return <p>Loading orders...</p>;
  if (error) return <p className="text-danger">Error: {error}</p>;

  return (
    <div>
      <h2>All Orders</h2>
      {orders.length === 0 && <p>No orders found.</p>}

      {orders.map(order => (
        <div key={order._id} className="card mb-3 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">Order ID: {order._id}</h5>
            <p>
              <strong>User:</strong> {order.user.name} ({order.user.email})
            </p>
            <p>
              <strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}
            </p>

            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Image</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {order.products.map(item => (
                  <tr key={item._id}>
                    <td>{item.product.title}</td>
                    <td>
                      <img 
                        src={`http://your-api-base-url/uploads/${item.product.image[0]}`} 
                        alt={item.product.title} 
                        style={{ width: '50px', height: '50px', objectFit: 'cover' }} 
                      />
                    </td>
                    <td>${item.product.price.toFixed(2)}</td>
                    <td>{item.quantity}</td>
                    <td>${(item.product.price * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h5>Total Price: ${order.totalPrice.toFixed(2)}</h5>
          </div>
        </div>
      ))}
    </div>
  );
}

export default OrderList;
