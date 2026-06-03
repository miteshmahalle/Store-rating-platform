import { useEffect, useState } from 'react';
import Layout from '../components/Layout.jsx';
import api from '../services/api.js';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });

  useEffect(() => {
    api.get('/admin/dashboard').then((res) => setStats(res.data));
  }, []);

  return (
    <Layout>
      <h1>Admin Dashboard</h1>
      <div className="cards">
        <div className="card"><h3>Total Users</h3><p>{stats.totalUsers}</p></div>
        <div className="card"><h3>Total Stores</h3><p>{stats.totalStores}</p></div>
        <div className="card"><h3>Total Ratings</h3><p>{stats.totalRatings}</p></div>
      </div>
    </Layout>
  );
}
