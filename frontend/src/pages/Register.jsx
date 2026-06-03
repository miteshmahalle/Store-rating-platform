import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import api from '../services/api.js';
import { validateUserInput } from '../utils.js';
import Message from '../components/Message.jsx';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '' });
  const [message, setMessage] = useState('');
  const [type, setType] = useState('error');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validateUserInput(form);
    if (error) {
      setType('error');
      return setMessage(error);
    }

    try {
      const res = await api.post('/auth/register', form);
      setType('success');
      setMessage(res.data.message);
      setTimeout(() => navigate('/login'), 900);
    } catch (err) {
      setType('error');
      setMessage(err.response?.data?.message || 'Registration failed.');
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Store Rating Platform</h1>
        <h3>Register</h3>
        <Message type={type} text={message} />
        <label>Name</label>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <label>Email</label>
        <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <label>Password</label>
        <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <label>Address</label>
        <textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        <button type="submit">Register</button>
        <p>Already registered? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
