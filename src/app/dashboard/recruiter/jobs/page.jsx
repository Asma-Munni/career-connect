import { getLoggedInRecruiterCompany } from "@/lib/api/companies";
import { getCompanyJobs } from "@/lib/api/jobs";
import Link from "next/link";

const RecruiterJobs = async () => {
 
  const company= await getLoggedInRecruiterCompany();
  const jobs = await getCompanyJobs(company._id);

  return (
    <section className="min-h-screen bg-black p-6 text-white">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-6 rounded-3xl border border-zinc-800 bg-zinc-950/80 p-6 shadow-2xl shadow-cyan-500/10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Recruiter Workspace
          </p>

          <h1 className="text-3xl font-bold">My Jobs</h1>

          <p className="mt-2 text-sm text-zinc-400">
            Manage all your posted jobs from here.
          </p>
        </div>

        {/* Empty State */}
        {jobs.length === 0 ? (
          <div className="rounded-3xl border border-zinc-800 bg-zinc-950/80 p-10 text-center">
            <h2 className="text-xl font-semibold text-zinc-300">
              No Jobs Found
            </h2>

            <p className="mt-2 text-zinc-500">
              You have not posted any jobs yet.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950/80">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-900">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-cyan-400">
                    Job Title
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-cyan-400">
                    Status
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-cyan-400">
                    Deadline
                  </th>

                  <th className="px-6 py-4 text-center text-sm font-semibold text-cyan-400">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {jobs.map((job) => (
                  <tr
                    key={job._id}
                    className="border-b border-zinc-800 transition hover:bg-zinc-900/40"
                  >
                    {/* Job Title */}
                    <td className="px-6 py-4">
                      <div>
                        <h3 className="font-semibold text-white">
                          {job.title}
                        </h3>

                        <p className="text-xs text-zinc-500">
                          {job.companyName}
                        </p>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-400">
                        {job.status}
                      </span>
                    </td>

                    {/* Deadline */}
                    <td className="px-6 py-4 text-zinc-300">
                      {job.deadline}
                    </td>

                    {/* Action */}
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        <Link
                          href={`/dashboard/recruiter/jobs/edit/${job._id}`}
                          className="rounded-lg bg-cyan-500 px-3 py-2 text-sm font-semibold text-black transition hover:bg-cyan-400"
                        >
                          Edit
                        </Link>

                        <button
                          className="rounded-lg border border-red-500 px-3 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default RecruiterJobs;