'use server'


import { serverMutation } from "../core/server";

export const createJob = async (newJobData) => {
  return serverMutation('/api/jobs', newJobData);
};



{/* const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export const createJob = async (newJobData) => {
  try {
    if (!baseUrl) {
      throw new Error("NEXT_PUBLIC_BASE_URL is not defined");
    }

    const res = await fetch(`${baseUrl}/api/jobs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newJobData),
      cache: 'no-store',
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        error: data?.error || "Failed to create job",
      };
    }

    return data;
  } catch (error) {
    console.error("createJob error:", error);

    return {
      success: false,
      error: error.message,
    };
  }
};*/}
