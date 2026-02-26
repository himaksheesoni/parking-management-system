import { useState, useEffect, useRef } from "react";

function EmployeeForm() {
  const nameRef = useRef(null);

  const [employee, setEmployee] = useState({
    fullname: "",
    gender: "",
    password: "",
    confirmPassword: "",
    contact: ""
  });

  useEffect(() => {
    nameRef.current.focus();

    // GET
    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then(res => res.json())
      .then(data => console.log("GET Employee:", data));

  }, []);

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // POST
    await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(employee)
    });

    // PUT
    await fetch("https://jsonplaceholder.typicode.com/posts/1", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(employee)
    });

    // PATCH
    await fetch("https://jsonplaceholder.typicode.com/posts/1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullname: employee.fullname })
    });

    console.log("Employee Submitted:", employee);
  };

  return (
    <section className="max-w-md mx-auto mt-10 bg-blue-100 p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-blue-800 mb-6 text-center">
        Add Employee
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        <input
          ref={nameRef}
          type="text"
          name="fullname"
          placeholder="Full Name"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        {/* Radio Buttons */}
        <div className="flex gap-6">
          <label>
            <input
              type="radio"
              name="gender"
              value="male"
              checked={employee.gender === "male"}
              onChange={handleChange}
            /> Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="female"
              checked={employee.gender === "female"}
              onChange={handleChange}
            /> Female
          </label>
        </div>

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="contact"
          placeholder="Contact Number"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <button className="bg-blue-300 py-2 rounded">
          Submit
        </button>

      </form>
    </section>
  );
}

export default EmployeeForm;
