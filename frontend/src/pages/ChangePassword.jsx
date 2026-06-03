import { useState } from 'react';
import Layout from '../components/Layout.jsx';
import Message from '../components/Message.jsx';
import api from '../services/api.js';

export default function ChangePassword() {
  const [form, setForm] = useState({ oldPassword: '', newPassword: '' });
  const [message, setMessage] = useState('');
  const [type, setType] = useState('error');

  const submit = async (e) => {
    e.preventDefault();
    if (!/^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,16}$/.test(form.newPassword)) {
      setType('error');
      return setMessage('New password must be 8-16 characters with one uppercase and one special character.');
    }

    try {
      const res = await api.put('/auth/change-password', form);
      setType('success');
      setMessage(res.data.message);
      setForm({ oldPassword: '', newPassword: '' });
    } catch (err) {
      setType('error');
      setMessage(err.response?.data?.message || 'Could not change password.');
    }
  };

  return (
    <Layout>
      <h1>Change Password</h1>
      <form className="form-box" onSubmit={submit}>
        <Message type={type} text={message} />
        <label>Old Password</label>
        <input type="password" value={form.oldPassword} onChange={(e) => setForm({ ...form, oldPassword: e.target.value })} />
        <label>New Password</label>
        <input type="password" value={form.newPassword} onChange={(e) => setForm({ ...form, newPassword: e.target.value })} />
        <button type="submit">Change Password</button>
      </form>
    </Layout>
  );
}
