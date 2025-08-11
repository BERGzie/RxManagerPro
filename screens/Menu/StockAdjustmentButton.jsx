import React from "react";

export default function BulkActionsPage() {
  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-[#f4f8fc] min-h-screen">
      {/* Top Buttons */}
      <div className="flex gap-4">
        <button className="flex items-center gap-2 px-4 py-2 bg-white text-blue-600 border border-blue-200 rounded-lg shadow hover:bg-blue-50">
          ✅ Mark Completed(0)
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white text-blue-600 border border-blue-200 rounded-lg shadow hover:bg-blue-50">
          📄 Export Selected(0)
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600">
          🗑 Delete Selected(0)
        </button>
      </div>

      {/* Text and View Options */}
      <div className="flex items-center gap-4">
        <p className="text-gray-700">Select rows to add bulk actions :</p>
        <button className="flex items-center gap-2 px-4 py-2 bg-white text-blue-600 border border-blue-200 rounded-lg shadow hover:bg-blue-50">
          ⚙ View Options
        </button>
      </div>

      {/* Selection Status */}
      <p className="text-gray-500 text-sm">0 of 3 row(s) selected</p>

      {/* Pagination */}
      <div className="flex gap-2">
        <button className="px-3 py-1 border rounded bg-white hover:bg-gray-50">
          Previous
        </button>
        <button className="px-3 py-1 border rounded bg-white hover:bg-gray-50">
          Next
        </button>
      </div>
    </div>
  );
}
