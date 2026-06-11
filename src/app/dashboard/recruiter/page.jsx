"use client";

import { StateCard } from "@/components/dashboard/StateCard";

import { useSession } from "@/lib/auth-client";
import React from "react";
import { House, Person, Bell, Envelope,Gear } from "@gravity-ui/icons";
import { RecruiterOverviewSection } from "@/components/dashboard/RecruiterOverviweSection";

const RecruiterDashboard = () => {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/80 px-10 py-8 shadow-2xl shadow-cyan-500/20">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-zinc-700 border-t-cyan-400" />

          <p className="text-sm font-medium text-zinc-300">Loading...</p>
        </div>
      </div>
    );
  }

  const user = session?.user;

  const recruiterStats = [
    {
      title: "Total Job Posts",
      value: "48",
      icon: House,
      badge: "+12%",
      description: "Jobs posted by your company",
    },
    {
      title: "Total Applicants",
      value: "1,284",
      icon: Person,
      badge: "New",
      description: "Candidates applied recently",
    },
    {
      title: "Active Jobs",
      value: "18",
      icon: Bell,
      badge: "Live",
      description: "Currently open positions",
    },
    {
      title: "Jobs Closed",
      value: "32",
      icon: Envelope,
      badge: "Done",
      description: "Completed hiring posts",
    },
  ];

{/*Recent Applications  */}
  const recentApplications = [
  {
    id: 1,
    candidateName: "Julianne Moore",
    role: "Senior Product Designer",
    dateApplied: "Oct 24, 2023",
    experience: "6 years",
    status: "Interviewing",
  },
  {
    id: 2,
    candidateName: "Robert Downey",
    role: "Backend Engineer",
    dateApplied: "Oct 23, 2023",
    experience: "4 years",
    status: "New",
  },
  {
    id: 3,
    candidateName: "Emma Stone",
    role: "Marketing Lead",
    dateApplied: "Oct 22, 2023",
    experience: "8 years",
    status: "Reviewing",
  },
  {
    id: 4,
    candidateName: "Chris Pratt",
    role: "Product Manager",
    dateApplied: "Oct 21, 2023",
    experience: "5 years",
    status: "Rejected",
  },
];

const topCompanies = [
  {
    id: 1,
    name: "Google Inc.",
    category: "Technology",
    location: "Mountain View",
    activeJobs: 24,
    icon: House,
  },
  {
    id: 2,
    name: "Meta Platforms",
    category: "Social Media",
    location: "Menlo Park",
    activeJobs: 18,
    icon: Bell,
  },
  {
    id: 3,
    name: "Stripe",
    category: "Fintech",
    location: "San Francisco",
    activeJobs: 12,
    icon: Envelope,
  },
  {
    id: 4,
    name: "Tesla",
    category: "Automotive",
    location: "Austin",
    activeJobs: 31,
    icon: Gear,
  },
];

  console.log(session, "user data recruiter");

  return (
    <div className="min-h-screen bg-black p-6 text-white">
      <h2 className="mb-6 text-2xl font-bold">
        Welcome back, {user?.name}
      </h2>

      <StateCard stats={recruiterStats} />
      {/*recruiter overview section call */}
      <RecruiterOverviewSection
  applications={recentApplications}
  companies={topCompanies}
/>
    </div>
  );
};

export default RecruiterDashboard;