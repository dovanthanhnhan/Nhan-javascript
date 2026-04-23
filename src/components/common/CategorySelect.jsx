"use client";
import { getCategories } from "@/services/categoryService";
import React, { useEffect, useState } from "react";
import Select from "@/components/common/Select";

export default function CategorySelect({ name, value, onChange }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setError] = useState(null);

  // gọi api
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getCategories({ trash: 0 });

        console.log("API response:", data);

        setCategories(
          Array.isArray(data)
            ? data
            : data?.data || []
        );

      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  console.log("CATEGORIES:", categories);

  return (
    <Select
      options={categories}
      valueKey="cat_id"   
      labelKey="cat_name" 
      value={value || ""}
      onChange={onChange} 
    />
  );
}