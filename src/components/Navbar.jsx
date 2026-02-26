import { useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";

function Navbar() {
  const { appName } = useContext(AppContext);

  return (
    <header className="bg-indigo-100 text-indigo-900">
      <h1 className="text-2xl font-bold px-6 py-4 flex justify-center">
        {appName}
      </h1>

      <nav>
        <ul className="flex gap-8 justify-center pb-4">
          <li>
            <Link to="/employee" className="hover:text-indigo-700">
              Add Employee
            </Link>
          </li>

          <li>
            <Link to="/vehicle" className="hover:text-indigo-700">
              Add Vehicle
            </Link>
          </li>

          <li>
            <Link to="/feedback" className="hover:text-indigo-700">
              Give Feedback
            </Link>
          </li>

          <li>
            <Link to="/pricing" className="hover:text-indigo-700">
              Pricing
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
