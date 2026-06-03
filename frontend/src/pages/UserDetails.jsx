import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import api from '../services/api.js';

export default function UserDetails() {
  const [user, setUser] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    api.get(`/admin/users/${id}`).then((res) => setUser(res.data));
  }, [id]);

  if (!user) return <Layout><p>Loading...</p></Layout>;

  return (
    <Layout>
      <h1>User Details</h1>
      <div className="details-box">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Address:</strong> {user.address}</p>
        <p><strong>Role:</strong> {user.role}</p>
        {user.role === 'owner' && <p><strong>Average Rating:</strong> {user.averageRating}</p>}
      </div>
    </Layout>
  );
}
