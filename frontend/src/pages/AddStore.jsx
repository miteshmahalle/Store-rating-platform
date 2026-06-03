import { useEffect, useState } from 'react';
import Layout from '../components/Layout.jsx';
import Message from '../components/Message.jsx';
import api from '../services/api.js';
import { validateUserInput } from '../utils.js';

export default function AddStore() {
  const [owners, setOwners] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', address: '', owner_id: '' });
  const [message, setMessage] = useState('');
  const [type, setType] = useState('error');

  useEffect(() => {
    api.get('/admin/owners').then((res) => setOwners(res.data));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const error = validateUserInput({ ...form, password: 'Store@123' });
    if (error) {
      setType('error');
      return setMessage(error);
    }
    if (!form.owner_id) {
      setType('error');
      return setMessage('Please select store owner.');
    }

    try {
      const res = await api.post('/admin/stores', form);
      setType('success');
      setMessage(res.data.message);
      setForm({ name: '', email: '', address: '', owner_id: '' });
    } catch (err) {
      setType('error');
      setMessage(err.response?.data?.message || 'Could not add store.');
    }
  };

  return (
    <Layout>
      <h1>Add Store</h1>
      <form className="form-box" onSubmit={submit}>
        <Message type={type} text={message} />
        <label>Store Name</label>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <label>Store Email</label>
        <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <label>Address</label>
        <textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        <label>Owner</label>
        <select value={form.owner_id} onChange={(e) => setForm({ ...form, owner_id: e.target.value })}>
          <option value="">Select owner</option>
          {owners.map((owner) => <option key={owner.id} value={owner.id}>{owner.name}</option>)}
        </select>
        <button type="submit">Save Store</button>
      </form>
    </Layout>
  );
}
