"use client";

import { useState } from "react";
import { Button, } from "@heroui/react";
import { createJob } from "@/lib/actions/jobs";
import { useRouter } from "next/navigation";

{/*const company = {
  id: "company_001",
  name: "Acme Corporation",
  industry: "Technology",
  location: "Dhaka, Bangladesh",
  approved: true,
}; */}


const categories = [
  "Technology",
  "Design",
  "Marketing",
  "Finance",
  "Sales",
  "HR",
  "Operations",
];

const jobTypes = [
  "Full-time",
  "Part-time",
  "Remote",
  "Contract",
  "Internship",
];

const currencies = ["BDT", "USD", "EUR", "GBP"];

const initialForm = {
  title: "",
  category: "",
  type: "",
  salaryMin: "",
  salaryMax: "",
  currency: "BDT",
  city: "",
  country: "",
  isRemote: false,
  deadline: "",
  responsibilities: "",
  requirements: "",
  benefits: "",
};

function Section({ title, subtitle, children }) {
  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-950/80 p-6 shadow-xl shadow-black/30">
      <div className="mb-6 border-b border-zinc-800 pb-4">
        <h2 className="text-xl font-bold text-white">{title}</h2>
        <p className="mt-1 text-sm text-zinc-500">{subtitle}</p>
      </div>

      {children}
    </div>
  );
}

function Field({ label, name, value, onChange, type = "text", placeholder, disabled }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-zinc-300">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-cyan-500 disabled:cursor-not-allowed disabled:opacity-60"
      />
    </div>
  );
}

function SelectBox({ label, name, value, onChange, options }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-zinc-300">
        {label}
      </label>

      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-500"
      >
        <option value="" className="bg-zinc-950">
          Select {label}
        </option>

        {options.map((item) => (
          <option key={item} value={item} className="bg-zinc-950">
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}

function TextAreaBox({ label, name, value, onChange, placeholder }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-zinc-300">
        {label}
      </label>

      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={5}
        className="w-full resize-none rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-cyan-500"
      />
    </div>
  );
}

export default function PostJobForm({company}) {
  
  console.log(company, "Company data in PostJobForm");



    const router = useRouter();
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  const handleRemoteToggle = () => {
    setFormData((prev) => ({
      ...prev,
      isRemote: !prev.isRemote,
      type: !prev.isRemote ? "Remote" : "",
      city: "",
      country: "",
    }));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setMessage("");


  {/* if (!company.approved) {
    setMessage("Company must be approved before posting a job.");
    return;
  } */}
 

  const payload = {
    ...formData,
    salaryMin: Number(formData.salaryMin),
    salaryMax: Number(formData.salaryMax),
    companyId: company._id,
    companyName: company.name,
    companyLogo:company.logo || "",
    status: "active",
    visibility: "public",
    createdAt: new Date().toISOString(),
  };

  console.log("Sending Job Payload:", payload);

  try {
    const res = await createJob(payload);

    console.log("Create Job Response:", res);

    if (!(res?.success || res?.insertedId)) {
      setMessage(res?.error || "Job post failed.");
      return;
    }

    setFormData(initialForm);
    setMessage("Job posted successfully.");

    router.push("/dashboard/recruiter");
  } catch (error) {
    console.error("Job create error:", error);
    setMessage("Something went wrong while posting the job.");
  }
};

  return (
    <section className="min-h-screen bg-black px-4 py-8 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 rounded-3xl border border-zinc-800 bg-zinc-950/80 p-6 shadow-2xl shadow-cyan-500/10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Recruiter Workspace
          </p>

          <h1 className="text-3xl font-bold">Post a New Job</h1>

          <p className="mt-2 text-sm text-zinc-400">
            Create a new job post and make it publicly visible for candidates.
          </p>
        </div>

        {message && (
          <div className="mb-5 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-400">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Section
            title="Job Info"
            subtitle="Basic job information for candidates."
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field
                label="Job Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Frontend Developer"
              />

              <SelectBox
                label="Category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                options={categories}
              />

              <SelectBox
                label="Job Type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                options={jobTypes}
              />

              <SelectBox
                label="Currency"
                name="currency"
                value={formData.currency}
                onChange={handleChange}
                options={currencies}
              />

              <Field
                label="Salary Minimum"
                name="salaryMin"
                type="number"
                value={formData.salaryMin}
                onChange={handleChange}
                placeholder="30000"
              />

              <Field
                label="Salary Maximum"
                name="salaryMax"
                type="number"
                value={formData.salaryMax}
                onChange={handleChange}
                placeholder="80000"
              />

              <Field
                label="City"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Dhaka"
                disabled={formData.isRemote}
              />

              <Field
                label="Country"
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="Bangladesh"
                disabled={formData.isRemote}
              />

              <Field
                label="Application Deadline"
                name="deadline"
                type="date"
                value={formData.deadline}
                onChange={handleChange}
              />

              <div>
                <label className="mb-2 block text-sm font-semibold text-zinc-300">
                  Remote Job
                </label>

                <button
                  type="button"
                  onClick={handleRemoteToggle}
                  className={`w-full rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                    formData.isRemote
                      ? "border-cyan-500 bg-cyan-500/10 text-cyan-400"
                      : "border-zinc-800 bg-zinc-950 text-zinc-400"
                  }`}
                >
                  {formData.isRemote ? "Remote Enabled" : "Office Location"}
                </button>
              </div>
            </div>
          </Section>

          <Section
            title="Job Description"
            subtitle="Write the role details clearly."
          >
            <div className="space-y-5">
              <TextAreaBox
                label="Responsibilities"
                name="responsibilities"
                value={formData.responsibilities}
                onChange={handleChange}
                placeholder="Write job responsibilities..."
              />

              <TextAreaBox
                label="Requirements"
                name="requirements"
                value={formData.requirements}
                onChange={handleChange}
                placeholder="Write skills, experience, education and requirements..."
              />

              <TextAreaBox
                label="Benefits"
                name="benefits"
                value={formData.benefits}
                onChange={handleChange}
                placeholder="Write benefits if available..."
              />
            </div>
          </Section>

          <Section
            title="Company"
            subtitle="Auto-filled from recruiter's registered company."
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Company Name" value={company.name} disabled />
              <Field label="Industry" value={company.industry} disabled />
              <Field label="Location" value={company.location} disabled />

              <Field
                label="Approval Status"
                value={company.approved ? "Approved" : "Not Approved"}
                disabled
              />
            </div>
          </Section>

          <div className="flex flex-col gap-4 rounded-3xl border border-zinc-800 bg-zinc-950/80 p-5 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-zinc-500">
              On submit, this job will be saved as{" "}
              <span className="font-semibold text-cyan-400">active</span>.
            </p>

            <Button
              type="submit"
              className="rounded-xl bg-cyan-500 px-8 py-3 font-semibold text-black hover:bg-cyan-400"
            >
              Post Job
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}