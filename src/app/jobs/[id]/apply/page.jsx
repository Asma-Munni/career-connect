import JobApply from '@/components/jobs/JobApply';
import { getApplicationsByApplicant } from '@/lib/api/applications';
import { getJobById } from '@/lib/api/jobs';
import { getPlanById } from '@/lib/api/plans';
import { getUserSession } from '@/lib/core/session';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import React from 'react';

const ApplyPage = async({params}) => {
    const { id } = await params;
    const user = await getUserSession();

    if(!user){
        redirect(`/auth/signin?redirect=/jobs/${id}/apply`);
    }
   if (user.role !== "seeker") {
    return (
      <div className="min-h-screen bg-black/80 px-6 py-10 text-white">
        <div className="mx-auto max-w-4xl rounded-3xl border border-zinc-800 bg-zinc-950/80 p-10 text-center shadow-2xl shadow-cyan-500/10">
          <h1 className="text-3xl font-bold">Access Denied</h1>
          <p className="mt-3 text-zinc-400">
            Only job seekers can apply for jobs. You do not have permission to
            access this page.
          </p>
        </div>
      </div>
    );
  }


  const applications = await getApplicationsByApplicant(user.id);


 const plan = await getPlanById(user?.plan || 'seeker_free')
 console.log(plan);

  
  const job = await getJobById(id);
    return (
        <div className='bg-zinc-800'>
            <h2 className='text-center pt-5 text-white'>You have applied so far: {applications.length} out of {plan.maxApplicationsPerMonth} this month.</h2>
              {applications.length < plan.maxApplicationsPerMonth ? (
    <JobApply applicant={user} job={job} />
  ) : (
    <div className="rounded-xl border border-cyan-500/40 bg-gray-300 p-6 text-center shadow-lg shadow-cyan-500/20 pb-5 mb-5">
      <p className="mb-3 text-black font-semibold">
        You have reached your monthly application limit.
      </p>
      <p className="text-sm text-zinc-300 mb-4">
        Upgrade your plan to submit more applications.
      </p>
      <Link
        href="/plans" // plan purchase page
        className="inline-block rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-black hover:bg-cyan-400 transition"
      >
        Upgrade Plan
      </Link>
    </div>
  )}
        </div>
    );
};

export default ApplyPage;