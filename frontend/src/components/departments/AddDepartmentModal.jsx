import { useReducer, useState } from "react";
import api from "../../api/axios";

const initialState = {
  departmentName: "",
  description: "",
};

function departmentReducer(state, action) {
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

function AddDepartmentModal({ open, onClose }) {
  const [state, dispatch] = useReducer(
    departmentReducer,
    initialState
  );

  const [loading, setLoading] = useState(false);

  if (!open) return null;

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

      await api.post("/departments", {
        department_name: state.departmentName,
        description: state.description,
      });

      alert("Department added successfully!");

      dispatch({
        type: "RESET",
      });

      onClose();

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.detail || "Failed to add department");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

      <div className="bg-white rounded-xl w-full max-w-lg p-8">

        <h1 className="text-3xl font-bold mb-6">
          Add Department
        </h1>

        <div className="space-y-5">

          <input
            type="text"
            name="departmentName"
            placeholder="Department Name"
            value={state.departmentName}
            onChange={handleChange}
            className="border p-3 rounded w-full"
          />

          <textarea
            rows="4"
            name="description"
            placeholder="Description"
            value={state.description}
            onChange={handleChange}
            className="border p-3 rounded w-full"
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
            {loading ? "Saving..." : "Save Department"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default AddDepartmentModal;