import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { FaSearch } from "react-icons/fa";
import backgroundImage from "../assets/home bg.jpg";
import HomeMobile from "../components/Homemobile";
import logo from "../assets/image.png";

const Home = () => {
  const [bhajans, setBhajans] = useState([]);
  const location = useLocation();
  const [filteredBhajans, setFilteredBhajans] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("Any");
  const [isSearched, setIsSearched] = useState(false);
  const itemsPerPage = 10;
  const navigate = useNavigate();

  const bhajanTypes = [
    "Any",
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
    "Aarti",
    "108 Names",
  ];

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const page = queryParams.get("page");
    const search = queryParams.get("search");
    const type = queryParams.get("type");

    // Update current page from URL
    if (page) {
      setCurrentPage(Number(page));
    }

    // Update search query and selected type from URL
    if (search) {
      setSearchQuery(search);
    }
    if (type) {
      setSelectedType(type);
    }

    // Set isSearched based on whether there is a search query or selected type
    setIsSearched(!!search || (!!type && type !== "Any"));

    // Filter bhajans based on search and type
    const filtered = bhajans.filter((bhajan) => {
      const matchesType = !type || type === "Any" || bhajan.btype === type;
      const matchesSearch =
        !search ||
        bhajan.track_name?.toLowerCase().includes(search.toLowerCase());
      return matchesType && matchesSearch;
    });

    setFilteredBhajans(filtered); // Update filteredBhajans
  }, [location.search, bhajans]);

  // ✅ Fetch Bhajans from API
  useEffect(() => {
    const fetchBhajans = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          "https://api.nirmalanjali.com/api/bhajans"
        );
        setBhajans(response.data);
        setFilteredBhajans(response.data);
        setLoading(false);
        console.log(response)
      } catch (err) {
        setError("Failed to fetch data. Please try again later.");
        setLoading(false);
        console.log(err)
      }
    };
    fetchBhajans();
  }, []);

  const handleSearch = () => {
    if (isSearched) {
      // Clear search
      setSearchQuery("");
      setSelectedType("Any");
      setFilteredBhajans(bhajans); // Reset to all bhajans
      setIsSearched(false);
      navigate("/"); // Reset URL
    } else {
      // Perform search
      const query = searchQuery.toLowerCase();
      const type = selectedType;
      const filtered = bhajans.filter((bhajan) => {
        const matchesType = type === "Any" || bhajan.btype === type;
        const matchesSearch = query
          ? bhajan.track_name?.toLowerCase().includes(query)
          : true;
        return matchesType && matchesSearch;
      });

      setFilteredBhajans(filtered); 
      setCurrentPage(1);
      setIsSearched(true);
      navigate(`/?search=${query}&type=${type}&page=1`); // Update URL
    }
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      navigate(`/?search=${searchQuery}&type=${selectedType}&page=${page}`);
    }
  };

  const handleRowClick = (bhajan) => {
    navigate(
      `/bhajan/${bhajan.id}?page=${currentPage}&search=${searchQuery}&type=${selectedType}`
    );
  };

  const handleFilterData = (filteredData) => {
    if (Array.isArray(filteredData)) {
      setFilteredBhajans(filteredData);
    } else {
      setFilteredBhajans(bhajans); 
    }
  };

  const totalPages = Math.ceil(filteredBhajans.length / itemsPerPage);
  const paginatedBhajans = filteredBhajans.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 868 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 868);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isMobile ? (
    <HomeMobile
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      filteredBhajans={filteredBhajans}
      loading={loading}
      error={error}
      handleRowClick={handleRowClick}
      selectedType={selectedType}
      setSelectedType={setSelectedType}
      handleSearch={handleSearch}
      currentPage={currentPage}
      handlePageChange={handlePageChange}
    />
  ) : (
    <div
      className="min-h-screen bg-cover bg-center relative flex flex-col items-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="fixed top-0 w-full flex justify-center z-50 bg-gray-800 bg-opacity-90 text-white text-center py-4 px-6 shadow-lg">
        <div className="max-w-3xlxl">
          <p className="text-sm leading-relaxed">
            <strong>Note:</strong> If you find any bhajan missing from the list
            or any mistake in the lyrics, kindly send us details at
            <a
              href="mailto:studio.pratishthanpune@gmail.com"
              className="text-purple-400 underline hover:text-purple-300 ml-1"
            >
              studio.pratishthanpune@gmail.com
            </a>{" "}
            .
          </p>
        </div>
      </div>

      <div className="bg-black bg-opacity-20 absolute inset-0"></div>

      <div className="absolute top-16 left-10 flex items-center px-8 w-[90%]">
        <img src={logo} alt="Logo" className="h-14 w-auto ml-4" />
        <div className="flex-1 text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Nirmalanjali - निर्मलांजली
          </h1>
        </div>
        <h2 className="text-xl font-bold text-gray-800">
          Total Bhajans: {filteredBhajans.length}
        </h2>
      </div>

      <div className="relative z-10 w-4/5 flex flex-col items-center mt-32">
        <div className="w-full flex items-center">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Bhajans by Name"
            className="flex-grow px-4 py-2 border rounded-l-md shadow-md text-gray-700"
          />
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md shadow-md text-gray-700 mx-2"
          >
            {bhajanTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <button
            onClick={handleSearch}
            className={`px-4 py-2 ${
              isSearched
                ? "bg-red-500 hover:bg-red-600"
                : "bg-customGreen hover:bg-customGreen-hover"
            } text-white rounded-r-md flex items-center justify-center shadow-md`}
          >
            <FaSearch className="mr-2" />
            {isSearched ? "Clear" : "Search"}
          </button>
        </div>
      </div>

      <div className="relative z-10 w-4/5 mt-6">
        {loading ? (
          <p className="text-center text-lg">Loading...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : filteredBhajans.length === 0 ? (
          <p className="text-center text-gray-500">
            No matching results found.
          </p>
        ) : (
          <div className="overflow-x-auto shadow-lg rounded-lg bg-opacity-10 p-4">
            <table className="table-auto w-full text-left border-collapse bg-opacity-5">
              <thead className="bg-gray-800 bg-opacity-80 text-white">
                <tr className="justify-self-center">
                  <th className="px-4 py-2" style={{ width: "50%" }}>
                    Bhajans
                  </th>
                  <th className="px-4 py-2" style={{ width: "20%" }}>
                    Type
                  </th>
                  <th className="px-4 py-2" style={{ width: "15%" }}>
                    Raag
                  </th>
                  <th className="px-4 py-2" style={{ width: "15%" }}>
                    Taal
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedBhajans.map((bhajan) => (
                  <tr
                    key={bhajan.id}
                    className="cursor-pointer bg-white bg-opacity-10 hover:bg-gray-200 border-b border-gray-300"
                    onClick={() => handleRowClick(bhajan)}
                  >
                    <td
                      className="px-4 py-2"
                      style={{
                        width: "50%",
                        overflow: "hidden",
                        whiteSpace: "nowrap",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {bhajan.track_name}
                    </td>
                    <td
                      className="px-4 py-2"
                      style={{
                        width: "20%",
                        whiteSpace: "normal", // Allow text to wrap
                      }}
                    >
                      {bhajan.btype}
                    </td>
                    <td
                      className="px-4 py-2"
                      style={{
                        width: "15%",
                        whiteSpace: "normal", // Allow text to wrap
                      }}
                    >
                      {bhajan.raag_nm || "N/A"}
                    </td>
                    <td
                      className="px-4 py-2"
                      style={{
                        width: "15%",
                        whiteSpace: "normal", // Allow text to wrap
                      }}
                    >
                      {bhajan.taal || "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex justify-between items-center mt-4">
          <button
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-md ${
              currentPage === 1 ? "bg-gray-400" : "bg-customGreen text-white"
            }`}
            onClick={() => handlePageChange(currentPage - 1)}
          >
            Previous
          </button>
          <span className="text-lg">
            Page {currentPage} of {totalPages}
          </span>
          <button
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-md ${
              currentPage === totalPages
                ? "bg-gray-400"
                : "bg-customGreen text-white"
            }`}
            onClick={() => handlePageChange(currentPage + 1)}
          >
            Next
          </button>
        </div>
      </div>
      {/* Floating Back Button */}
      <a
        href="https://www.nirmalanjali.com/"
       
        className="fixed bottom-10 right-0 bg-customGreen text-white p-10 rounded-full shadow-lg hover:bg-customGreen-hover transition-colors flex flex-col items-center justify-center"
        style={{
          marginRight: "20px", // Add margin to prevent overlapping
          padding: "16px 8px", // Adjust padding for better appearance
        }}
      >
        {"BACK".split("").map((letter, index) => (
          <span key={index} className="block">
            {letter === " " ? "\u00A0" : letter}{" "}
            {/* Replace spaces with non-breaking spaces */}
          </span>
        ))}
      </a>
    </div>
  );
};

export default Home;
