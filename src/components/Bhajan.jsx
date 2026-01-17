import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom"; // Import useLocation
import backgroundImage from "../assets/home background.jpg";

const BhajanComponent = () => {
  const { id } = useParams(); // Extract the 'id' from URL
  const [bhajanData, setBhajanData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate(); // Initialize navigate function
  const location = useLocation(); // Initialize location function

  // Extract searchQuery and currentPage from URL
  const queryParams = new URLSearchParams(location.search);
  const searchQuery = queryParams.get("search") || "";
  const currentPage = queryParams.get("page") || 1;
  const selectedType = queryParams.get("type") || "Any";
  console.log(searchQuery, currentPage);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://api.nirmalanjali.com/api/bhajan/${id}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch bhajan data");
        }
        const data = await response.json();
        setBhajanData(data.result); 
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // Handle Back Navigation
  const handleBack = () => {
    navigate(`/?page=${currentPage}&search=${searchQuery}&type=${selectedType}`);
  };

  return (
    <div
      className="bg-cover bg-center min-h-screen flex flex-col justify-between p-6"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      {/* Content */}
      <div className="bg-white bg-opacity-80 rounded-lg p-8 shadow-lg max-w-3xl w-full mx-auto">
        {loading ? (
          <p className="text-center text-gray-600">Loading...</p>
        ) : error ? (
          <p className="text-center text-red-600">{error}</p>
        ) : (
          bhajanData && (
            <>
              <h3 className="text-xl font-semibold text-center mb-4">
                {bhajanData.track_name}
              </h3>

              <div className="flex justify-center">
                <div className="min-w-[200px] max-w-[300px] border border-gray-300 bg-white bg-opacity-0 p-4 rounded-lg shadow-md flex flex-col justify-between text-left">
                  {/* Raag, Taal, and Type in the same line */}
                  <div className="flex flex-wrap justify-center gap-2">
                    {bhajanData.raag_nm && (
                      <p className="text-sm text-gray-700 whitespace-nowrap">
                        <strong>Raag:</strong> {bhajanData.raag_nm}
                      </p>
                    )}
                    {bhajanData.taal && (
                      <p className="text-sm text-gray-700 whitespace-nowrap">
                        <strong>Taal:</strong> {bhajanData.taal}
                      </p>
                    )}
                    {bhajanData.btype && (
                      <p className="text-sm text-gray-700 whitespace-nowrap">
                        <strong>Type:</strong> {bhajanData.btype}
                      </p>
                    )}
                  </div>

                  {/* Styled Audio Player at Bottom */}
                  <div className="bg-gray-200 p-2 rounded-lg shadow-inner mt-4">
                    <p className="text-sm text-gray-700 text-center">
                      <strong>Audio</strong>
                    </p>
                    <audio controls className="w-full rounded">
                      <source src="/path-to-your-audio-file.mp3" type="audio/mpeg" />
                      Your browser does not support the audio element.
                    </audio>
                  </div>
                </div>
              </div>

              <div className="max-h-fit mt-8">
                <p className="text-lg leading-relaxed text-gray-800 whitespace-pre-wrap">
                  {bhajanData.lyrics}
                </p>
              </div>
            </>
          )
        )}
        <div className="mt-6 text-center">
          <button
            onClick={handleBack} // Use handleBack for navigation
            className="px-6 py-2 bg-customGreen text-white rounded-lg shadow-md hover:bg-customGreen-hover transition duration-200"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default BhajanComponent;