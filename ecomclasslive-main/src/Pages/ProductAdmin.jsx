import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

function ProductAdmin() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    image: '',
    price: '',
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const { token } = useAuth();
  const BACKEND_API = import.meta.env.VITE_BACKEND_API;

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${BACKEND_API}/products`);
      if (!response.ok) {
        setProducts([]);
        setMessage('Error fetching products');
        setIsError(true);
        return;
      }

      const data = await response.json();
      let items = [];
      if (Array.isArray(data)) items = data;
      else if (data.products && Array.isArray(data.products)) items = data.products;

      const sanitized = items.map(p => ({
        ...p,
        image: p && p.image && p.image.toString().trim() ? p.image.toString().trim() : 'https://via.placeholder.com/160x160?text=No+Image'
      }));

      setProducts(sanitized);
    } catch (error) {
      setMessage('Error fetching products');
      setIsError(true);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    if (!formData.title || !formData.image || !formData.price) {
      setMessage('All fields are required');
      setIsError(true);
      setLoading(false);
      return;
    }

    try {
      const url = editingId
        ? `${BACKEND_API}/products/${editingId}`
        : `${BACKEND_API}/products`;

      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      setMessage(data.msg || 'Operation successful');
      setIsError(false);

      if (response.ok || data.msg?.includes('updated') || data.msg?.includes('added')) {
        setFormData({ title: '', image: '', price: '' });
        setEditingId(null);
        fetchProducts();
      }
    } catch (error) {
      setMessage(error.message);
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setFormData({
      title: product.title,
      image: product.image,
      price: product.price,
    });
    setEditingId(product._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      const response = await fetch(`${BACKEND_API}/products/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data = await response.json();
      setMessage(data.msg || 'Product deleted');
      setIsError(false);
      fetchProducts();
    } catch (error) {
      setMessage(error.message);
      setIsError(true);
    }
  };

  const handleCancel = () => {
    setFormData({ title: '', image: '', price: '' });
    setEditingId(null);
  };

  return (
    <div className="admin-bg">
      <div className="admin-container">
        <h2 className="admin-title">📦 Product Management</h2>

        <form className="admin-form" onSubmit={handleSubmit}>
          <h3 className="admin-form-title">
            {editingId ? 'Edit Product' : 'Add New Product'}
          </h3>

          <div className="form-group">
            <label className="form-label">Product Title</label>
            <input
              className="form-input"
              type="text"
              name="title"
              placeholder="Product title"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Image URL</label>
            <input
              className="form-input"
              type="text"
              name="image"
              placeholder="Image URL"
              value={formData.image}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Price</label>
            <input
              className="form-input"
              type="number"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleChange}
            />
          </div>

          {message && (
            <div className={`form-message ${isError ? 'error' : 'success'}`}>
              {message}
            </div>
          )}

          <div className="admin-form-buttons">
            <button className="form-btn" type="submit" disabled={loading}>
              {loading ? 'Processing...' : editingId ? 'Update' : 'Add'}
            </button>
            {editingId && (
              <button
                className="form-btn cancel-btn"
                type="button"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="admin-products">
          <h3 className="admin-products-title">All Products</h3>
          <div className="admin-products-grid">
            {products.length > 0 ? (
              products.map((product) => (
                <div key={product._id} className="admin-product-card">
                  <img
                    src={product.image || 'https://via.placeholder.com/160x160?text=No+Image'}
                    alt={product.title || 'Product image'}
                    className="admin-product-img"
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://via.placeholder.com/160x160?text=No+Image' }}
                  />
                  <div className="admin-product-info">
                    <h4 className="admin-product-title">{product.title.slice(0, 30)}</h4>
                    <p className="admin-product-price">${product.price}</p>
                  </div>
                  <div className="admin-product-actions">
                    <button
                      className="admin-edit-btn"
                      onClick={() => handleEdit(product)}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="admin-delete-btn"
                      onClick={() => handleDelete(product._id)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="admin-empty">No products found</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductAdmin;
