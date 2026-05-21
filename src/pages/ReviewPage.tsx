import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { useNavigate, useLocation } from "react-router-dom";

type ReviewLocationState = {
  applicationType?: "visa" | "passport";
};

function ReviewPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const applicationType =
    (location.state as ReviewLocationState)?.applicationType ?? "passport";

  const visa = useSelector((state: RootState) => state.visa);
  const passport = useSelector((state: RootState) => state.passport);
  const data = applicationType === "visa" ? visa : passport;

  return (
    <div className="min-h-screen bg-[#f5f0e8] flex items-center justify-center">
      <div className="bg-[#faf7f2] p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6">Review Application</h2>

        <p className="mb-3">
          <strong>Name:</strong> {data.fullName}
        </p>
        <p className="mb-3">
          <strong>Passport:</strong> {data.passportNumber}
        </p>
        <p className="mb-3">
          <strong>Nationality:</strong> {data.nationality}
        </p>

        {applicationType === "visa" ? (
          <p className="mb-6">
            <strong>Visa Type:</strong> {visa.visaType}
          </p>
        ) : (
          <>
            <p className="mb-3">
              <strong>Passport Type:</strong> {passport.passportType}
            </p>
            <p className="mb-3">
              <strong>Issue Date:</strong> {passport.issueDate}
            </p>
            <p className="mb-3">
              <strong>Expiry Date:</strong> {passport.expiryDate}
            </p>
            <p className="mb-6">
              <strong>Place of Issue:</strong> {passport.placeOfIssue}
            </p>
          </>
        )}

        <button
          onClick={() => navigate("/success")}
          className="bg-green-600 hover:bg-green-700 text-white w-full py-3 rounded-lg"
        >
          Submit Application
        </button>
      </div>
    </div>
  );
}

export default ReviewPage;
