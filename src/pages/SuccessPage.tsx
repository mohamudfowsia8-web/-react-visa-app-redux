import { Link } from "react-router-dom";

const SuccessPage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f5f0e8] text-center p-6">
      <h1 className="mb-4 text-4xl font-bold text-gray-800">
        Application Submitted
      </h1>

      <p className="mb-6 text-gray-600">
        Thank you! We will process your application soon.
      </p>

      <Link
        to="/"
        className="rounded bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
      >
        Return Home
      </Link>
    </div>
  );
};

export default SuccessPage;
