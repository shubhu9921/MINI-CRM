import { useEffect, useState } from 'react';
import { apiRequest } from '../utils/api';

export default function Dashboard() {
  const [leadCounts, setLeadCounts] = useState({});
  const [oppCounts, setOppCounts] = useState({});

  useEffect(() => {
    async function fetchCounts() {
      try {
        const leads = await apiRequest('/leads/counts');
        const opportunities = await apiRequest('/opportunities/counts');
        setLeadCounts(leads);
        setOppCounts(opportunities);
      } catch (err) {
        alert('Failed to fetch dashboard data');
      }
    }
    fetchCounts();
  }, []);

  return (
    <div className="container mt-4">
      <h1>Dashboard</h1>
      <div className="row">
        <div className="col">
          <h3>Leads by Status</h3>
          <ul>
            {Object.entries(leadCounts).map(([status, count]) => (
              <li key={status}>{status}: {count}</li>
            ))}
          </ul>
        </div>
        <div className="col">
          <h3>Opportunities by Stage</h3>
          <ul>
            {Object.entries(oppCounts).map(([stage, count]) => (
              <li key={stage}>{stage}: {count}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
