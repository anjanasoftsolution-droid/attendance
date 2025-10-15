import React, { useEffect, useState } from 'react';
import axios from 'axios';

function StudentManagement() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', class: '', rollNumber: '', details: '' });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await axios.get('http://localhost:5000/api/students');
    setStudents(res.data);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/students/${editingId}`, form);
        setMessage('Student updated');
      } else {
        await axios.post('http://localhost:5000/api/students', form);
        setMessage('Student added');
      }
      setForm({ name: '', class: '', rollNumber: '', details: '' });
      setEditingId(null);
      fetchStudents();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error');
    }
  };

  const handleEdit = (student) => {
    setForm(student);
    setEditingId(student._id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/students/${id}`);
    setMessage('Student deleted');
    fetchStudents();
  };

  return (
    <div>
      <h2>Student Management</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="class" placeholder="Class" value={form.class} onChange={handleChange} required />
        <input name="rollNumber" placeholder="Roll Number" value={form.rollNumber} onChange={handleChange} required />
        <input name="details" placeholder="Details" value={form.details} onChange={handleChange} />
        <button type="submit">{editingId ? 'Update' : 'Add'} Student</button>
      </form>
      <p>{message}</p>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th><th>Class</th><th>Roll Number</th><th>Details</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.class}</td>
              <td>{s.rollNumber}</td>
              <td>{s.details}</td>
              <td>
                <button onClick={() => handleEdit(s)}>Edit</button>
                <button onClick={() => handleDelete(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentManagement;