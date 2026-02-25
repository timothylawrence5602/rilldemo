"use client";

import { useState, useRef } from "react";

interface FormData {
  // Section 1: Basic Info
  name: string;
  email: string;
  github: string;
  resumeFile: File | null;

  // Section 2: Role Preference
  employmentType: "internship" | "full-time" | "";
  location: "remote" | "sf" | "nyc" | "flexible" | "";
  startDate: string;

  // Section 3: What can you build
  builtAndDeployed: "yes" | "no" | "";
  whatBuilt: string;
  techStack: string;
  usageContext: "users" | "internal" | "class" | "";
  buildEnvironment: "startup" | "big-tech" | "research" | "personal" | "";

  // Section 4: Core Skills (max 5)
  coreSkills: string[];

  // Section 5: Environment
  primaryEnvironment: "solo" | "early-startup" | "growth-startup" | "large-company" | "research" | "";
}

type SectionKey = 1 | 2 | 3 | 4 | 5;

export default function RillForm() {
  const [currentSection, setCurrentSection] = useState<SectionKey>(1);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    github: "",
    resumeFile: null,
    employmentType: "",
    location: "",
    startDate: "",
    builtAndDeployed: "",
    whatBuilt: "",
    techStack: "",
    usageContext: "",
    buildEnvironment: "",
    coreSkills: [],
    primaryEnvironment: "",
  });

  const resumeInputRef = useRef<HTMLInputElement>(null);
  const [resumeFileName, setResumeFileName] = useState<string>("");

  const sections = [
    { number: 1, title: "Basic info", time: "1 minute" },
    { number: 2, title: "Role preference", time: "1 minute" },
    { number: 3, title: "What can you actually build?", time: "" },
    { number: 4, title: "Core skills", time: "" },
    { number: 5, title: "Environment", time: "" },
  ] as const;

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setResumeFileName(file.name);
      handleInputChange("resumeFile", file);
    }
  };

  const handleSkillToggle = (skill: string) => {
    setFormData((prev) => {
      const isSelected = prev.coreSkills.includes(skill);
      if (isSelected) {
        return {
          ...prev,
          coreSkills: prev.coreSkills.filter((s) => s !== skill),
        };
      } else if (prev.coreSkills.length < 5) {
        return {
          ...prev,
          coreSkills: [...prev.coreSkills, skill],
        };
      }
      return prev;
    });
  };

  const canProceed = () => {
    switch (currentSection) {
      case 1:
        return (
          formData.name.trim() &&
          formData.email.trim() &&
          formData.resumeFile
        );
      case 2:
        return (
          formData.employmentType &&
          formData.location &&
          formData.startDate
        );
      case 3:
        if (!formData.builtAndDeployed) return false;
        if (formData.builtAndDeployed === "no") return true;
        return (
          formData.whatBuilt.trim() &&
          formData.techStack.trim() &&
          formData.usageContext
        );
      case 4:
        return formData.coreSkills.length > 0;
      case 5:
        return !!formData.primaryEnvironment;
      default:
        return false;
    }
  };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (currentSection === 5) {
    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("github", formData.github);
      data.append("employmentType", formData.employmentType);
      data.append("location", formData.location);
      data.append("startDate", formData.startDate);
      data.append("builtAndDeployed", formData.builtAndDeployed);
      data.append("whatBuilt", formData.whatBuilt);
      data.append("techStack", formData.techStack);
      data.append("usageContext", formData.usageContext);
      data.append("buildEnvironment", formData.buildEnvironment);
      data.append("primaryEnvironment", formData.primaryEnvironment);
      formData.coreSkills.forEach((skill) => data.append("coreSkills", skill));
      if (formData.resumeFile) data.append("resumeFile", formData.resumeFile);

      const response = await fetch("/api/submit", {
        method: "POST",
        body: data,
      });
      if (response.ok) {
        alert("Application submitted successfully!");
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Something went wrong. Please try again.");
    }
    return;
  }
  if (canProceed()) {
    setCurrentSection((prev) => (prev + 1) as SectionKey);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

  const handleBack = () => {
    if (currentSection > 1) {
      setCurrentSection((prev) => (prev - 1) as SectionKey);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const skillOptions = [
    "Backend (APIs, databases, server logic)",
    "Frontend (UI, React, etc.)",
    "Full-stack",
    "ML model training / experimentation",
    "ML deployment / productionization",
    "Data pipelines / ETL",
    "Systems / infrastructure (scaling, DevOps)",
  ];

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl font-light text-gray-900 mb-2">Rill Talent Profile</h1>
          <p className="text-gray-500 text-sm">
            Compress your hiring signal into a fast capability snapshot.
          </p>
        </div>

        {/* Progress indicator */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            {sections.map((section, idx) => (
              <div key={section.number} className="flex items-center">
                <button
                  onClick={() => {
                    if (section.number < currentSection) {
                      setCurrentSection(section.number);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                  disabled={section.number > currentSection}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                    section.number < currentSection
                      ? "bg-gray-900 text-white cursor-pointer"
                      : section.number === currentSection
                        ? "bg-gray-900 text-white"
                        : "bg-gray-200 text-gray-400"
                  }`}
                >
                  {section.number}
                </button>
                {idx < sections.length - 1 && (
                  <div
                    className={`w-8 h-0.5 mx-1 sm:mx-2 ${
                      section.number < currentSection ? "bg-gray-900" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <h2 className="text-xl font-medium text-gray-900 mb-1">
              {sections[currentSection - 1].title}
            </h2>
            {sections[currentSection - 1].time && (
              <p className="text-sm text-gray-500">{sections[currentSection - 1].time}</p>
            )}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1: Basic Info */}
          {currentSection === 1 && (
            <div className="space-y-6">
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
                  GitHub <span className="text-gray-400">(optional but strongly encouraged)</span>
                </label>
                <input
                  type="text"
                  value={formData.github}
                  onChange={(e) => handleInputChange("github", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="github.com/username"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Upload your resume <span className="text-red-500">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => resumeInputRef.current?.click()}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center hover:bg-gray-50 transition-colors"
                >
                  {resumeFileName ? (
                    <span className="text-gray-900 font-medium">{resumeFileName}</span>
                  ) : (
                    <span className="text-gray-500">Click to upload resume (PDF, DOC)</span>
                  )}
                </button>
                <input
                  ref={resumeInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleResumeUpload}
                  className="hidden"
                />
              </div>
            </div>
          )}

          {/* Section 2: Role Preference */}
          {currentSection === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Internship vs. Full-time <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  {["internship", "full-time"].map((type) => (
                    <label key={type} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="employmentType"
                        value={type}
                        checked={formData.employmentType === type}
                        onChange={(e) =>
                          handleInputChange("employmentType", e.target.value)
                        }
                        className="w-4 h-4 text-gray-900"
                      />
                      <span className="ml-3 text-gray-900 capitalize">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Location preference <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  {[
                    { value: "remote", label: "Remote" },
                    { value: "sf", label: "San Francisco" },
                    { value: "nyc", label: "New York City" },
                    { value: "flexible", label: "Flexible" },
                  ].map((loc) => (
                    <label key={loc.value} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="location"
                        value={loc.value}
                        checked={formData.location === loc.value}
                        onChange={(e) => handleInputChange("location", e.target.value)}
                        className="w-4 h-4 text-gray-900"
                      />
                      <span className="ml-3 text-gray-900">{loc.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Available start date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => handleInputChange("startDate", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
              </div>
            </div>
          )}

          {/* Section 3: What can you actually build */}
          {currentSection === 3 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Have you built and deployed anything end to end? <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  {["yes", "no"].map((option) => (
                    <label key={option} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="builtAndDeployed"
                        value={option}
                        checked={formData.builtAndDeployed === option}
                        onChange={(e) =>
                          handleInputChange("builtAndDeployed", e.target.value)
                        }
                        className="w-4 h-4 text-gray-900"
                      />
                      <span className="ml-3 text-gray-900 capitalize">{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              {formData.builtAndDeployed === "yes" && (
                <div className="space-y-6 pt-6 border-t border-gray-200">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      What did you build? <span className="text-red-500">*</span>
                      <span className="block text-xs text-gray-500 font-normal mt-1">
                        2–4 sentences
                      </span>
                    </label>
                    <textarea
                      value={formData.whatBuilt}
                      onChange={(e) => handleInputChange("whatBuilt", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent h-24"
                      placeholder="Describe your project..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      What stack? <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.techStack}
                      onChange={(e) => handleInputChange("techStack", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                      placeholder="e.g., React, Node.js, PostgreSQL"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-3">
                      Was it used by anyone? <span className="text-red-500">*</span>
                    </label>
                    <div className="space-y-2">
                      {[
                        { value: "users", label: "Real users" },
                        { value: "internal", label: "Internal / team" },
                        { value: "class", label: "Class only" },
                      ].map((option) => (
                        <label
                          key={option.value}
                          className="flex items-center cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="usageContext"
                            value={option.value}
                            checked={formData.usageContext === option.value}
                            onChange={(e) =>
                              handleInputChange("usageContext", e.target.value)
                            }
                            className="w-4 h-4 text-gray-900"
                          />
                          <span className="ml-3 text-gray-900">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-3">
                      Built in which environment? <span className="text-red-500">*</span>
                    </label>
                    <div className="space-y-2">
                      {[
                        { value: "startup", label: "Startup" },
                        { value: "big-tech", label: "Big tech / corporate" },
                        { value: "research", label: "Research lab" },
                        { value: "personal", label: "Personal project" },
                      ].map((option) => (
                        <label
                          key={option.value}
                          className="flex items-center cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="buildEnvironment"
                            value={option.value}
                            checked={formData.buildEnvironment === option.value}
                            onChange={(e) =>
                              handleInputChange("buildEnvironment", e.target.value)
                            }
                            className="w-4 h-4 text-gray-900"
                          />
                          <span className="ml-3 text-gray-900">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Section 4: Core Skills */}
          {currentSection === 4 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Select up to 5 areas you are strongest in <span className="text-red-500">*</span>
                </label>
                <p className="text-xs text-gray-500 mb-4">
                  {formData.coreSkills.length} / 5 selected
                </p>
                <div className="space-y-2">
                  {skillOptions.map((skill) => (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => handleSkillToggle(skill)}
                      disabled={
                        !formData.coreSkills.includes(skill) &&
                        formData.coreSkills.length >= 5
                      }
                      className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                        formData.coreSkills.includes(skill)
                          ? "bg-gray-900 text-white border-gray-900"
                          : "bg-white text-gray-900 border-gray-300 hover:border-gray-900"
                      } ${
                        !formData.coreSkills.includes(skill) &&
                        formData.coreSkills.length >= 5
                          ? "opacity-50 cursor-not-allowed"
                          : "cursor-pointer"
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Section 5: Environment */}
          {currentSection === 5 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  What environment have you primarily built in? <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  {[
                    { value: "solo", label: "Solo / side projects" },
                    { value: "early-startup", label: "Early stage startup (≤10 people)" },
                    { value: "growth-startup", label: "Growth stage startup" },
                    { value: "large-company", label: "Large company" },
                    { value: "research", label: "Research lab / academic" },
                  ].map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="primaryEnvironment"
                        value={option.value}
                        checked={formData.primaryEnvironment === option.value}
                        onChange={(e) =>
                          handleInputChange("primaryEnvironment", e.target.value)
                        }
                        className="w-4 h-4 text-gray-900"
                      />
                      <span className="ml-3 text-gray-900">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Form Actions */}
          <div className="flex gap-3 pt-8 border-t border-gray-200">
            <button
              type="button"
              onClick={handleBack}
              disabled={currentSection === 1}
              className={`flex-1 px-4 py-2 rounded-lg border transition-colors ${
                currentSection === 1
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200"
                  : "bg-white text-gray-900 border-gray-300 hover:bg-gray-50"
              }`}
            >
              Back
            </button>
            <button
              type="submit"
              disabled={!canProceed()}
              className={`flex-1 px-4 py-2 rounded-lg transition-colors font-medium ${
                canProceed()
                  ? "bg-gray-900 text-white hover:bg-gray-800 cursor-pointer"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              {currentSection === 5 ? "Submit Application" : "Next"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
