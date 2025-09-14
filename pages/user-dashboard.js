export default function UserDashboard() {
  return (
    <div className="container mt-5">
      <h2>Welcome, Sales Rep 👋</h2>
      <p>This is your dashboard. You can manage your own leads and opportunities here.</p>

      <ul>
        <li><a href="/leads">My Leads</a></li>
        <li><a href="/opportunities">My Opportunities</a></li>
      </ul>
    </div>
  );
}
