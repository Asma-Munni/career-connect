"use client";

import React, { useCallback, useEffect, useState } from "react";
import JobCard from "@/components/jobs/JobCard";
import JobFilter from "@/components/jobs/JobFilter";
import { getJobs } from "@/lib/api/jobs";

export default function JobsPage() {
  const [allJobs, setAllJobs] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const applyFilters = useCallback(
    ({ search = "", category = "", type = "" }) => {
      const searchText = search.trim().toLowerCase();
      const selectedCategory = category.trim().toLowerCase();
      const selectedType = type.trim().toLowerCase();

      const filteredJobs = allJobs.filter((job) => {
        const title = job.title?.toLowerCase() || "";
        const companyName = job.companyName?.toLowerCase() || "";
        const city = job.city?.toLowerCase() || "";
        const country = job.country?.toLowerCase() || "";
        const jobCategory = job.category?.toLowerCase() || "";
        const jobType = job.type?.toLowerCase() || "";

        const matchesSearch =
          !searchText ||
          title.includes(searchText) ||
          companyName.includes(searchText) ||
          city.includes(searchText) ||
          country.includes(searchText);

        const matchesCategory =
          !selectedCategory || jobCategory === selectedCategory;

        const matchesType = !selectedType || jobType === selectedType;

        return matchesSearch && matchesCategory && matchesType;
      });

      setJobs(filteredJobs);
    },
    [allJobs]
  );

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const data = await getJobs();
        console.log("Fetched jobs:", data);

        const jobArray = Array.isArray(data)
          ? data
          : data?.data || data?.jobs || [];

        setAllJobs(jobArray);
        setJobs(jobArray);
      } catch (error) {
        console.error("Failed to fetch jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/80 px-10 py-8 shadow-2xl shadow-cyan-500/20">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-zinc-700 border-t-cyan-400" />
          <p className="text-sm font-medium text-zinc-300">Loading jobs...</p>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-black px-6 py-10 text-white">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
          Browse Jobs
        </p>

        <h1 className="mt-2 text-3xl font-bold">Job Listings</h1>

        <p className="mt-3 text-zinc-400">
          Showing {jobs.length} of {allJobs.length} jobs
        </p>
      </div>

      <JobFilter onFilter={applyFilters} />

      {jobs.length === 0 ? (
        <div className="rounded-3xl border border-zinc-800 bg-zinc-950/80 p-10 text-center text-zinc-400">
          No jobs matched your filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      )}
    </section>
  );
}