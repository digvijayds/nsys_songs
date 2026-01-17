import React, { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import backgroundImage from "../assets/home background.jpg";
import logo from '../assets/image.png';

const HomeMobile = ({
  filteredBhajans = [],
  loading = false,
  error = "",
  searchQuery,
  setSearchQuery,
  selectedType,
  setSelectedType,
  handleSearch,
  handleRowClick,
  currentPage = 1,
  handlePageChange,
}) => {
  const itemsPerPage = 10;

  const totalPages = Math.max(1, Math.ceil((filteredBhajans || []).length / itemsPerPage));
  const paginatedBhajans = (filteredBhajans || []).slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const isPreviousDisabled = currentPage === 1;
  const isNextDisabled = currentPage === totalPages;

  return (
    <div
      className="min-h-screen bg-cover bg-center relative flex flex-col items-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      {/* Dimmed Overlay */}
      <div className="bg-black bg-opacity-20 absolute inset-0"></div>

      {/* Note Section at the Top */}
      <div className="relative z-50 w-full flex justify-center bg-gray-800 bg-opacity-90 py-4 shadow-lg">
        <p className="text-sm text-white py-2 px-4 rounded-lg text-center">
          <strong>Note:</strong> If you find any bhajan missing from the list or any mistake in the lyrics, kindly send us details at 
          <a 
            href="mailto:studio.pratishthanpune@gmail.com" 
            className="text-purple-400 underline ml-1 hover:text-purple-300"
          >
            studio.pratishthanpune@gmail.com
          </a>.
        </p>
      </div>

      {/* Logo, Nirmalanjali Text, and Total Bhajans Count */}
      <div className="relative z-10 mt-6 w-full flex flex-col items-center gap-2">
        <img src={logo} alt="Logo" className="h-12 w-auto" />
        <h1 className="text-2xl font-bold text-white">Nirmalanjali - निर्मलांजली</h1>
        <h2 className="text-lg font-bold text-white">Total Bhajans: {(filteredBhajans || []).length}</h2>
      </div>

      {/* Search Bar */}
      <div className="relative z-10 w-11/12 mt-8">
        <div className="flex flex-col md:flex-row items-center gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Bhajans by Name, Raag, etc."
            className="flex-grow px-4 py-2 border rounded-md shadow-md text-gray-700"
          />
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 border rounded-md shadow-md text-gray-700"
          >
            {/* Keep selection options simple; Home passes types via URL handling */}
            <option>Any</option>
          </select>
          <button
            onClick={handleSearch}
            className={`px-4 py-2 bg-customGreen hover:bg-customGreen-hover text-white rounded-md flex items-center justify-center shadow-md`}
          >
            <FaSearch className="mr-2" />
            Search
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-10/12 mt-4 flex flex-col items-center">
        {loading ? (
          <p className="text-center text-lg">Loading...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : paginatedBhajans.length === 0 ? (
          <p className="text-center text-gray-500">No matching results found.</p>
        ) : (
          <div className="overflow-x-auto shadow-lg rounded-lg bg-white bg-opacity-10 p-4 mt-5 w-full">
            <table className="table-auto w-full text-center border-collapse">
              <thead>
                <tr className="bg-gray-700 bg-opacity-80 text-white">
                  <th className="px-4 py-2">Bhajan Details</th>
                </tr>
              </thead>
              <tbody>
                {paginatedBhajans.map((bhajan, index) => (
                  <React.Fragment key={index}>
                    <tr
                      className="cursor-pointer hover:bg-gray-200 bg-opacity-50"
                      onClick={() => handleRowClick(bhajan)}
                    >
                      <td className="px-4 py-2 text-white">
                        <strong>{bhajan.track_name}</strong>
                        <div className="text-sm text-gray-500">
                          Raag: {bhajan.raag_nm || "N/A"} | Taal: {bhajan.taal || "N/A"} | Type: {bhajan.btype || "N/A"}
                        </div>
                      </td>
                    </tr>
                    {index < paginatedBhajans.length - 1 && (
                      <tr>
                        <td className="border-t border-gray-500"></td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      <div className="relative z-10 flex justify-between items-center w-11/12 mt-6">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={isPreviousDisabled}
          className={`px-4 py-2 text-white rounded-md shadow-md ${
            isPreviousDisabled
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-customGreen hover:bg-customGreen-hover"
          }`}
        >
          Previous
        </button>
        <span className="text-white">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={isNextDisabled}
          className={`px-4 py-2 text-white rounded-md shadow-md ${
            isNextDisabled
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-customGreen hover:bg-customGreen-hover"
          }`}
        >
          Next
        </button>
      </div>

      {/* Floating Back Button */}
      <a
  href="https://www.nirmalanjali.com/"
 rel="noopener noreferrer"
  className="fixed bottom-10 right-0 bg-customGreen text-white p-4 rounded-full shadow-lg hover:bg-customGreen-hover transition-colors flex flex-col items-center justify-center"
  style={{
    marginRight: "4px", // Add margin to prevent overlapping
    padding: "16px 8px", // Adjust padding for better appearance
  }}
>
  {"BACK".split("").map((letter, index) => (
    <span key={index} className="block">
      {letter === " " ? "\u00A0" : letter} {/* Replace spaces with non-breaking spaces */}
    </span>
  ))}
</a>
    </div>
    
  );
};

export default HomeMobile;