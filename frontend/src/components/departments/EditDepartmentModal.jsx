import { useReducer, useState, useEffect } from "react";
import api from "../../api/axios";

const initialState = {
  departmentName: "",
  description: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "SET_DEPARTMENT":
      return {
        departmentName: action.payload.department_name,
        description: action.payload.description || "",
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

function EditDepartmentModal({
  open,
  onClose,
  department,
  fetchDepartments,
}) {
  const [state, dispatch] = useReducer(
    reducer,
    initialState
  );

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open && department) {
      dispatch({
        type: "SET_DEPARTMENT",
        payload: department,
      });
    }
  }, [open, department]);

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

      await api.put(
        `/departments/${department.id}`,
        {
          department_name: state.departmentName,
          description: state.description,
        }
      );

      alert("Department updated successfully!");

      await fetchDepartments();

      onClose();

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.detail || "Update Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

      <div className="bg-white rounded-xl w-full max-w-lg p-8">

        <h1 className="text-3xl font-bold mb-6">
          Edit Department
        </h1>

        <div className="space-y-5">

          <input
            type="text"
            name="departmentName"
            value={state.departmentName}
            onChange={handleChange}
            className="border p-3 rounded w-full"
          />

          <textarea
            rows="4"
            name="description"
            value={state.description}
            onChange={handleChange}
            className="border p-3 rounded w-full"
          />

        </div>

        <div className="flex justify-end gap-3 mt-8">

          <button
            onClick={onClose}
            className="bg-gray-500 text-white px-5 py-2 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-blue-600 text-white px-5 py-2 rounded"
          >
            {loading ? "Saving..." : "Update Department"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default EditDepartmentModal;