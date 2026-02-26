import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import EmployeeForm from "./components/EmployeeForm";
import VehicleForm from "./components/VehicleForm";
import FeedbackForm from "./components/FeedbackForm";
import Pricing from "./components/Pricing";
import Home from "./components/Home";

function App() {
  return (
    <div className="min-h-screen bg-blue-100">
      <Routes>

        {/* sirf HOME PAGE k liye */}
        <Route path="/" element={<Home />} />

        {/* baki k pages p navbar */}
        <Route
          path="/employee"
          element={
            <>
              <Navbar />
              <EmployeeForm />
            </>
          }
        />

        <Route
          path="/vehicle"
          element={
            <>
              <Navbar />
              <VehicleForm />
            </>
          }
        />

        <Route
          path="/feedback"
          element={
            <>
              <Navbar />
              <FeedbackForm />
            </>
          }
        />

        <Route
          path="/pricing"
          element={
            <>
              <Navbar />
              <Pricing />
            </>
          }
        />

      </Routes>
    </div>
  );
}

export default App;
