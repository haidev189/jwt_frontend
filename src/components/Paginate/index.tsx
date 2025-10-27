"use client";
import React from "react";

interface PaginateProps {
  totalPages: number;
  currentPage: number;
}

const Paginate: React.FC<PaginateProps> = ({ totalPages, currentPage }) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const onPageChange = (page: number) => {
    console.log("Page changed to:", page);
  };
  return (
    <div className="flex items-center justify-center mt-4 space-x-1">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-3 py-1 border rounded-md text-sm ${
          currentPage === 1
            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
            : "bg-white hover:bg-pink-100 text-pink-600 border-pink-300"
        }`}
      >
        Prev
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-3 py-1 border rounded-md text-sm ${
            page === currentPage
              ? "bg-pink-500 text-white border-pink-500"
              : "bg-white hover:bg-pink-100 text-pink-600 border-pink-300"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`px-3 py-1 border rounded-md text-sm ${
          currentPage === totalPages
            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
            : "bg-white hover:bg-pink-100 text-pink-600 border-pink-300"
        }`}
      >
        Next
      </button>
    </div>
  );
};

export default Paginate;
