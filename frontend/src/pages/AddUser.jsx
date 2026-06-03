import { useState } from 'react';
import Layout from '../components/Layout.jsx';
import Message from '../components/Message.jsx';
import api from '../services/api.js';
import { validateUserInput } from '../utils.js';

export default function AddUser() {
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '', role: 'user' });
  const [message, setMessage] = useState('');
  const [type, setType] = useState('error');

  const submit = async (e) => {
    e.preventDefault();
    const error = validateUserInput(form);
    if (error) {
      setType('error');
      return setMessage(error);
    }

    try {
      const res = await api.post('/admin/users', form);
      setType('success');
      setMessage(res.data.message);
      setForm({ name: '', email: '', password: '', address: '', role: 'user' });
    } catch (err) {
      setType('error');
      setMessage(err.response?.data?.message || 'Could not add user.');
    }
  };

  return (
    <Layout>
      <h1>Add User</h1>
      <form className="form-box" onSubmit={submit}>
        <Message type={type} text={message} />
        <label>Name</label>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <label>Email</label>
        <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <label>Password</label>
        <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <label>Address</label>
        <textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        <label>Role</label>
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="user">Normal User</option>
          <option value="owner">Store Owner</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit">Save User</button>
      </form>
    </Layout>
  );
}
