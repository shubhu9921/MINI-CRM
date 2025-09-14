import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { apiRequest } from '../utils/api';
import Layout from '../components/Layout';
import ProtectedRoute from '../components/ProtectedRoute';

export default function LeadsPage() {
  const [leads, setLeads] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';
  const role = typeof window !== 'undefined' ? localStorage.getItem('role') : '';

  useEffect(() => {
    if (!token) router.push('/login');
  }, [token, router]);

  useEffect(() => {
    if (!token) return;
    const fetchLeads = async () => {
      try {
        const data = await apiRequest('/leads');
        setLeads(data);
      } catch (err) {
        alert('Failed to load leads');
      } finally {
        setLoading(false);
      }
    };
    fetchLeads();
  }, [token]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addLead = async (e) => {
    e.preventDefault();
    try {
      const newLead = await apiRequest('/leads', 'POST', { ...form, status: 'New' });
      setLeads([...leads, newLead]);
      setForm({ name: '', email: '', phone: '' });
    } catch (err) {
      alert(err.message);
    }
  };

  const deleteLead = async (id) => {
    if (!confirm('Delete this lead?')) return;
    try {
      await apiRequest(`/leads/${id}`, 'DELETE');
      setLeads(leads.filter(l => l.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  const convertLead = async (id) => {
    if (!confirm('Convert this lead to opportunity?')) return;
    try {
      const updatedLead = await apiRequest(`/leads/${id}`, 'PATCH', { status: 'Qualified' });
      setLeads(leads.map(l => (l.id === id ? updatedLead : l)));
      alert('Lead converted!');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Leads</h1>

      {role === 'rep' && (
        <form onSubmit={addLead} className="row g-2 mb-4">
          <div className="col-md-3">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="form-control"
              placeholder="Name"
              required
            />
          </div>
          <div className="col-md-3">
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="form-control"
              placeholder="Email"
              required
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="form-control"
              placeholder="Phone"
              required
            />
          </div>
          <div className="col-md-3">
            <button type="submit" className="btn btn-success w-100">Add Lead</button>
          </div>
        </form>
      )}

      {loading ? (
        <p>Loading leads...</p>
      ) : (
        <table className="table table-bordered text-center">
          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map(lead => (
              <tr key={lead.id}>
                <td>{lead.name}</td>
                <td>{lead.email}</td>
                <td>{lead.phone}</td>
                <td>{lead.status}</td>
                <td>
                  {role === 'rep' && (
                    <>
                      <button className="btn btn-sm btn-danger me-2" onClick={() => deleteLead(lead.id)}>Delete</button>
                      {lead.status !== 'Qualified' && (
                        <button className="btn btn-sm btn-primary" onClick={() => convertLead(lead.id)}>Convert</button>
                      )}
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

LeadsPage.getLayout = function getLayout(page) {
  return (
    <ProtectedRoute>
      <Layout>{page}</Layout>
    </ProtectedRoute>
  );
};
