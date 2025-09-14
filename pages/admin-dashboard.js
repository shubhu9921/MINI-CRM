export default function AdminDashboard() {
  return (
    <div className="container mt-5">
      <h2>Welcome, Admin 🛠️</h2>
      <p>You can manage users, roles, and overall system settings here.</p>

      <ul>
        <li><a href="/users">Manage Users</a></li>
        <li><a href="/leads">View All Leads</a></li>
        <li><a href="/opportunities">View All Opportunities</a></li>
      </ul>
    </div>
  );
}
