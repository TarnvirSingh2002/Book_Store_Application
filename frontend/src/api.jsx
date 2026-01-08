const API_URL = 'http://localhost:5000/api';

export const fetchFeaturedBooks = () => fetch(`${API_URL}/books/featured`).then(res => res.json());
export const fetchBookById = (id) => fetch(`${API_URL}/books/${id}`).then(res => res.json());
export const checkoutCart = (cart, customer) => fetch(`${API_URL}/cart/checkout`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ cart, customer })
}).then(res => res.json());