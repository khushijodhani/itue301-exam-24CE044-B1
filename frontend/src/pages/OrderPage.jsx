import React, { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const OrderPage = () => {
  const { token } = useContext(AuthContext);
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState('');
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [message, setMessage] = useState('');

  // Fetch restaurants for the dropdown
  useEffect(() => {
    axios.get('http://localhost:5000/api/v1/restaurants')
      .then(res => setRestaurants(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    
    try {
      const response = await axios.post(
        'http://localhost:5000/api/v1/orders',
        {
          restaurantId: selectedRestaurant,
          items: [{ name: itemName, quantity: Number(quantity) }],
          totalAmount: 0 // Simplification for exam
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setMessage('Order created successfully!');
    } catch (error) {
      if (error.response && error.response.status === 400) {
        setMessage('Validation error: ' + error.response.data.error.message);
      } else {
        setMessage('Failed to create order.');
      }
    }
  };

  return (
    <div className="page-container">
      <h1>Create Order</h1>
      {message && <div className={message.includes('success') ? 'msg-success' : 'msg-error'}>{message}</div>}
      
      <form onSubmit={handleSubmit} className="form-container">
        <div className="form-group">
          <label>Select Restaurant: </label>
          <select value={selectedRestaurant} onChange={(e) => setSelectedRestaurant(e.target.value)} required>
            <option value="">-- Choose a restaurant --</option>
            {restaurants.map(r => (
              <option key={r._id} value={r._id}>{r.name}</option>
            ))}
          </select>
        </div>
        
        <div className="form-group">
          <label>Item Name: </label>
          <input type="text" value={itemName} onChange={(e) => setItemName(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>Quantity: </label>
          <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>Delivery Address: </label>
          <input type="text" value={deliveryAddress} onChange={(e) => setDeliveryAddress(e.target.value)} required />
        </div>

        <button type="submit">Place Order</button>
      </form>

      <div className="preview-box">
        <h3>Live Preview</h3>
        <p><strong>Item to order:</strong> {itemName || 'None'}</p>
        <p><strong>Quantity:</strong> {quantity}</p>
        <p><strong>Delivering to:</strong> {deliveryAddress || 'Not specified'}</p>
      </div>
    </div>
  );
};

export default OrderPage;
