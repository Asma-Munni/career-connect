"use client";

import { Button, Card, CardBody, Chip, Avatar } from "@heroui/react";
import Link from "next/link";

export default function JobCard({ job }) {
  if (!job) return null;

  const location = job.isRemote
    ? "Remote"
    : `${job.city || ""}${job.city && job.country ? ", " : ""}${
        job.country || ""
      }`;

  return (
    <Card className="border border-zinc-800 bg-zinc-950/80 shadow-2xl shadow-cyan-500/10 transition hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-cyan-500/20">
      
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar
              src={job.companyLogo}
              name={job.companyName || "Company"}
              className="h-14 w-14 rounded-xl border border-zinc-700 bg-zinc-900"
            />

            <div>
              <h2 className="line-clamp-1 text-lg font-bold text-white">
                {job.title}
              </h2>

              <p className="mt-1 line-clamp-1 text-sm text-zinc-400">
                {job.companyName}
              </p>
            </div>
          </div>

          <Chip
            size="sm"
            variant="flat"
            className={
              job.status === "active"
                ? "bg-green-500/10 text-green-400"
                : "bg-red-500/10 text-red-400"
            }
          >
            {job.status || "active"}
          </Chip>
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          <Chip size="sm" variant="flat" className="bg-cyan-500/10 text-cyan-400">
            {job.category}
          </Chip>

          <Chip size="sm" variant="flat" className="bg-cyan-500/10 text-cyan-400">
            {job.type}
          </Chip>

          <Chip size="sm" variant="flat" className="bg-zinc-800 text-zinc-300">
            {location || "N/A"}
          </Chip>
        </div>

        <div className="mb-5 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Salary Range
          </p>

          <p className="mt-1 text-lg font-bold text-white">
            {job.salaryMin?.toLocaleString()} - {job.salaryMax?.toLocaleString()}{" "}
            {job.currency}
          </p>
        </div>

        <p className="mb-5 line-clamp-3 text-sm leading-6 text-zinc-400">
          {job.responsibilities || job.requirements || "No description available."}
        </p>

        <div className="flex items-center justify-between border-t border-zinc-800 pt-5">
          <p className="text-xs text-zinc-500">
            Deadline:{" "}
            <span className="text-zinc-300">
              {job.deadline || "Not specified"}
            </span>
          </p>

          <Link
          href={`/jobs/${job._id}`}
            size="sm"
            className="rounded-xl bg-cyan-500 px-5 font-semibold text-black hover:bg-cyan-400"
          >
            Apply Now
          </Link>
        </div>
     
    </Card>
  );
}