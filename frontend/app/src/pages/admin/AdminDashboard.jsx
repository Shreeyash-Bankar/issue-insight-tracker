import { useEffect, useState } from "react";
import api from "../../utils/axios";
import AdminNavbar from "./AdminNavbar";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const AdminDashboard = () => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("/stats");
        setStats(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchStats();
  }, []);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border-2 border-gray-200 rounded-lg shadow-xl p-4">
          <p className="font-bold text-gray-800 mb-2 text-sm">
            {payload[0].payload.date}
          </p>
          {payload.map((entry, index) => (
            <p key={index} className="text-xs flex items-center gap-2 py-0.5">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-gray-600 font-medium">{entry.name}:</span>
              <span className="font-bold text-gray-900 ml-auto">
                {entry.value}
              </span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
              Admin Dashboard
            </h1>
            <p className="text-gray-600">Monitor daily issue status trends</p>
          </div>

          {/* Stats Chart Card */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-1">
                Issue Status Trend
              </h2>
              <p className="text-sm text-gray-500">Daily performance metrics</p>
            </div>

            {stats.length > 0 ? (
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={stats} barCategoryGap="18%">
                  <defs>
                    <linearGradient
                      id="openGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#ef4444" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#dc2626" stopOpacity={1} />
                    </linearGradient>
                    <linearGradient
                      id="triagedGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#d97706" stopOpacity={1} />
                    </linearGradient>
                    <linearGradient
                      id="processGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#2563eb" stopOpacity={1} />
                    </linearGradient>
                    <linearGradient
                      id="doneGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#22c55e" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#16a34a" stopOpacity={1} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e5e7eb"
                    strokeOpacity={0.6}
                  />

                  <XAxis
                    dataKey="date"
                    stroke="#6b7280"
                    style={{ fontSize: "13px", fontWeight: 600 }}
                    tick={{ fill: "#4b5563" }}
                  />

                  <YAxis
                    stroke="#6b7280"
                    style={{ fontSize: "13px", fontWeight: 600 }}
                    tick={{ fill: "#4b5563" }}
                  />

                  <Tooltip
                    content={<CustomTooltip />}
                    cursor={{ fill: "rgba(59, 130, 246, 0.08)", radius: 8 }}
                  />

                  <Legend
                    wrapperStyle={{
                      fontSize: "14px",
                      fontWeight: 600,
                      paddingTop: "20px",
                    }}
                    iconType="circle"
                  />

                  <Bar
                    dataKey="open"
                    fill="url(#openGradient)"
                    radius={[8, 8, 0, 0]}
                    name="Open"
                  />
                  <Bar
                    dataKey="triaged"
                    fill="url(#triagedGradient)"
                    radius={[8, 8, 0, 0]}
                    name="Triaged"
                  />
                  <Bar
                    dataKey="inProcess"
                    fill="url(#processGradient)"
                    radius={[8, 8, 0, 0]}
                    name="In Process"
                  />
                  <Bar
                    dataKey="done"
                    fill="url(#doneGradient)"
                    radius={[8, 8, 0, 0]}
                    name="Done"
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-96">
                <div className="text-center">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mb-4"></div>
                  <p className="text-gray-600 font-medium">Loading stats...</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
