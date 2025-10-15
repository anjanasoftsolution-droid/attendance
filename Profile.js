import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Profile() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    // In a real app, fetch user data from backend using token
    // For this example, use dummy data or fetch from localStorage
    const user = JSON.parse(localStorage.getItem('user')) || {};
    setForm({ name: user.name || '', email: user.email || '', password: '' });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Get userId from localStorage or JWT payload
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user'));
      const res = await axios.put('http://localhost:5000/api/auth/profile', 
        { userId: user.userId, ...form },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(res.data.message);
      localStorage.setItem('user', JSON.stringify(res.data.user));
    } catch (err) {
      setMessage(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div>
      <h2>User Profile</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required type="email" />
        <input name="password" placeholder="New Password (optional)" value={form.password} onChange={handleChange} type="password" />
        <button type="submit">Update Profile</button>
      </form>
      <p>{message}</p>
    </div>
  );
}

export default Profile;