import { useState } from "react";
import api from "../../utils/axios";
import AdminNavbar from "./AdminNavbar";

const AdminCreateIssue = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/issue", { title, description });
      setTitle("");
      setDescription("");
      alert("Issue created successfully");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className=" p-6  flex justify-center">
        <form
          onSubmit={handleSubmit}
          className="bg-white w-full max-w-xl rounded-xl shadow-md p-6"
        >
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Create Issue
          </h2>

          <input
            type="text"
            placeholder="Issue title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded-md px-3 py-2 mb-4"
            required
          />

          <textarea
            placeholder="Issue description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border rounded-md px-3 py-2 mb-4 h-32"
            required
          />

          <button
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            {loading ? "Creating..." : "Create Issue"}
          </button>
        </form>
      </div>
    </>
  );
};

export default AdminCreateIssue;
