import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddBhajan = () => {
  const [bhajan, setBhajan] = useState({
    track_name: "",
    btype: "",
    raag_nm: "",
    taal: "",
    lyrics: "",
  });

  const token = sessionStorage.getItem("token");
  const [error, setError] = useState("");
  const navigate = useNavigate();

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

  const handleChange = (e) => {
    setBhajan({ ...bhajan, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://api.nirmalanjali.com/api/add-bhajan", bhajan, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      navigate("/admin"); // Redirect back to Admin Panel
    } catch (err) {
      setError("Failed to add Bhajan. Please try again.");
    }
  };

  return (
    <div className=" mx-96  mt-8 p-6">
      <h1 className="text-2xl font-bold mb-4">Add New Bhajan</h1>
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
          value={bhajan.btype}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        >
          <option value="" disabled>
            Select Bhajan Type
          </option>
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

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Add Bhajan
        </button>
      </form>
    </div>
  );
};

export default AddBhajan;
