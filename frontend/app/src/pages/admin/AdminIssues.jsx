  import { useEffect, useState } from "react";
  import api from "../../utils/axios";
  import IssueTable from "../../components/issue/IssueTable";
  import socket from "../../utils/socket";

  const AdminIssues = () => {
    const [issues, setIssues] = useState([]);

    const fetchIssues = async () => {
      const res = await api.get("/issues");
      setIssues(res.data.issues);
    };

    useEffect(() => {
      fetchIssues();
    }, []);

    useEffect(() => {
      const handleIssueUpdated = () => {
        console.log("issue updated → fetching issues");
        fetchIssues();
      };

      socket.on("issue-updated", handleIssueUpdated);

      return () => {
        socket.off("issue-updated", handleIssueUpdated);
      };
    }, []);

    const updateStatus = async (id, status) => {
      try {
        const res = await api.patch(`/issue/${id}/status`, { status });

        // setIssues((prev) =>
        //   prev.map((i) => (i._id === id ? { ...i, ...res.data.issue } : i))
        // );

        alert("✅ Status updated successfully");
      } catch (err) {
        console.error("STATUS UPDATE ERROR", err.response?.data || err);
        alert("❌ Failed to update status");
      }
    };

    const updateSeverity = async (id, severity) => {
      try {
        const res = await api.patch(`/issue/${id}/severity`, { severity });

        // setIssues((prev) =>
        //   prev.map((i) => (i._id === id ? { ...i, ...res.data.issue } : i))
        // );

        alert("✅ Severity updated successfully");
      } catch (err) {
        console.error("SEVERITY UPDATE ERROR", err.response?.data || err);
        alert("❌ Failed to update severity");
      }
    };

    return (
      <div className="p-6 h-full bg-gray-100">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">All Issues</h1>

        <IssueTable
          issues={issues}
          onStatusChange={updateStatus}
          onSeverityChange={updateSeverity}
        />
      </div>
    );
  };

  export default AdminIssues;
