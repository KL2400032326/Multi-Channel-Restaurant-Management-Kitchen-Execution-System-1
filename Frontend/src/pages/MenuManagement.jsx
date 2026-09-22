import { useEffect, useState } from 'react';
import { menuApi } from '../api/menuApi';

const EMPTY_FORM = {
  name: '',
  description: '',
  price: '',
  availabilityStatus: 'AVAILABLE',
};

function MenuManagement() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  const fetchMenu = async () => {
    try {
      const response = await menuApi.getAll();
      setItems(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error('Menu management fetch failed:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Name is required.');
      return false;
    }

    if (!formData.description.trim()) {
      setError('Description is required.');
      return false;
    }

    if (Number(formData.price) <= 0) {
      setError('Price must be greater than zero.');
      return false;
    }

    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!validateForm()) {
      return;
    }

    const payload = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      price: Number(formData.price),
      availabilityStatus: formData.availabilityStatus,
    };

    try {
      if (editingId) {
        await menuApi.update(editingId, payload);
      } else {
        await menuApi.create(payload);
      }

      setFormData(EMPTY_FORM);
      setEditingId(null);
      fetchMenu();
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to save menu item.');
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price,
      availabilityStatus: item.availabilityStatus,
    });
  };

  const handleDelete = async (itemId) => {
    const confirmed = window.confirm('Are you sure you want to delete this menu item?');
    if (!confirmed) return;

    try {
      await menuApi.remove(itemId);
      fetchMenu();
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const handleAvailabilityToggle = async (itemId, status) => {
    try {
      await menuApi.updateAvailability(itemId, status);
      fetchMenu();
    } catch (err) {
      console.error('Availability update failed:', err);
    }
  };

  return (
    <div className="page-block">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Menu Management</p>
          <h1>Manage restaurant catalog</h1>
        </div>
      </div>

      <div className="admin-panel">
        <form className="form-card" onSubmit={handleSubmit}>
          <h3>{editingId ? 'Edit item' : 'Add menu item'}</h3>
          {error && <div className="error-box">{error}</div>}

          <label>
            <span>Name</span>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
          </label>

          <label>
            <span>Description</span>
            <textarea name="description" value={formData.description} onChange={handleChange} rows="3" required />
          </label>

          <label>
            <span>Price</span>
            <input type="number" step="0.01" min="0.01" name="price" value={formData.price} onChange={handleChange} required />
          </label>

          <label>
            <span>Availability</span>
            <select name="availabilityStatus" value={formData.availabilityStatus} onChange={handleChange}>
              <option value="AVAILABLE">AVAILABLE</option>
              <option value="UNAVAILABLE">UNAVAILABLE</option>
            </select>
          </label>

          <div className="button-stack">
            <button type="submit" className="primary-btn">{editingId ? 'Update Item' : 'Add Item'}</button>
            {editingId && (
              <button type="button" className="secondary-btn" onClick={() => { setEditingId(null); setFormData(EMPTY_FORM); }}>Cancel</button>
            )}
          </div>
        </form>

        <div className="table-card">
          {loading ? <div className="loading-box">Loading menu...</div> : (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>${Number(item.price || 0).toFixed(2)}</td>
                    <td>
                      <button type="button" className="inline-status" onClick={() => handleAvailabilityToggle(item.id, item.availabilityStatus === 'AVAILABLE' ? 'UNAVAILABLE' : 'AVAILABLE')}>
                        {item.availabilityStatus}
                      </button>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button type="button" className="secondary-btn tiny" onClick={() => handleEdit(item)}>Edit</button>
                        <button type="button" className="danger-btn tiny" onClick={() => handleDelete(item.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default MenuManagement;
