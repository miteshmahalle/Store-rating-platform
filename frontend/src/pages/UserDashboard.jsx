import { useEffect, useState } from 'react';
import Layout from '../components/Layout.jsx';
import Message from '../components/Message.jsx';
import api from '../services/api.js';

export default function UserDashboard() {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: '', address: '' });
  const [ratings, setRatings] = useState({});
  const [message, setMessage] = useState('');

  const loadStores = async () => {
    const res = await api.get('/user/stores', { params: filters });
    setStores(res.data);
    const nextRatings = {};
    res.data.forEach((store) => {
      nextRatings[store.id] = store.myRating || 1;
    });
    setRatings(nextRatings);
  };

  useEffect(() => {
    loadStores();
  }, []);

  const saveRating = async (storeId) => {
    try {
      const res = await api.post('/user/ratings', { storeId, rating: Number(ratings[storeId]) });
      setMessage(res.data.message);
      loadStores();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not save rating.');
    }
  };

  return (
    <Layout>
      <h1>User Dashboard</h1>
      <Message text={message} />
      <div className="filters">
        <input placeholder="Store name" value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
        <input placeholder="Address" value={filters.address} onChange={(e) => setFilters({ ...filters, address: e.target.value })} />
        <button onClick={loadStores}>Search</button>
      </div>
      <div className="store-grid">
        {stores.map((store) => (
          <div className="store-card" key={store.id}>
            <h3>{store.name}</h3>
            <p>{store.address}</p>
            <p><strong>Overall Rating:</strong> {store.overallRating}</p>
            <p><strong>My Rating:</strong> {store.myRating || 'Not rated'}</p>
            <select value={ratings[store.id] || 1} onChange={(e) => setRatings({ ...ratings, [store.id]: e.target.value })}>
              {[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
            <button onClick={() => saveRating(store.id)}>{store.myRating ? 'Update Rating' : 'Submit Rating'}</button>
          </div>
        ))}
      </div>
    </Layout>
  );
}
