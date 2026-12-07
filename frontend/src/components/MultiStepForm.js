import { useState } from "react";

const steps = ["Personal Info", "Work Experience", "Skills", "Review & Submit"];

export const MultiStepForm = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "", email: "", phoneNumber: "",
    jobTitle: "", company: "", yearsOfExp: "",
    skills: [],
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (activeStep === 0) {
      if (!formData.fullName) newErrors.fullName = "Full Name is Required";
      if (!formData.email) newErrors.email = "Email is Required";
      else if (!formData.email.includes("@")) newErrors.email = "Invalid email";
      if (!formData.phoneNumber) newErrors.phoneNumber = "Phone number is Required";
      else if (formData.phoneNumber.length !== 10) newErrors.phoneNumber = "Must be 10 digits";
    }
    if (activeStep === 1) {
      if (!formData.company) newErrors.company = "Company is Required";
      if (!formData.jobTitle) newErrors.jobTitle = "Job Title is Required";
      if (!formData.yearsOfExp) newErrors.yearsOfExp = "Years of Exp is Required";
    }
    if (activeStep === 2) {
      if (formData.skills.length < 3) newErrors.skills = "Minimum 3 skills required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDataChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleNext = () => {
    if (validate()) { setErrors({}); setActiveStep((p) => p + 1); }
  };
  const handlePrev = () => setActiveStep((p) => p - 1);
  const handleSubmit = () => setSubmitted(true);

  const handleAddSkill = (e) => {
    if (e.key === "Enter" && e.target.value.trim()) {
      e.preventDefault();
      const newSkill = e.target.value.trim();
      if (formData.skills.includes(newSkill)) return;
      setFormData((prev) => ({ ...prev, skills: [...prev.skills, newSkill] }));
      e.target.value = "";
    }
  };

  const handleRemoveSkill = (skill) => {
    setFormData((prev) => ({ ...prev, skills: prev.skills.filter((s) => s !== skill) }));
  };

  if (submitted) return <h2 style={{ textAlign: "center" }}>✅ Submitted Successfully!</h2>;

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "20px" }}>
        {steps.map((step, i) => (
          <div key={i} style={{ padding: "6px 12px", borderRadius: "20px", background: activeStep === i ? "#333" : "#eee", color: activeStep === i ? "#fff" : "#333", fontSize: "12px" }}>
            {i + 1}. {step}
          </div>
        ))}
      </div>

      {activeStep === 0 && (
        <div>
          <div style={{ marginBottom: "10px" }}>
            <label htmlFor="fullName">Full Name:</label>
            <input id="fullName" type="text" name="fullName" value={formData.fullName} onChange={handleDataChange} style={{ display: "block", width: "100%", padding: "8px", marginTop: "4px" }} />
            {errors.fullName && <p style={{ color: "red" }}>{errors.fullName}</p>}
          </div>
          <div style={{ marginBottom: "10px" }}>
            <label htmlFor="email">Email:</label>
            <input id="email" type="email" name="email" value={formData.email} onChange={handleDataChange} style={{ display: "block", width: "100%", padding: "8px", marginTop: "4px" }} />
            {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
          </div>
          <div style={{ marginBottom: "10px" }}>
            <label htmlFor="phoneNumber">Phone Number:</label>
            <input id="phoneNumber" type="tel" name="phoneNumber" maxLength={10} value={formData.phoneNumber} onChange={handleDataChange} style={{ display: "block", width: "100%", padding: "8px", marginTop: "4px" }} />
            {errors.phoneNumber && <p style={{ color: "red" }}>{errors.phoneNumber}</p>}
          </div>
        </div>
      )}

      {activeStep === 1 && (
        <div>
          <div style={{ marginBottom: "10px" }}>
            <label htmlFor="jobTitle">Job Title:</label>
            <input id="jobTitle" type="text" name="jobTitle" value={formData.jobTitle} onChange={handleDataChange} style={{ display: "block", width: "100%", padding: "8px", marginTop: "4px" }} />
            {errors.jobTitle && <p style={{ color: "red" }}>{errors.jobTitle}</p>}
          </div>
          <div style={{ marginBottom: "10px" }}>
            <label htmlFor="company">Company:</label>
            <input id="company" type="text" name="company" value={formData.company} onChange={handleDataChange} style={{ display: "block", width: "100%", padding: "8px", marginTop: "4px" }} />
            {errors.company && <p style={{ color: "red" }}>{errors.company}</p>}
          </div>
          <div style={{ marginBottom: "10px" }}>
            <label htmlFor="yearsOfExp">Years of Experience:</label>
            <select id="yearsOfExp" name="yearsOfExp" value={formData.yearsOfExp} onChange={handleDataChange} style={{ display: "block", width: "100%", padding: "8px", marginTop: "4px" }}>
              <option value="">Select</option>
              <option value="0-1">0-1</option>
              <option value="1-3">1-3</option>
              <option value="3-5">3-5</option>
              <option value="5+">5+</option>
            </select>
            {errors.yearsOfExp && <p style={{ color: "red" }}>{errors.yearsOfExp}</p>}
          </div>
        </div>
      )}

      {activeStep === 2 && (
        <div>
          <p>Type and press Enter to add skills</p>
          <input type="text" placeholder="Add skill..." onKeyDown={handleAddSkill} style={{ padding: "8px", width: "100%" }} />
          {errors.skills && <p style={{ color: "red" }}>{errors.skills}</p>}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "10px" }}>
            {formData.skills.map((skill) => (
              <span key={skill} style={{ background: "#333", color: "#fff", padding: "4px 10px", borderRadius: "20px" }}>
                {skill} <span onClick={() => handleRemoveSkill(skill)} style={{ cursor: "pointer", marginLeft: "6px" }}>×</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {activeStep === 3 && (
        <div>
          <h3>Review</h3>
          {Object.entries(formData).map(([key, value]) => (
            <div key={key} style={{ marginBottom: "8px" }}>
              <strong>{key}:</strong> {Array.isArray(value) ? value.join(", ") : value}
            </div>
          ))}
        </div>
      )}

      <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
        {activeStep > 0 && <button onClick={handlePrev}>← Prev</button>}
        {activeStep < steps.length - 1 && <button onClick={handleNext}>Next →</button>}
        {activeStep === steps.length - 1 && <button onClick={handleSubmit}>Submit ✅</button>}
      </div>
    </div>
  );
};
