import { useState, useRef } from "react";

function VehicleForm() {
  const colorRef = useRef(null);
  const [vehicle, setVehicle] = useState({
    type: "",
    pricingPlan: "",
    vehicleNumber: "",
    color: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Selected Vehicle:", vehicle.type);
    console.log("Selected Pricing Plan:", vehicle.pricingPlan);
    // POST
    await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(vehicle)
    });
    // PUT
    await fetch("https://jsonplaceholder.typicode.com/posts/1", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(vehicle)
    });
    // PATCH
    await fetch("https://jsonplaceholder.typicode.com/posts/1", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: vehicle.type })
    });
  };

  return (
    <section className="max-w-md mx-auto mt-10 bg-blue-100 p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-blue-800 mb-6 text-center">
        Add Vehicle
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        {/* VEHICLE DROPDOWN */}
        <input
          type="text"
          placeholder="Vehicle Number"
          value={vehicle.vehicleNumber}
         onChange={(e) =>
          setVehicle({ ...vehicle, vehicleNumber: e.target.value })
          }
          required
          className="w-full border border-blue-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
         {/* Visible Input  */}
        <input
          type="text"
          value={vehicle.color ? vehicle.color : "Select Color"}
          readOnly
          onClick={() => colorRef.current.click()}
          className="w-full border border-blue-200 rounded px-3 py-2 bg-white cursor-pointer"
        />
        {/* Hidden Color Picker */}
        <input
          type="color"
          ref={colorRef}
          value={vehicle.color}
          onChange={(e) =>
            setVehicle({ ...vehicle, color: e.target.value })
          }
          className="hidden"
        />
        <select
          value={vehicle.type}
          onChange={(e) =>
            setVehicle({
              ...vehicle,
              type: e.target.value,
              pricingPlan: "",
            })
          }
          required
          className="w-full border border-blue-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          <option value="">Select Vehicle</option>
          <option value="cycle">Cycle</option>
          <option value="bike">Bike</option>
          <option value="car">Car</option>
        </select>

        {vehicle.type && (
          <div className="flex flex-col gap-2">

            <h4 className="font-semibold text-blue-700">
              Select Pricing Plan
            </h4>

            {vehicle.type === "cycle" && (
              <>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="pricing"
                    value="Cycle - Daily ₹5"
                    checked={vehicle.pricingPlan === "Cycle - Daily ₹5"}
                    onChange={(e) =>
                      setVehicle({ ...vehicle, pricingPlan: e.target.value })
                    }
                  />
                  Daily ₹5
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="pricing"
                    value="Cycle - Monthly ₹100"
                    checked={vehicle.pricingPlan === "Cycle - Monthly ₹100"}
                    onChange={(e) =>
                      setVehicle({ ...vehicle, pricingPlan: e.target.value })
                    }
                  />
                  Monthly ₹100
                </label>
              </>
            )}

            {vehicle.type === "bike" && (
              <>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="pricing"
                    value="Bike - Daily ₹10"
                    checked={vehicle.pricingPlan === "Bike - Daily ₹10"}
                    onChange={(e) =>
                      setVehicle({ ...vehicle, pricingPlan: e.target.value })
                    }
                  />
                  Daily ₹10
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="pricing"
                    value="Bike - Monthly ₹200"
                    checked={vehicle.pricingPlan === "Bike - Monthly ₹200"}
                    onChange={(e) =>
                      setVehicle({ ...vehicle, pricingPlan: e.target.value })
                    }
                  />
                  Monthly ₹200
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="pricing"
                    value="Bike - Yearly ₹2500"
                    checked={vehicle.pricingPlan === "Bike - Yearly ₹2500"}
                    onChange={(e) =>
                      setVehicle({ ...vehicle, pricingPlan: e.target.value })
                    }
                  />
                  Yearly ₹2500
                </label>
              </>
            )}

            {vehicle.type === "car" && (
              <>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="pricing"
                    value="Car - Daily ₹20"
                    checked={vehicle.pricingPlan === "Car - Daily ₹20"}
                    onChange={(e) =>
                      setVehicle({ ...vehicle, pricingPlan: e.target.value })
                    }
                  />
                  Daily ₹20
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="pricing"
                    value="Car - Monthly ₹500"
                    checked={vehicle.pricingPlan === "Car - Monthly ₹500"}
                    onChange={(e) =>
                      setVehicle({ ...vehicle, pricingPlan: e.target.value })
                    }
                  />
                  Monthly ₹500
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="pricing"
                    value="Car - Yearly ₹6000"
                    checked={vehicle.pricingPlan === "Car - Yearly ₹6000"}
                    onChange={(e) =>
                      setVehicle({ ...vehicle, pricingPlan: e.target.value })
                    }
                  />
                  Yearly ₹6000
                </label>
              </>
            )}

          </div>
        )}

        <button
          type="submit"
          className="bg-blue-300 text-blue-900 py-2 rounded hover:bg-blue-400"
        >
          Add Vehicle
        </button>

      </form>
    </section>
  );
}

export default VehicleForm;

