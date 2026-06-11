import { getJobById } from "@/lib/api/jobs";
import Link from "next/link";
import React from "react";

const JobDetailPage = async ({ params }) => {
  const { id } =await params;

  const job = await getJobById(id);
  console.log(job, " job:");

  if (!job) {
    return (
      <section className="min-h-screen bg-black px-6 py-10 text-white">
        <div className="mx-auto max-w-4xl rounded-3xl border border-zinc-800 bg-zinc-950/80 p-10 text-center shadow-2xl shadow-cyan-500/10">
          <h1 className="text-3xl font-bold">Job Not Found</h1>
          <p className="mt-3 text-zinc-400">
            This job may have been removed or the link is invalid.
          </p>

          <Link
            href="/jobs"
            className="mt-6 inline-block rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-black hover:bg-cyan-400"
          >
            Back to Jobs
          </Link>
        </div>
      </section>
    );
  }

  const location = job.isRemote
    ? "Remote"
    : `${job.city || ""}${job.city && job.country ? ", " : ""}${
        job.country || ""
      }`;

  return (
    <section className="min-h-screen bg-black px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/jobs"
          className="mb-6 inline-block text-sm font-semibold text-cyan-400 hover:text-cyan-300"
        >
          ← Back to Jobs
        </Link>

        <div className="rounded-3xl border border-zinc-800 bg-zinc-950/80 p-8 shadow-2xl shadow-cyan-500/10">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-5">
              {job.companyLogo ? (
                <img
                  src={job.companyLogo}
                  alt={job.companyName || "Company Logo"}
                  className="h-20 w-20 rounded-2xl border border-zinc-700 bg-zinc-900 object-cover"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-zinc-700 bg-zinc-900 text-3xl">
                  🏢
                </div>
              )}

              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
                  {job.category}
                </p>

                <h1 className="mt-2 text-3xl font-bold md:text-4xl">
                  {job.title}
                </h1>

                <p className="mt-2 text-zinc-400">
                  {job.companyName || "Unknown Company"} • {location || "N/A"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-400">
                {job.type}
              </span>

              <span
                className={`rounded-full px-4 py-2 text-sm font-medium ${
                  job.status === "active"
                    ? "bg-green-500/10 text-green-400"
                    : "bg-red-500/10 text-red-400"
                }`}
              >
                {job.status || "active"}
              </span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-4">
            <InfoCard title="Salary" value={`${job.salaryMin} - ${job.salaryMax} ${job.currency}`} />
            <InfoCard title="Job Type" value={job.type} />
            <InfoCard title="Location" value={location || "N/A"} />
            <InfoCard title="Deadline" value={job.deadline || "Not specified"} />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <DetailSection
              title="Responsibilities"
              value={job.responsibilities}
            />

            <DetailSection title="Requirements" value={job.requirements} />

            <DetailSection title="Benefits" value={job.benefits} />
          </div>

          <aside className="rounded-3xl border border-zinc-800 bg-zinc-950/80 p-6 shadow-xl shadow-cyan-500/10">
            <h2 className="text-xl font-bold">Job Summary</h2>

            <div className="mt-5 space-y-4">
              <SummaryItem label="Company" value={job.companyName} />
              <SummaryItem label="Category" value={job.category} />
              <SummaryItem label="Currency" value={job.currency} />
              <SummaryItem label="Visibility" value={job.visibility} />
              <SummaryItem
                label="Posted At"
                value={
                  job.createdAt
                    ? new Date(job.createdAt).toLocaleDateString()
                    : "N/A"
                }
              />
            </div>

            <Link 
            href={`/jobs/${id}/apply`} className="mt-6 w-full rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-black hover:bg-cyan-400">
              Apply For This Job
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default JobDetailPage;

function InfoCard({ title, value }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
      <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
        {title}
      </p>
      <p className="mt-2 text-base font-semibold text-white">{value || "N/A"}</p>
    </div>
  );
}

function DetailSection({ title, value }) {
  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-950/80 p-6 shadow-xl shadow-black/30">
      <h2 className="text-xl font-bold text-white">{title}</h2>
      <p className="mt-4 whitespace-pre-line leading-7 text-zinc-300">
        {value || "N/A"}
      </p>
    </div>
  );
}

function SummaryItem({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-zinc-800 pb-3">
      <span className="text-sm text-zinc-500">{label}</span>
      <span className="text-right text-sm font-medium text-zinc-300">
        {value || "N/A"}
      </span>
    </div>
  );
}