import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { apiRequest } from '../utils/api';
import Layout from '../components/Layout';
import ProtectedRoute from '../components/ProtectedRoute';

const STAGES = ['Discovery', 'Proposal', 'Won', 'Lost'];

export default function OpportunitiesPage() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ stage: '', value: '' });
  const router = useRouter();

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';
  const role = typeof window !== 'undefined' ? localStorage.getItem('role') : '';

  useEffect(() => {
    if (!token) router.push('/login');
  }, [token, router]);

  useEffect(() => {
    const fetchOpportunities = async () => {
      try {
        const data = await apiRequest('/opportunities');
        setOpportunities(data);
      } catch (err) {
        alert('Failed to load opportunities');
      } finally {
        setLoading(false);
      }
    };
    fetchOpportunities();
  }, []);

  const startEdit = (opp) => {
    setEditingId(opp.id);
    setForm({ stage: opp.stage, value: opp.value });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ stage: '', value: '' });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: name === 'value' ? Number(value) : value }));
  };

  const saveEdit = async (id) => {
    try {
      const updatedOpp = await apiRequest(`/opportunities/${id}`, 'PATCH', form);
      setOpportunities(opportunities.map(o => o.id === id ? updatedOpp : o));
      cancelEdit();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Opportunities</h1>

      {loading ? (
        <p>Loading opportunities...</p>
      ) : (
        <table className="table table-bordered text-center">
          <thead className="table-light">
            <tr>
              <th>Title</th>
              <th>Value</th>
              <th>Stage</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {opportunities.map(opp => (
              <tr key={opp.id}>
                <td>{opp.title}</td>
                <td>
                  {editingId === opp.id ? (
                    <input
                      type="number"
                      name="value"
                      value={form.value}
                      onChange={handleChange}
                      className="form-control form-control-sm"
                    />
                  ) : opp.value}
                </td>
                <td>
                  {editingId === opp.id ? (
                    <select
                      name="stage"
                      value={form.stage}
                      onChange={handleChange}
                      className="form-select form-select-sm"
                    >
                      {STAGES.map(stage => (
                        <option key={stage} value={stage}>{stage}</option>
                      ))}
                    </select>
                  ) : opp.stage}
                </td>
                <td>
                  {editingId === opp.id ? (
                    <>
                      <button className="btn btn-sm btn-success me-2" onClick={() => saveEdit(opp.id)}>Save</button>
                      <button className="btn btn-sm btn-danger" onClick={cancelEdit}>Cancel</button>
                    </>
                  ) : (
                    <button className="btn btn-sm btn-primary" onClick={() => startEdit(opp)}>Edit</button>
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

OpportunitiesPage.getLayout = function getLayout(page) {
  return (
    <ProtectedRoute>
      <Layout>{page}</Layout>
    </ProtectedRoute>
  );
};
