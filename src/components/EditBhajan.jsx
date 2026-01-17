import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EditBhajan = () => {
  const { id } = useParams(); // Get ID from URL
  const [bhajan, setBhajan] = useState({
    track_name: "",
    btype: "",
    raag_nm: "",
    taal: "",
    lyrics: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const token = sessionStorage.getItem("token");

  const bhajanTypes = [
    "Adishakti Puja Bhajan",
    "Birthday Puja Bhajan",
    "Buddha Puja Bhajan",
    "Christmas Puja Bhajan",
    "Diwali Puja Bhajan",
    "Easter Puja Bhajan",
    "Ganesh Puja Bhajan",
    "General Bhajan",
    "Guru Puja Bhajan",
    "Hanuman Puja Bhajan",
    "Holi Puja Bhajan",
    "Krushna Puja Bhajan",
    "Navaratri Puja Bhajan",
    "Patriotic",
    "Ram Puja Bhajan",
    "Sahastrar Puja Bhajan",
    "Shiv Puja Bhajan",
    "Stotra/Stuti",
    "Sankranti Puja Bhajan",
    "Qawwali",
    "Kids Songs",
  ];

  useEffect(() => {
    fetchBhajan();
  }, []);

  const fetchBhajan = async () => {
    try {
      const response = await axios.get(`https://api.nirmalanjali.com/api/bhajan/${id}`);
      setBhajan(response.data.result);

    } catch (err) {
      setError("Failed to load Bhajan details.");
    }
  };

  const handleChange = (e) => {
    setBhajan({ ...bhajan, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `https://api.nirmalanjali.com/api/edit-bhajan`,
        bhajan,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/admin"); // Redirect back to Admin Panel
    } catch (err) {
      setError("Failed to update Bhajan. Please try again.");
    }
  };

  return (
    <div className=" mx-96 mt-8 p-6">
      <h1 className="text-2xl font-bold mb-4">Edit Bhajan</h1>
      {error && <p className="text-red-500">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="track_name"
          placeholder="Track Name"
          value={bhajan.track_name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        {/* ✅ Dropdown for Bhajan Type */}
       <select
  name="btype"
  value={bhajan.btype || ""} // ✅ Ensure it uses the current type
  onChange={handleChange}
  className="w-full p-2 border rounded"
  required
>
  <option value="" disabled>Select Bhajan Type</option>  {/* ✅ Disable selection */}
  {bhajanTypes.map((type) => (
    <option key={type} value={type}>
      {type}
    </option>
  ))}
</select>


        <input
          type="text"
          name="raag_nm"
          placeholder="Raag"
          value={bhajan.raag_nm}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="taal"
          placeholder="Taal"
          value={bhajan.taal}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <textarea
          name="lyrics"
          placeholder="Lyrics"
          value={bhajan.lyrics}
          onChange={handleChange}
          className="w-full p-2 border rounded h-32"
          required
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Update Bhajan
        </button>
      </form>
    </div>
  );
};

export default EditBhajan;
