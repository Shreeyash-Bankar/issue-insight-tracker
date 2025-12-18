import { useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import api from "../../utils/axios";

const ReporterDashboard = () => {
  const { user } = useAuth();
  const [userIssues, setUserIssues] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [issueCreated, setIssueCreated] = useState({});

  useEffect(() => {
    const fetchIssues = async () => {
      const getIssues = await api.get("/individualIssues");
      const issues = getIssues.data.issues;
      setUserIssues(issues);
    };

    fetchIssues();
  }, [issueCreated]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/issue", { title, description });
      const issue = response.data.issue;
      console.log(response);
      console.log(issue);
      setIssueCreated(issue);
      setTitle("");
      setDescription("");
    } catch (error) {
      console.error(error.response?.data);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* 2-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* LEFT: Create Issue */}
          <div className="bg-white shadow-md rounded-lg p-6">
            <h1 className="text-2xl font-semibold mb-4">Raise an Issue</h1>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Issue Title
                </label>
                <input
                  type="text"
                  placeholder="Enter issue title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  placeholder="Describe your problem"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                onClick={handleSubmit}
                className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition w-full"
              >
                Create Issue
              </button>
            </div>
          </div>

          {/* RIGHT: Issue List */}
          <div className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Your Issues</h2>

            {userIssues.length === 0 && (
              <p className="text-gray-500">No issues created yet.</p>
            )}

            <div className="space-y-4 max-h-[500px] overflow-y-auto">
              {userIssues.map((issue) => (
                <div
                  key={issue._id}
                  className="border border-gray-200 rounded-md p-4 hover:shadow-sm transition"
                >
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold">{issue.title}</h3>
                    <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-700">
                      {issue.status}
                    </span>
                  </div>

                  <p className="text-gray-700 text-sm">{issue.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReporterDashboard;
