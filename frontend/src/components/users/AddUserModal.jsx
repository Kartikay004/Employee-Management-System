import { useEffect, useReducer, useState } from "react";
import api from "../../api/axios";

const initialState = {
  employeeId: "",
  username: "",
  email: "",
  password: "",
  role: "Employee",
};

function reducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

function AddUserModal({ open, onClose }) {
  const [state, dispatch] = useReducer(
    reducer,
    initialState
  );

  const [employees, setEmployees] = useState([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      fetchEmployees();
    }
  }, [open]);

  const fetchEmployees = async () => {
    try {
      const response = await api.get("/employees");
      setEmployees(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      await api.post("/users", {
        employee_id: Number(state.employeeId),
        username: state.username,
        email: state.email,
        password: state.password,
        role: state.role,
      });

      alert("User created successfully!");

      dispatch({
        type: "RESET",
      });

      onClose();

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.detail || "Failed to create user");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

      <div className="bg-white rounded-xl w-full max-w-xl p-8">

        <h1 className="text-3xl font-bold mb-6">
          Add User
        </h1>

        <div className="grid grid-cols-2 gap-5">

          <select
            name="employeeId"
            value={state.employeeId}
            onChange={handleChange}
            className="border p-3 rounded"
          >
            <option value="">
              Select Employee
            </option>

            {employees.map((employee) => (
              <option
                key={employee.id}
                value={employee.id}
              >
                {employee.first_name} {employee.last_name}
              </option>
            ))}

          </select>

          <select
            name="role"
            value={state.role}
            onChange={handleChange}
            className="border p-3 rounded"
          >
            <option value="Admin">
              Admin
            </option>

            <option value="Employee">
              Employee
            </option>

          </select>

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={state.username}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={state.email}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={state.password}
            onChange={handleChange}
            className="border p-3 rounded col-span-2"
          />

        </div>

        <div className="flex justify-end gap-3 mt-8">

          <button
            onClick={onClose}
            className="bg-gray-500 text-white px-5 py-2 rounded hover:bg-gray-600"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? "Saving..." : "Save User"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default AddUserModal;