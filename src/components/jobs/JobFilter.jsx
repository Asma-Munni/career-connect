"use client";

import { useEffect, useState } from "react";
import { Button, Input } from "@heroui/react";

const categories = [
  "Technology",
  "Design",
  "Marketing",
  "Finance",
  "Sales",
  "HR",
  "Operations",
];

const jobTypes = ["Full-time", "Part-time", "Remote", "Contract", "Internship"];

export default function JobFilter({ onFilter }) {
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    type: "",
  });

  useEffect(() => {
    onFilter(filters);
  }, [filters, onFilter]);

  const handleChange = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setFilters({
      search: "",
      category: "",
      type: "",
    });
  };

  return (
    <div className="mb-8 rounded-3xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-2xl shadow-cyan-500/10">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Input
          label="Search Jobs"
          placeholder="Title, company, city..."
          value={filters.search}
          onChange={(e) => handleChange("search", e.target.value)}
          className="h-14 rounded-xl border border-zinc-800 bg-zinc-900 px-4 text-white placeholder:text-zinc-500 focus:border-cyan-500"
        />

        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            Category
          </label>

          <select
            value={filters.category}
            onChange={(e) => handleChange("category", e.target.value)}
            className="h-14 w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 text-sm text-white outline-none focus:border-cyan-500"
          >
            <option value="">All Categories</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            Job Type
          </label>

          <select
            value={filters.type}
            onChange={(e) => handleChange("type", e.target.value)}
            className="h-14 w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 text-sm text-white outline-none focus:border-cyan-500"
          >
            <option value="">All Types</option>

            {jobTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end gap-3">
          <Button
            type="button"
            onPress={handleReset}
            variant="bordered"
            className="h-14 w-full rounded-xl border-zinc-700 text-zinc-300"
          >
            Reset Filter
          </Button>
        </div>
      </div>
    </div>
  );
}