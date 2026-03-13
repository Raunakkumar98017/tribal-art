import React, { useState, useEffect } from 'react';
import { useAuth } from '../../Context/AuthContext';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Tab state: 'list' | 'add' | 'edit'
  const [activeTab, setActiveTab] = useState('list');
  const [editingId, setEditingId] = useState(null);
  
  // Add Product Form State
  const [formData, setFormData] = useState({
    name: '',
    image: '/images/',
    region: '',
    category: '',
    description: '',
    price: 0,
    countInStock: 0,
    isTrending: false,
    isNewItem: false,
  });

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error('Failed to fetch products');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this artwork?')) return;
    
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (!res.ok) throw new Error('Failed to delete product');
      // Refresh list
      fetchProducts();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEditClick = (product) => {
    setFormData({
      name: product.name,
      image: product.image,
      region: product.region,
      category: product.category,
      description: product.description,
      price: product.price,
      countInStock: product.countInStock,
      isTrending: product.isTrending || false,
      isNewItem: product.isNewItem || false,
    });
    setEditingId(product._id);
    setActiveTab('edit');
  };

  const handleCreateOrUpdate = async (e) => {
    e.preventDefault();
    try {
      const url = editingId ? `/api/products/${editingId}` : '/api/products';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      if (!res.ok) throw new Error(`Failed to ${editingId ? 'update' : 'create'} product`);
      
      alert(`Product ${editingId ? 'updated' : 'created'} successfully!`);
      setActiveTab('list');
      setEditingId(null);
      fetchProducts();
      // Reset form
      setFormData({
        name: '', image: '/images/', region: '', category: '', description: '',
        price: 0, countInStock: 0, isTrending: false, isNewItem: false,
      });
    } catch (err) {
      alert(err.message);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="admin-page">
      <div className="admin-container">
        
        <aside className="admin-sidebar">
          <h2>Admin Panel</h2>
          <nav>
            <button 
              className={activeTab === 'list' ? 'active' : ''} 
              onClick={() => { setActiveTab('list'); setEditingId(null); }}
            >
              Inventory List
            </button>
            <button 
              className={activeTab === 'add' ? 'active' : ''} 
              onClick={() => { 
                setActiveTab('add'); 
                setEditingId(null);
                setFormData({
                  name: '', image: '/images/', region: '', category: '', description: '',
                  price: 0, countInStock: 0, isTrending: false, isNewItem: false,
                });
              }}
            >
              Add New Artwork
            </button>
          </nav>
        </aside>

        <main className="admin-main">
          {activeTab === 'list' && (
            <div className="admin-list-view">
              <h2>Inventory Overview</h2>
              {loading ? <p>Loading products...</p> : error ? <p className="error">{error}</p> : (
                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>NAME</th>
                        <th>PRICE</th>
                        <th>CATEGORY</th>
                        <th>REGION</th>
                        <th>STOCK</th>
                        <th>ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map(product => (
                        <tr key={product._id}>
                          <td className="sm-txt">{product._id.substring(18, 24)}</td>
                          <td className="bld-txt">{product.name}</td>
                          <td>₹{product.price}</td>
                          <td>{product.category}</td>
                          <td>{product.region}</td>
                          <td>{product.countInStock}</td>
                          <td>
                            <button className="edit-btn" onClick={() => handleEditClick(product)} style={{marginRight: '8px'}}>Edit</button>
                            <button className="del-btn" onClick={() => handleDelete(product._id)}>Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {(activeTab === 'add' || activeTab === 'edit') && (
            <div className="admin-form-view">
              <h2>{activeTab === 'edit' ? 'Edit Artwork' : 'Add New Artwork'}</h2>
              <p className="helper-text">{activeTab === 'edit' ? 'Update details for this item.' : 'Add a new item to the store catalog.'}</p>
              
              <form onSubmit={handleCreateOrUpdate} className="admin-form">
                <div className="input-row">
                  <div className="input-group">
                    <label>Artwork Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                  </div>
                  <div className="input-group">
                    <label>Price (₹)</label>
                    <input type="number" name="price" value={formData.price} onChange={handleChange} required />
                  </div>
                </div>

                <div className="input-row">
                  <div className="input-group">
                    <label>Category</label>
                    <input type="text" name="category" placeholder="e.g. Madhubani" value={formData.category} onChange={handleChange} required />
                  </div>
                  <div className="input-group">
                    <label>Region</label>
                    <input type="text" name="region" placeholder="e.g. Bihar" value={formData.region} onChange={handleChange} required />
                  </div>
                </div>

                <div className="input-group">
                  <label>Image Path</label>
                  <p className="tiny-help">Format: /images/filename.jpg (Make sure the image is in the backend public/images folder)</p>
                  <input type="text" name="image" value={formData.image} onChange={handleChange} required />
                </div>

                <div className="input-group">
                  <label>Description</label>
                  <textarea name="description" rows="3" value={formData.description} onChange={handleChange} required></textarea>
                </div>

                <div className="input-row">
                  <div className="input-group">
                    <label>Stock Count</label>
                    <input type="number" name="countInStock" value={formData.countInStock} onChange={handleChange} required />
                  </div>
                  <div className="input-group checkbox-group">
                    <label>
                      <input type="checkbox" name="isTrending" checked={formData.isTrending} onChange={handleChange} />
                      Mark as Trending
                    </label>
                    <label>
                      <input type="checkbox" name="isNewItem" checked={formData.isNewItem} onChange={handleChange} />
                      Mark as New
                    </label>
                  </div>
                </div>

                <button type="submit" className="submit-btn">{activeTab === 'edit' ? 'Update Artifact' : 'Create Artifact'}</button>
              </form>
            </div>
          )}
        </main>

      </div>
    </div>
  );
};

export default AdminDashboard;
