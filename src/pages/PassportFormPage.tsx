import { useState } from "react";
import { useDispatch } from "react-redux";
import { updatePassportForm } from "../features/visa/passportSlice";
import { useNavigate } from "react-router-dom";

function PassportFormPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    passportNumber: "",
    nationality: "",
    passportType: "",
    issueDate: "",
    expiryDate: "",
    placeOfIssue: "",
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
    dispatch(updatePassportForm(formData));
    navigate("/review", { state: { applicationType: "passport" } });
  };

  return (
    <div className="min-h-screen bg-[#f5f0e8] flex items-center justify-center p-6">
      <div className="bg-[#faf7f2] shadow-2xl rounded-3xl w-full max-w-2xl p-10">
        <h1 className="text-4xl font-bold text-center text-indigo-700 mb-2">
          Passport Application Form
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Complete your online passport application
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
              htmlFor="passportType"
              className="block mb-2 font-semibold text-gray-700"
            >
              Passport Type
            </label>
            <select
              id="passportType"
              name="passportType"
              value={formData.passportType}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            >
              <option value="">Select Passport Type</option>
              <option value="Regular">Regular Passport</option>
              <option value="Official">Official Passport</option>
              <option value="Diplomatic">Diplomatic Passport</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="issueDate"
              className="block mb-2 font-semibold text-gray-700"
            >
              Issue Date
            </label>
            <input
              id="issueDate"
              type="date"
              name="issueDate"
              title="Passport issue date"
              value={formData.issueDate}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          <div>
            <label
              htmlFor="expiryDate"
              className="block mb-2 font-semibold text-gray-700"
            >
              Expiry Date
            </label>
            <input
              id="expiryDate"
              type="date"
              name="expiryDate"
              title="Passport expiry date"
              value={formData.expiryDate}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          <div>
            <label
              htmlFor="placeOfIssue"
              className="block mb-2 font-semibold text-gray-700"
            >
              Place of Issue
            </label>
            <input
              id="placeOfIssue"
              type="text"
              name="placeOfIssue"
              value={formData.placeOfIssue}
              onChange={handleChange}
              placeholder="Enter place of issue"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-800 text-white font-bold py-4 rounded-xl text-lg"
          >
            Review Application
          </button>
        </form>
      </div>
    </div>
  );
}

export default PassportFormPage;
