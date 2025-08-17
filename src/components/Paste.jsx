import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState('');
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
    toast.success('Paste deleted successfully');
  }

  return (
    <div className="max-w-5xl mx-auto p-6 bg-gray-50 min-h-screen">
      {/* Page Header */}
      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-8 text-center">
        My Saved Pastes
      </h1>

      {/* Search Bar */}
      <div className="mb-8">
        <input
          className="w-full p-4 rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:outline-none text-lg shadow-sm"
          type="search"
          placeholder="🔍 Search paste here"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Paste Cards */}
      <div className="space-y-6">
        {filteredData.length > 0 ? (
          filteredData.map((paste) => (
            <div
              className="bg-white rounded-xl border border-gray-200 shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6"
              key={paste?._id}
            >
              {/* Title */}
            <div className="mb-4 flex justify-center">
                <h2 className="text-2xl font-bold text-blue-600 mb-2 flex items-center gap-2">
                📝 {paste.title}
              </h2>
            </div>


              {/* Content */}
              <div className="mb-6">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-md p-4 shadow-inner max-h-40 overflow-auto">
                  <p className="text-gray-800 text-sm leading-relaxed">
                    {paste.content}
                  </p>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-3 mb-4">
                {/* Edit Button */}
                <a
              href={`/?pasteId=${paste?._id}`}
              className="bg-blue-200 hover:bg-blue-300 text-white px-4 py-2 rounded-md transition-all duration-200 flex items-center gap-2 no-underline"
            >
              Edit
            </a>


                {/* View Button */}
                <a href={`/pastes/${paste._id}`}>
                  <button className="bg-green-500 hover:bg-green-600 transform hover:scale-105 text-white px-4 py-2 rounded-md transition-all duration-200 flex items-center gap-2">
                    View
                  </button>
                </a>

                {/* Copy Button */}
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(paste?.content);
                    toast.success('Copied to clipboard');
                  }}
                  className="bg-purple-500 hover:bg-purple-600 transform hover:scale-105 text-white px-4 py-2 rounded-md transition-all duration-200 flex items-center gap-2"
                >
                  Copy
                </button>

                {/* Delete Button */}
                <button
                  onClick={() => handleDelete(paste?._id)}
                  className="bg-red-500 hover:bg-red-600 transform hover:scale-105 text-white px-4 py-2 rounded-md transition-all duration-200 flex items-center gap-2"
                >
                  Delete
                </button>

                {/* Share Button */}
                <button
                  onClick={() => {
                    const url = `${window.location.origin}/?pasteId=${paste._id}`;
                    if (navigator.share) {
                      navigator
                        .share({
                          title: paste.title,
                          text: 'Check out this paste!',
                          url: url,
                        })
                        .catch((err) => {
                          console.error('Sharing failed:', err);
                          navigator.clipboard.writeText(url);
                          toast.success('Link copied to clipboard!');
                        });
                    } else {
                      navigator.clipboard.writeText(url);
                      toast.success('Link copied to clipboard!');
                    }
                  }}
                  className="bg-gray-500 hover:bg-gray-600 transform hover:scale-105 text-white px-4 py-2 rounded-md transition-all duration-200 flex items-center gap-2"
                >
                  Share
                </button>
              </div>

              {/* Date */}
              <div className="text-sm text-gray-500 border-t border-gray-100 pt-3">
                Created: {new Date(paste.createdAt).toLocaleDateString()}
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">No pastes found.</p>
        )}
      </div>
    </div>
  );
};

export default Paste;
