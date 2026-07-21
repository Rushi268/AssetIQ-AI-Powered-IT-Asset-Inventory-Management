// pages/AdminDashboard.jsx
// The admin's landing page: summary metrics, charts, and an AI-generated
// system report built from the same data.

import { useState, useEffect } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts';
import {
  Boxes, CheckCircle2, UserCheck, Wrench, Clock, AlertTriangle,
  Sparkles, PieChart as PieChartIcon, Building2, ShieldAlert,
} from 'lucide-react';
import { getSummary } from '../services/analyticsService';
import { generateAIReport } from '../services/aiService';
import { useAuth } from '../context/AuthContext';
import SummaryCard from '../components/SummaryCard';
import Button from '../components/Button';
import Loader from '../components/Loader';

const CATEGORY_COLORS = ['#2563eb', '#16a34a', '#eab308', '#dc2626', '#9333ea', '#0891b2', '#64748b'];

function AdminDashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  const [report, setReport] = useState('');
  const [reportError, setReportError] = useState('');
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const data = await getSummary();
        setSummary(data);
      } catch (err) {
        console.error('Failed to load dashboard data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  const handleGenerateReport = async () => {
    setGenerating(true);
    setReportError('');
    setReport('');
    try {
      const data = await generateAIReport();
      setReport(data.report);
    } catch (err) {
      setReportError(err.response?.data?.message || 'Failed to generate report. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  if (loading) return <Loader label="Loading dashboard..." />;
  if (!summary) return <p className="text-red-600 text-sm">Failed to load dashboard data.</p>;

  const categoryData = summary.assetsByCategory.map((c) => ({ name: c.category, value: c.count }));
  const departmentData = summary.departmentAllocation.map((d) => ({ name: d.department, count: d.count }));

  return (
    <div>
      {/* Greeting header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-sm shadow-blue-600/30">
          <Boxes className="w-6 h-6 text-white" strokeWidth={1.8} />
        </div>
        <div>
          <h1 className="text-xl font-semibold text-gray-800">Welcome back, {user?.name?.split(' ')[0]}</h1>
          <p className="text-sm text-gray-500">Here's what's happening across your IT assets today.</p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        <SummaryCard label="Total Assets" value={summary.totalAssets} icon={Boxes} tone="blue" />
        <SummaryCard label="Available" value={summary.assetsByStatus.Available} icon={CheckCircle2} tone="green" />
        <SummaryCard label="Assigned" value={summary.assetsByStatus.Assigned} icon={UserCheck} tone="blue" />
        <SummaryCard label="Under Maintenance" value={summary.assetsByStatus['Under Maintenance']} icon={Wrench} tone="amber" />
        <SummaryCard label="Pending Requests" value={summary.pendingRequests} icon={Clock} tone="amber" />
        <SummaryCard label="Open Tickets" value={summary.ticketsByStatus.Open} icon={AlertTriangle} tone="red" />
      </div>

      {/* Warranty risk callout */}
      {(summary.expiredWarrantyCount > 0 || summary.expiringSoonCount > 0) && (
        <div className="mb-8 flex items-start gap-3 text-sm text-amber-800 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3">
          <ShieldAlert className="w-5 h-5 shrink-0 text-amber-500 mt-0.5" strokeWidth={1.8} />
          <div>
            {summary.expiredWarrantyCount > 0 && (
              <span>{summary.expiredWarrantyCount} asset(s) have expired warranties. </span>
            )}
            {summary.expiringSoonCount > 0 && (
              <span>{summary.expiringSoonCount} asset(s) have warranties expiring within 30 days.</span>
            )}
          </div>
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <div className="flex items-center gap-2 mb-3">
            <PieChartIcon className="w-4 h-4 text-gray-400" strokeWidth={1.8} />
            <h2 className="text-sm font-medium text-gray-700">Assets by Category</h2>
          </div>
          {categoryData.length === 0 ? (
            <p className="text-sm text-gray-400 py-8 text-center">No asset data yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <div className="flex items-center gap-2 mb-3">
            <Building2 className="w-4 h-4 text-gray-400" strokeWidth={1.8} />
            <h2 className="text-sm font-medium text-gray-700">Department-wise Allocation</h2>
          </div>
          {departmentData.length === 0 ? (
            <p className="text-sm text-gray-400 py-8 text-center">No assets assigned yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* AI report */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4 gap-4 flex-wrap">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shrink-0">
              <Sparkles className="w-4.5 h-4.5 text-white" strokeWidth={1.8} />
            </div>
            <div>
              <h2 className="text-sm font-medium text-gray-700">AI System Report</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                A written summary of asset health, allocation, and maintenance - generated from the data above.
              </p>
            </div>
          </div>
          <Button onClick={handleGenerateReport} loading={generating} fullWidth={false} icon={Sparkles}>
            Generate Report
          </Button>
        </div>

        {reportError && (
          <div className="text-sm text-amber-700 bg-amber-50 border border-amber-100 rounded-xl px-3 py-2">
            {reportError}
          </div>
        )}

        {report && (
          <div className="text-sm text-gray-700 whitespace-pre-wrap bg-gray-50 border border-gray-100 rounded-xl p-4 mt-2">
            {report}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
