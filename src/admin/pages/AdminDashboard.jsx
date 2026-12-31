
import {
  FaBriefcase,
  FaClipboardList,
  FaEnvelope,
  FaUsers,
  FaChartLine,
  FaSignOutAlt,
  FaFolderOpen,
  FaCog,
  FaTachometerAlt
} from "react-icons/fa";

import "../css/Admin.css";

function AdminDashboard() {
  const stats = [
    { title: "Total Projects", value: "12", icon: <FaBriefcase /> },
    { title: "Total Bookings", value: "08", icon: <FaClipboardList /> },
    { title: "Total Messages", value: "15", icon: <FaEnvelope /> },
    { title: "Total Clients", value: "06", icon: <FaUsers /> },
  ];

  return (
    <div className="admin-dashboard">

      <aside className="admin-sidebar">
        <div className="admin-brand">R<span>.</span> Admin</div>

        <p className="admin-menu-label">MAIN MENU</p>

        <a href="#dashboard" className="admin-menu-item active">
          <FaTachometerAlt /> Dashboard
        </a>

        <a href="#projects" className="admin-menu-item">
          <FaFolderOpen /> Projects
        </a>

        <a href="#bookings" className="admin-menu-item">
          <FaClipboardList /> Bookings
        </a>

        <a href="#messages" className="admin-menu-item">
          <FaEnvelope /> Messages
        </a>

        <a href="#clients" className="admin-menu-item">
          <FaUsers /> Clients
        </a>

        <a href="#settings" className="admin-menu-item">
          <FaCog /> Settings
        </a>

        <button
          className="admin-logout"
          onClick={() => window.location.href = "/admin/login"}
        >
          <FaSignOutAlt /> Logout
        </button>
      </aside>

      <main className="admin-main">

        <header className="admin-topbar">
          <div>
            <h2>Dashboard Overview</h2>
            <p>Welcome back, Admin!</p>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">R</div>
            <div>
              <strong>Administrator</strong>
              <small>Super Admin</small>
            </div>
          </div>
        </header>

        <section className="admin-stats-grid">
          {stats.map((item, index) => (
            <div className="admin-stat-card" key={index}>
              <div className="admin-stat-icon">{item.icon}</div>
              <p>{item.title}</p>
              <h2>{item.value}</h2>
            </div>
          ))}
        </section>

        <section className="admin-content-card">
          <div className="admin-section-heading">
            <h3>Recent Bookings</h3>
            <span>View All</span>
          </div>

          <div className="admin-empty-state">
            <FaClipboardList />
            <h3>No Bookings Yet</h3>
            <p>New client bookings will appear here.</p>
          </div>
        </section>

        <section className="admin-content-card" id="projects">
          <div className="admin-section-heading">
            <h3>Recent Projects</h3>
            <span>Manage Projects</span>
          </div>

          <div className="admin-empty-state">
            <FaFolderOpen />
            <h3>No Projects Loaded</h3>
            <p>Your portfolio projects will appear here.</p>
          </div>
        </section>

        <footer className="admin-dashboard-footer">
          © 2026 Ripukesh Portfolio Admin Panel
        </footer>

      </main>
    </div>
  );
}

export default AdminDashboard;
