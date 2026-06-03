import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import UsersList from './pages/UsersList.jsx';
import StoresList from './pages/StoresList.jsx';
import AddUser from './pages/AddUser.jsx';
import AddStore from './pages/AddStore.jsx';
import UserDetails from './pages/UserDetails.jsx';
import UserDashboard from './pages/UserDashboard.jsx';
import OwnerDashboard from './pages/OwnerDashboard.jsx';
import ChangePassword from './pages/ChangePassword.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute roles={['admin']}><UsersList /></ProtectedRoute>} />
        <Route path="/admin/users/:id" element={<ProtectedRoute roles={['admin']}><UserDetails /></ProtectedRoute>} />
        <Route path="/admin/stores" element={<ProtectedRoute roles={['admin']}><StoresList /></ProtectedRoute>} />
        <Route path="/admin/add-user" element={<ProtectedRoute roles={['admin']}><AddUser /></ProtectedRoute>} />
        <Route path="/admin/add-store" element={<ProtectedRoute roles={['admin']}><AddStore /></ProtectedRoute>} />
        <Route path="/user" element={<ProtectedRoute roles={['user']}><UserDashboard /></ProtectedRoute>} />
        <Route path="/owner" element={<ProtectedRoute roles={['owner']}><OwnerDashboard /></ProtectedRoute>} />
        <Route path="/change-password" element={<ProtectedRoute><ChangePassword /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}
