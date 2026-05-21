import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import VisaFormPage from "./pages/VisaFormPage";
import PassportFormPage from "./pages/PassportFormPage";
import ReviewPage from "./pages/ReviewPage";
import SuccessPage from "./pages/SuccessPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/visa-form"
          element={<VisaFormPage />}
        />

        <Route
          path="/passport"
          element={<PassportFormPage />}
        />

        <Route
          path="/review"
          element={<ReviewPage />}
        />

        <Route
          path="/success"
          element={<SuccessPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;