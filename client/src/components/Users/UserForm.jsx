import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createUser, updateUser } from '../../features/usersSlice';
import { useNavigate, useParams } from 'react-router-dom';

function UserForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const users = useSelector((state) => state.users.users);
  const existingUser = users.find((u) => u._id === id);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '', 
    role: 'user',
  });

  useEffect(() => {
    if (existingUser) {
      setFormData({
        name: existingUser.name || '',
        email: existingUser.email || '',
        password: '', 
        role: existingUser.role || 'user',
      });
    }
  }, [existingUser]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (id) {
      const updateData = { name: formData.name, email: formData.email, role: formData.role };
      if (formData.password.trim()) updateData.password = formData.password;

      await dispatch(updateUser({ id, userData: updateData }));
    } else {
      await dispatch(createUser(formData));
    }

    navigate('/users');
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '500px' }}>
      <h3>{id ? 'Edit User' : 'Add User'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Name</label>
          <input
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="User name"
          />
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            type="email"
            placeholder="Email address"
          />
        </div>
        <div className="mb-3">
          <label>Password {id ? '(leave blank to keep unchanged)' : ''}</label>
          <input
            className="form-control"
            name="password"
            value={formData.password}
            onChange={handleChange}
            type="password"
            placeholder={id ? 'New password (optional)' : 'Password'}
            {...(!id && { required: true })}
          />
        </div>
        <div className="mb-3">
          <label>Role</label>
          <select
            className="form-select"
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <button className="btn btn-success w-100" type="submit">
          {id ? 'Update' : 'Create'}
        </button>
      </form>
    </div>
  );
}

export default UserForm;
