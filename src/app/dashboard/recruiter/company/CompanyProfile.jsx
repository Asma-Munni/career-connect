"use client";

import { createCompany } from "@/lib/actions/company";
import { Button, toast } from "@heroui/react";
import { useEffect, useState } from "react";

export default function CompanyProfile({ recruiter, recruiterCompany }) {
  const [company, setCompany] = useState(recruiterCompany || null);
  const [logo, setLogo] = useState(null);
  const [logoPreview, setLogoPreview] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    companyName: "",
    industry: "",
    website: "",
    location: "",
    employeeRange: "",
    description: "",
    recruiterId: recruiter?.id || "",
  });

  useEffect(() => {
    if (recruiterCompany) {
      setCompany(recruiterCompany);
    }
  }, [recruiterCompany]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];

    if (file) {
      setLogo(file);
      setLogoPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      let logoUrl = logoPreview;

      if (logo) {
        const imageData = new FormData();

        imageData.append("file", logo);
        imageData.append(
          "upload_preset",
          process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET
        );

        const imageRes = await fetch(
          `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
          {
            method: "POST",
            body: imageData,
          }
        );

        const imageResult = await imageRes.json();

        if (imageResult.secure_url) {
          logoUrl = imageResult.secure_url;
        }
      }

      const companyData = {
        ...formData,
        logo: logoUrl,
      };

      const payload = await createCompany(companyData);

      if (payload?.insertedId) {
        toast.success("Company profile registered successfully!");

        setCompany({
          ...companyData,
          _id: payload.insertedId,
        });

        setLogo(null);
        setLogoPreview("");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  if (company) {
    return (
      <section className="min-h-screen bg-black px-4 py-10 text-white">
        <div className="mx-auto max-w-5xl rounded-3xl border border-zinc-800 bg-zinc-950/80 p-8 shadow-2xl shadow-cyan-500/10">
          <div className="flex items-center gap-4">
            {company.logo ? (
              <img
                src={company.logo}
                alt={company.companyName}
                className="h-20 w-20 rounded-2xl border border-zinc-700 object-cover"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-zinc-800 text-3xl">
                🏢
              </div>
            )}

            <div>
              <h1 className="text-3xl font-bold">{company.companyName}</h1>

              {company.website && (
                <a
                  href={company.website}
                  target="_blank"
                  className="text-cyan-400"
                >
                  {company.website}
                </a>
              )}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            <Info title="Industry Category" value={company.industry} />
            <Info title="Location" value={company.location} />
            <Info title="Company Scale" value={company.employeeRange} />
          </div>

          <div className="mt-8">
            <h2 className="mb-3 text-sm font-semibold uppercase text-zinc-400">
              About Our Vision & Culture
            </h2>

            <p className="text-zinc-300">{company.description}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-black px-4 py-10 text-white">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold">No Company Profile Yet</h1>

        <p className="mt-3 text-zinc-400">
          Register your company profile to start posting jobs.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mx-auto max-w-5xl">
        <div className="rounded-3xl border border-zinc-800 bg-zinc-950/80 shadow-2xl shadow-cyan-500/10">
          <div className="p-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Input
                label="Company Name"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="e.g. Acme Corp"
                required
              />

              <Select
                label="Industry / Category"
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                options={["Technology", "Marketing", "Finance", "Design"]}
              />

              <Input
                label="Website URL"
                type="url"
                name="website"
                value={formData.website}
                onChange={handleChange}
                placeholder="https://www.company.com"
              />

              <Input
                label="Location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="City, Country"
                required
              />

              <Select
                label="Employee Count Range"
                name="employeeRange"
                value={formData.employeeRange}
                onChange={handleChange}
                options={[
                  "1-10 employees",
                  "11-50 employees",
                  "51-200 employees",
                  "201-500 employees",
                  "500+ employees",
                ]}
              />

              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Company Logo
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                  className="w-full rounded-xl border border-dashed border-zinc-600 bg-zinc-900 px-4 py-3 text-sm text-zinc-400"
                />

                <input
                  type="text"
                  placeholder="Or paste image URL"
                  value={logoPreview.startsWith("http") ? logoPreview : ""}
                  onChange={(e) => {
                    setLogo(null);
                    setLogoPreview(e.target.value);
                  }}
                  className="mt-3 w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none focus:border-cyan-500"
                />

                {logoPreview && (
                  <img
                    src={logoPreview}
                    alt="Logo Preview"
                    className="mt-3 h-24 w-24 rounded-lg border border-zinc-700 object-cover"
                  />
                )}
              </div>
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-sm font-medium text-zinc-300">
                Brief Description
              </label>

              <textarea
                rows={6}
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Tell us about your company's mission and culture..."
                className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none focus:border-cyan-500"
                required
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-zinc-800 p-6">
            <Button type="submit" isLoading={isLoading}>
              Register Company
            </Button>
          </div>
        </div>
      </form>
    </section>
  );
}

function Info({ title, value }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
      <p className="text-xs font-semibold uppercase text-zinc-500">{title}</p>
      <p className="mt-2 text-lg font-medium text-white">{value || "N/A"}</p>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-300">
        {label}
      </label>

      <input
        {...props}
        className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none focus:border-cyan-500"
      />
    </div>
  );
}

function Select({ label, options, ...props }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-300">
        {label}
      </label>

      <select
        {...props}
        required
        className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none focus:border-cyan-500"
      >
        <option value="">Select</option>

        {options.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}