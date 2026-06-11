"use client";

import React, { useState } from "react";

const dualPlans = {
  seeker: [
    {
      name: "Free",
      
      price: "$0",
      applyJobs: "✗ (view only)",
      savedJobs: "Up to 10",
      jobPosts: "✗",
      analytics: "✗",
      id: "seeker_free",
    },
    {
      name: "Pro",
      
      price: "$29/mo",
      applyJobs: "✓ Unlimited",
      savedJobs: "✓ Unlimited",
      jobPosts: "✗",
      analytics: "✗",
      id: "seeker_pro",
    },
    {
      name: "Premium",
      price: "$99/mo",
      applyJobs: "✓ Unlimited",
      savedJobs: "✓ Unlimited",
      jobPosts: "✓ Unlimited",
      analytics: "✓",
      id: "seeker_premium",
    },
  ],
  recruiter: [
    {
      name: "Free",
      price: "$0",
      postJobs: "✗",
      applicants: "✗",
      analytics: "✗",
      id: "price_free_r",
    },
    {
      name: "Pro",
      price: "$49/mo",
      postJobs: "✓ Up to 10",
      applicants: "✓ Unlimited",
      analytics: "✓ Basic",
      id: "price_pro_r",
    },
    {
      name: "Enterprise",
      price: "$199/mo",
      postJobs: "✓ Unlimited",
      applicants: "✓ Unlimited",
      analytics: "✓ Advanced",
      id: "price_enterprise_r",
    },
  ],
};

const SubscriptionPlans = () => {
  const [role, setRole] = useState("seeker"); // default role

  const plans = dualPlans[role];

  return (
    <section className="min-h-screen bg-black px-6 py-10 text-white">
      <h1 className="text-4xl font-bold text-center mb-10">Subscription Plans</h1>

      {/* Toggle Buttons */}
      <div className="flex justify-center gap-4 mb-10">
        <button
          onClick={() => setRole("seeker")}
          className={`px-6 py-2 rounded-xl font-semibold transition ${
            role === "seeker"
              ? "bg-cyan-500 text-black"
              : "bg-zinc-900 text-zinc-400 border border-zinc-700"
          }`}
        >
          Job Seeker
        </button>
        <button
          onClick={() => setRole("recruiter")}
          className={`px-6 py-2 rounded-xl font-semibold transition ${
            role === "recruiter"
              ? "bg-cyan-500 text-black"
              : "bg-zinc-900 text-zinc-400 border border-zinc-700"
          }`}
        >
          Recruiter
        </button>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="rounded-3xl border border-cyan-500/40 bg-cyan-500/10 p-6 shadow-2xl shadow-cyan-500/10 transition hover:scale-105"
          >
            <h2 className="text-2xl font-bold mb-3">{plan.name}</h2>
            <p className="text-xl font-semibold mb-6">{plan.price}</p>

            <ul className="space-y-3 text-sm">
              {role === "seeker" ? (
                <>
                  <li>
                    <span className="font-semibold">Apply to Jobs:</span>{" "}
                    {plan.applyJobs}
                  </li>
                  <li>
                    <span className="font-semibold">Saved Jobs:</span>{" "}
                    {plan.savedJobs}
                  </li>
                  <li>
                    <span className="font-semibold">Job Posts:</span>{" "}
                    {plan.jobPosts}
                  </li>
                  <li>
                    <span className="font-semibold">Analytics:</span>{" "}
                    {plan.analytics}
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <span className="font-semibold">Job Posts:</span>{" "}
                    {plan.postJobs}
                  </li>
                  <li>
                    <span className="font-semibold">Applicants:</span>{" "}
                    {plan.applicants}
                  </li>
                  <li>
                    <span className="font-semibold">Analytics:</span>{" "}
                    {plan.analytics}
                  </li>
                </>
              )}
            </ul>

            {/* Checkout Form inside each card */}
            <form
              action="/api/checkout_sessions"
              method="POST"
              className="mt-6"
            >
              <input type="hidden" name="plan_id" value={plan.id} />
              <button
                type="submit"
                className="w-full rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-black hover:bg-cyan-400 transition"
              >
                Checkout
              </button>
            </form>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SubscriptionPlans;