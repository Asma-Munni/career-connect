"use client";

import React, { useState } from "react";
import { Button, toast } from "@heroui/react";
import { submitApplication } from "@/lib/actions/applications";

const JobApply = ({ job, applicant }) => {
  const [formData, setFormData] = useState({
    fullName: applicant?.name || "",
    email: applicant?.email || "",
    phone: "",
    coverLetter: "",
    
    resume: null, // optional now
  });

  const [loading, setLoading] = useState(false);
  const [resumePreview, setResumePreview] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({ ...prev, resume: file?.name || "" }));
    if (file) setResumePreview(file.name);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email) {
      toast.error("Please fill all required fields.");
      return;
    }

    setLoading(true);

    try {
      const applicationData = {
        ...formData,
        jobId: job?._id || "",
        applicantId: applicant?.id || "",
        companyName: job?.companyName || "",
        appliedAt: new Date().toISOString(),
      };

      const result = await submitApplication(applicationData);

      if (!result?.insertedId) {
        throw new Error("Failed to submit application");
      }

      toast.success("Application submitted successfully!");

      setFormData({
        fullName: applicant?.name || "",
        email: applicant?.email || "",
        phone: "",
        coverLetter: "",
        resume: null,
      });
      setResumePreview("");
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Error submitting application.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-black px-6 py-10 text-white">
      <div className="mx-auto max-w-3xl rounded-3xl border border-zinc-800 bg-zinc-950/80 p-8 shadow-2xl shadow-cyan-500/10">
        <h1 className="text-3xl font-bold mb-4">{job?.title || "Apply Job"}</h1>
        <p className="text-zinc-400 mb-6">
          Applying for: {job?.companyName || "Unknown Company"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Full Name *
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Your full name"
              className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none focus:border-cyan-500"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Email *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your email"
              className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none focus:border-cyan-500"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Phone
            </label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Optional phone number"
              className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Cover Letter
            </label>
            <textarea
              name="coverLetter"
              value={formData.coverLetter}
              onChange={handleChange}
              placeholder="Write your cover letter..."
              rows={5}
              className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Resume (PDF)
            </label>
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="w-full text-sm text-zinc-400 file:bg-cyan-500 file:px-4 file:py-2 file:rounded-lg file:text-black file:font-semibold"
            />
            {resumePreview && (
              <p className="mt-2 text-sm text-zinc-400">
                Selected: {resumePreview}
              </p>
            )}
          </div>

          <Button
            type="submit"
            isLoading={loading}
            className="w-full rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-black hover:bg-cyan-400"
          >
            Submit Application
          </Button>
        </form>
      </div>
    </section>
  );
};

export default JobApply;