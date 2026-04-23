import { useState } from "react";

export default function Search({ setParams }) {
  const [searchKey, setsearchKey] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setParams((prev) => ({
      ...prev,
      name: searchKey,
    }));
  };

  return (
    <form
      className="flex items-center gap-2"
      onSubmit={handleSubmit}
    >
      <input
        type="search"
        name="keyword"
        value={searchKey}
        placeholder="Tìm sản phẩm..."
        className="border px-3 py-2 rounded-lg w-full"
        onChange={(e) => setsearchKey(e.target.value)}
      />

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
      >
        Tìm
      </button>
    </form>
  );
}