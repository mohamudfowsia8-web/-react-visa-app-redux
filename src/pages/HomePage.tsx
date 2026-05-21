import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
      
      <div className="rounded-xl bg-white p-10 shadow-lg text-center">
        
        <h1 className="mb-8 text-5xl font-bold text-gray-800">
          Visa Application Portal
        </h1>

        <div className="flex flex-col gap-4">
          
          <Link
            to="/visa-form"
            className="rounded bg-blue-600 px-6 py-3 text-lg font-medium text-white hover:bg-blue-700"
          >
            Start Your Application
          </Link>
             <br />
          <Link
        
          to="/passport"
            className="rounded bg-green-600 px-6 py-3 text-lg font-medium text-white hover:bg-green-700"
          >
            Apply Passport
          </Link>

        </div>
      </div>
    </div>
  );
};

export default HomePage;





