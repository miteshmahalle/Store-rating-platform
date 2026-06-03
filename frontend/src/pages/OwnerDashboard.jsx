import { useEffect, useState } from 'react';
import Layout from '../components/Layout.jsx';
import api from '../services/api.js';

export default function OwnerDashboard() {
  const [data, setData] = useState({ averageRating: 0, stores: [], ratedUsers: [] });

  useEffect(() => {
    api.get('/owner/dashboard').then((res) => setData(res.data));
  }, []);

  return (
    <Layout>
      <h1>Store Owner Dashboard</h1>
      <div className="cards">
        <div className="card"><h3>Average Rating</h3><p>{data.averageRating}</p></div>
        <div className="card"><h3>My Stores</h3><p>{data.stores.length}</p></div>
      </div>
      <h2>Users Who Rated Store</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>User Name</th>
              <th>User Email</th>
              <th>Store</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            {data.ratedUsers.map((row, index) => (
              <tr key={`${row.userEmail}-${index}`}>
                <td>{row.userName}</td>
                <td>{row.userEmail}</td>
                <td>{row.storeName}</td>
                <td>{row.rating}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
