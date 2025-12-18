import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Issues & Insights Tracker
        </h1>
        <p className="text-gray-600 max-w-xl mb-8">
          Track, manage, and analyze issues in real time with role-based access
          and live updates.
        </p>

        <div className="flex gap-4">
          <Link
            to="/login"
            className="px-6 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="px-6 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
          >
            Sign up
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-semibold text-center mb-12">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-semibold mb-2">Report Issues</h3>
            <p className="text-gray-600 text-sm">
              Reporters submit issues with title and description.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-semibold mb-2">Manage & Update</h3>
            <p className="text-gray-600 text-sm">
              Managers and admins triage, update status and severity.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-semibold mb-2">Analyze Insights</h3>
            <p className="text-gray-600 text-sm">
              View real-time updates and daily aggregated analytics.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="text-2xl font-semibold text-center mb-12">
            Role-Based Access
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <RoleCard
              title="Reporter"
              points={[
                "Create issues",
                "View own issues",
                "Track status changes",
              ]}
            />
            <RoleCard
              title="Manager"
              points={[
                "View all issues",
                "Update status & severity",
                "Live updates via Socket.IO",
              ]}
            />
            <RoleCard
              title="Admin"
              points={[
                "Full system access",
                "Analytics & reports",
                "Daily aggregated stats",
              ]}
            />
          </div>
        </div>
      </section>

      <footer className="text-center py-8 text-gray-500 text-sm">
        Built as a Mini SaaS Issue Tracker · MERN Stack
      </footer>
    </div>
  );
};

const RoleCard = ({ title, points }) => (
  <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
    <h3 className="font-semibold mb-4">{title}</h3>
    <ul className="text-gray-600 text-sm space-y-2">
      {points.map((p) => (
        <li key={p}>• {p}</li>
      ))}
    </ul>
  </div>
);

export default LandingPage;
