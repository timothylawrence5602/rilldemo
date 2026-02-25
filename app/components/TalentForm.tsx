"use client";

import { useState } from "react";

interface TalentFormData {
  name: string;
  email: string;
  linkedin: string;
  hasGithub: "yes" | "no" | "";
  github: string;
}

export default function TalentForm() {
  const [formData, setFormData] = useState<TalentFormData>({
    name: "",
    email: "",
    linkedin: "",
    hasGithub: "",
    github: "",
  });

  const handleInputChange = (field: keyof TalentFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const canSubmit = () =>
    formData.name.trim() &&
    formData.email.trim() &&
    formData.linkedin.trim() &&
    formData.hasGithub !== "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/talent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        alert("Thanks! We'll be in touch.");
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-12">
          <h1 className="text-3xl font-light text-gray-900 mb-2">Join Rill Talent</h1>
          <p className="text-gray-500 text-sm">Tell us a bit about yourself.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              LinkedIn URL <span className="text-red-500">*</span>
            </label>
            <input
              type="url"
              value={formData.linkedin}
              onChange={(e) => handleInputChange("linkedin", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              placeholder="linkedin.com/in/username"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-3">
              Do you have a GitHub? <span className="text-red-500">*</span>
            </label>
            <div className="space-y-2">
              {["yes", "no"].map((option) => (
                <label key={option} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="hasGithub"
                    value={option}
                    checked={formData.hasGithub === option}
                    onChange={(e) => handleInputChange("hasGithub", e.target.value)}
                    className="w-4 h-4 text-gray-900"
                  />
                  <span className="ml-3 text-gray-900 capitalize">{option}</span>
                </label>
              ))}
            </div>
          </div>

          {formData.hasGithub === "yes" && (
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                GitHub URL <span className="text-gray-400">(optional but strongly recommended)</span>
              </label>
              <input
                type="url"
                value={formData.github}
                onChange={(e) => handleInputChange("github", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                placeholder="github.com/username"
              />
            </div>
          )}

          <div className="pt-8 border-t border-gray-200">
            <button
              type="submit"
              disabled={!canSubmit()}
              className={`w-full px-4 py-2 rounded-lg transition-colors font-medium ${
                canSubmit()
                  ? "bg-gray-900 text-white hover:bg-gray-800 cursor-pointer"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
