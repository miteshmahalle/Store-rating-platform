import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const links = {
    admin: [
      { to: '/admin', label: 'Dashboard' },
      { to: '/admin/users', label: 'Users' },
      { to: '/admin/stores', label: 'Stores' },
      { to: '/admin/add-user', label: 'Add User' },
      { to: '/admin/add-store', label: 'Add Store' }
    ],
    user: [{ to: '/user', label: 'Stores' }],
    owner: [{ to: '/owner', label: 'Dashboard' }]
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div>
      <header className="header">
        <div>
          <h2>Store Rating Platform</h2>
          <p>{user?.name}</p>
        </div>
        <button onClick={handleLogout}>Logout</button>
      </header>
      <div className="app-shell">
        <aside className="sidebar">
          {(links[user?.role] || []).map((link) => (
            <NavLink key={link.to} to={link.to} end>
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/change-password">Change Password</NavLink>
        </aside>
        <main className="main-content">{children}</main>
      </div>
    </div>
  );
}
