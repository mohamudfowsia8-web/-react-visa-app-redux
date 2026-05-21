import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateVisaForm } from "../features/visa/visaSlice";
import { useNavigate } from "react-router-dom";

function VisaFormPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    passportNumber: "",
    nationality: "",
    visaType: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(updateVisaForm(formData));
    navigate("/review", { state: { applicationType: "visa" } });
  };

  return (
    <div className="min-h-screen bg-[#f5f0e8] flex items-center justify-center p-6">
      <div className="bg-[#faf7f2] shadow-2xl rounded-3xl w-full max-w-2xl p-10">
        <h1 className="text-4xl font-bold text-center text-indigo-700 mb-2">
          Visa Application Form
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Complete your online visa application
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="fullName"
              className="block mb-2 font-semibold text-gray-700"
            >
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          <div>
            <label
              htmlFor="passportNumber"
              className="block mb-2 font-semibold text-gray-700"
            >
              Passport Number
            </label>
            <input
              id="passportNumber"
              type="text"
              name="passportNumber"
              value={formData.passportNumber}
              onChange={handleChange}
              placeholder="Enter passport number"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          <div>
            <label
              htmlFor="nationality"
              className="block mb-2 font-semibold text-gray-700"
            >
              Nationality
            </label>
            <input
              id="nationality"
              type="text"
              name="nationality"
              value={formData.nationality}
              onChange={handleChange}
              placeholder="Enter nationality"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          <div>
            <label
              htmlFor="visaType"
              className="block mb-2 font-semibold text-gray-700"
            >
              Visa Type
            </label>
            <select
              id="visaType"
              name="visaType"
              title="Select visa type"
              value={formData.visaType}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            >
              <option value="">Select Visa Type</option>
              <option value="Tourist">Tourist Visa</option>
              <option value="Student">Student Visa</option>
              <option value="Work">Work Visa</option>
              <option value="Business">Business Visa</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 transition-all text-white font-bold py-4 rounded-xl text-lg"
          >
            Review Application
          </button>
        </form>
      </div>
    </div>
  );
}

export default VisaFormPage;
