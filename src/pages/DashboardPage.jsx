import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

const stats = [
  { label: 'Total Tickets', value: 12 },
  { label: 'Open Tickets', value: 5 },
  { label: 'Resolved Tickets', value: 7 },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const session = localStorage.getItem('ticketapp_session');
    if (!session) {
      navigate('/auth/login');
    } else {
      setAuthorized(true);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('ticketapp_session');
    navigate('/auth/login');
  };

  if (!authorized) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] max-w-[1440px] mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-8 text-indigo-700">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 w-full max-w-3xl">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
            <span className="text-2xl font-bold text-indigo-600 mb-2">{stat.value}</span>
            <span className="text-gray-700">{stat.label}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-4">
        <button onClick={() => navigate('/tickets')} className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition">Manage Tickets</button>
        <button onClick={handleLogout} className="px-6 py-3 bg-white text-indigo-600 border border-indigo-600 rounded-lg shadow hover:bg-indigo-50 transition">Logout</button>
      </div>
    </div>
  );
}
