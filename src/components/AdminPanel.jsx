import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminPanel = () => {
  const [bhajans, setBhajans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
 
  useEffect(() => {
    fetchBhajans();
  }, []);

  const fetchBhajans = async () => {
    try {
      const response = await axios.get("https://api.nirmalanjali.com/api/bhajans");
      setBhajans(response.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch data. Please try again later.");
      setLoading(false);
    }
  };

  // ✅ Logout function
  const handleLogout = async () => {
    const token = sessionStorage.getItem("token"); // Retrieve token before sending request
  
    if (!token) {
      console.error("No token found, user is not logged in.");
      return;
    }
  
    try {
      await axios.post(
        "https://api.nirmalanjali.com/api/logout",
        {}, // Empty body since the API doesn't need data
        {
          headers: { Authorization: `Bearer ${token}` }, // Attach token in headers
        }
      );
  
      console.log("Logout successful!");
    } catch (err) {
      console.error("Logout failed:", err.response?.data || err.message);
    }
  
    // Clear token and session data
    localStorage.removeItem("token");
    sessionStorage.clear();
    navigate("/login"); // Redirect to login page
  };
  

  return (
    <div className="container mx-auto p-6 relative">
      {/* ✅ Logout Button - Positioned at Top-Right */}
     

      <h1 className="text-2xl font-bold mb-4 text-center mt-2">Admin Panel - Manage Bhajans</h1>

      {/* ✅ Add New Bhajan */}
      <button
        onClick={() => navigate("/add-bhajan")}
        className="bg-green-600 text-white px-4 py-2 rounded mb-4"
      >
        Add New Bhajan
      </button>
      <button
        onClick={handleLogout}
        className="absolute mr-16 right-4 bg-red-600 text-white px-4 py-2 rounded shadow-md hover:bg-red-700 "
      >
        Logout
      </button>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <div className="mx-40">
        <table className="table-auto w-full border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2"style={{ width: "60%" }}>Track Name</th>
              <th className="border px-4 py-2"style={{ width: "30%" }}>Type</th>
              <th className="border px-4 py-2"style={{ width: "10%" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bhajans.map((bhajan) => (
              <tr key={bhajan.id} className="border">
                <td className="border px-4 py-2" >{bhajan.track_name}</td>
                <td className="border px-4 py-2">{bhajan.btype}</td>
                <td className="border px-4 py-2">
                  <button
                    onClick={() => navigate(`/edit-bhajan/${bhajan.id}`)}
                    className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Edit
                  </button>
                  {/* <button
                    onClick={() => handleDelete(bhajan.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button> */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
