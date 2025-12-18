const IssueTable = ({ issues, onStatusChange, onSeverityChange }) => {
  console.log("IssueTable props", {
    onStatusChange,
    onSeverityChange,
  });

  return (
    <div className="h-full w-full p-6 flex flex-col bg-gray-50">
      <div className="flex-1 overflow-auto shadow-xl rounded-xl border border-gray-200 bg-white mb-6">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gradient-to-r from-gray-800 to-gray-700 text-white sticky top-0 z-10">
            <tr>
              <th className="p-5 border-b border-gray-600 font-semibold text-sm uppercase tracking-wider">
                Title
              </th>
              <th className="p-5 border-b border-gray-600 font-semibold text-sm uppercase tracking-wider">
                Description
              </th>
              <th className="p-5 border-b border-gray-600 font-semibold text-sm uppercase tracking-wider">
                Created By
              </th>
              <th className="p-5 border-b border-gray-600 font-semibold text-sm uppercase tracking-wider">
                Status
              </th>
              <th className="p-5 border-b border-gray-600 font-semibold text-sm uppercase tracking-wider">
                Severity
              </th>
            </tr>
          </thead>

          <tbody>
            {issues.map((issue) => (
              <tr
                key={issue._id}
                className="hover:bg-blue-50 transition-colors duration-150 border-b border-gray-100 last:border-b-0"
              >
                <td className="p-5 font-semibold text-gray-900">
                  {issue.title}
                </td>

                <td className="p-5 text-gray-600 max-w-md">
                  {issue.description}
                </td>

                <td className="p-5">
                  <p className="font-semibold text-gray-900">
                    {issue?.createdBy?.name || "Unknown User"}
                  </p>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {issue?.createdBy?.email}
                  </p>
                </td>

                <td className="p-5">
                  <select
                    value={issue.status}
                    onChange={(e) => onStatusChange(issue._id, e.target.value)}
                    className="border border-gray-300 px-3 py-2 rounded-lg bg-white text-gray-800 font-medium hover:border-blue-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer shadow-sm"
                  >
                    <option value="open">🔴 Open</option>
                    <option value="triaged">🟡 Triaged</option>
                    <option value="inProcess">🔵 In Process</option>
                    <option value="done">🟢 Done</option>
                  </select>
                </td>

                <td className="p-5">
                  <select
                    value={issue.severity}
                    onChange={(e) =>
                      onSeverityChange(issue._id, e.target.value)
                    }
                    className="border border-gray-300 px-3 py-2 rounded-lg bg-white text-gray-800 font-medium hover:border-red-400 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all cursor-pointer shadow-sm"
                  >
                    <option value="low">🟢 Low</option>
                    <option value="medium">🟡 Medium</option>
                    <option value="high">🟠 High</option>
                    <option value="critical">🔴 Critical</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IssueTable;
