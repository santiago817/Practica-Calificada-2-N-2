import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import Search from "./Search";

const apiKey = import.meta.env.VITE_API_PEXELS_KEY;

export default function SearchPredetermined({ category }) {
  const navigate = useNavigate();
  const { query } = useParams();

  const [selectedCategory, setSelectedCategory] = useState(
    category || "Mountains"
  );
  const [searchQuery, setSearchQuery] = useState(query || "");
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!query) setSelectedCategory(category || "Mountains");
  }, [category, query]);

  useEffect(() => {
    if (query) {
      setSearchQuery(query);
    }
  }, [query]);

  useEffect(() => {
    const fetchPhotos = async () => {
      setLoading(true);
      const searchTerm = searchQuery.trim() || selectedCategory;

      try {
        const response = await axios.get(
          `https://api.pexels.com/v1/search?query=${encodeURIComponent(
            searchTerm
          )}&per_page=24`,
          { headers: { Authorization: apiKey } }
        );
        setPhotos(response.data.photos);
      } catch (error) {
        console.error("Error fetching photos:", error);
        setPhotos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPhotos();
  }, [selectedCategory, searchQuery]);

  const handleCategoryClick = (cat) => {
    setSearchQuery("");
    setSelectedCategory(cat);
    navigate(`/${cat}`);
  };

  const handleSearch = (term) => {
    navigate(`/search/${encodeURIComponent(term)}`);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <Search onSearch={handleSearch} />

      <div className="flex justify-center gap-4 mb-6 flex-wrap mt-6">
        {["Mountains", "Beaches", "Birds", "Food"].map((cat) => (
          <button
            key={cat}
            className={`px-6 font-semibold w-full md:w-full lg:w-30 lg:h-8 transition-all flex items-center justify-center text-center
              ${
                selectedCategory === cat && !searchQuery
                  ? "bg-[#051c33] text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            onClick={() => handleCategoryClick(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
        {searchQuery ? `"${searchQuery}"` : selectedCategory} Pictures
      </h2>

      {loading ? (
        <p className="text-center">Cargando fotos...</p>
      ) : photos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="bg-gray-100 h-48 rounded-lg shadow overflow-hidden"
            >
              <img
                src={photo.src.medium}
                alt={photo.alt || ""}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center">No se encontraron fotos.</p>
      )}
    </div>
  );
}
