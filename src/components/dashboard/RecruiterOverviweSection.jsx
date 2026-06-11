"use client";

import { Button } from "@heroui/react";
import { House, Person, Bell, Envelope } from "@gravity-ui/icons";

const statusStyles = {
  Interviewing: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  New: "border-zinc-500/30 bg-zinc-500/10 text-zinc-300",
  Reviewing: "border-yellow-500/30 bg-yellow-500/10 text-yellow-400",
  Rejected: "border-red-500/30 bg-red-500/10 text-red-400",
};

export function RecruiterOverviewSection({
  applications = [],
  companies = [],
}) {
  return (
    <section className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
      {/* Recent Applications */}
      <div className="xl:col-span-2">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            Recent Applications
          </h2>

          <Button
            size="sm"
            variant="light"
            className="text-cyan-400 hover:text-cyan-300"
          >
            View all
          </Button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/80 shadow-xl shadow-black/20 backdrop-blur-xl">
          {/* Table Header */}
          <div className="grid grid-cols-5 border-b border-zinc-800 bg-zinc-900/80 px-5 py-4 text-sm font-semibold text-zinc-300">
            <div className="col-span-1">Candidate Name</div>
            <div className="col-span-1">Role</div>
            <div className="col-span-1">Date Applied</div>
            <div className="col-span-1">Experience</div>
            <div className="col-span-1">Status</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-zinc-800">
            {applications.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-5 items-center px-5 py-5 text-sm transition hover:bg-zinc-900/70"
              >
                <div className="col-span-1 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 text-zinc-400">
                    <Person className="h-5 w-5" />
                  </div>

                  <p className="font-semibold text-white">
                    {item.candidateName}
                  </p>
                </div>

                <div className="col-span-1 text-zinc-300">
                  {item.role}
                </div>

                <div className="col-span-1 text-zinc-300">
                  {item.dateApplied}
                </div>

                <div className="col-span-1 text-zinc-300">
                  {item.experience}
                </div>

                <div className="col-span-1">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                      statusStyles[item.status] ||
                      "border-zinc-500/30 bg-zinc-500/10 text-zinc-300"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* My Top Companies */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            My Top Companies
          </h2>

          <Button
            size="sm"
            variant="light"
            className="text-cyan-400 hover:text-cyan-300"
          >
            View all
          </Button>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-xl shadow-black/20 backdrop-blur-xl">
          <div className="space-y-5">
            {companies.map((company) => {
              const Icon = company.icon;

              return (
                <div
                  key={company.id}
                  className="flex items-center justify-between rounded-xl p-2 transition hover:bg-zinc-900/70"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-cyan-400">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-white">
                        {company.name}
                      </h3>

                      <p className="mt-1 text-xs text-zinc-500">
                        {company.category} • {company.location}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-lg font-bold text-cyan-400">
                      {company.activeJobs}
                    </p>

                    <p className="text-[10px] font-semibold uppercase tracking-wide text-zinc-500">
                      Active Jobs
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <Button
            variant="bordered"
            className="mt-6 w-full border-zinc-700 text-zinc-300 hover:border-cyan-500 hover:text-cyan-400"
          >
            View all companies
          </Button>
        </div>
      </div>
    </section>
  );
}