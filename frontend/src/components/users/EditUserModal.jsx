import { useReducer, useEffect, useState } from "react";
import api from "../../api/axios";

const initialState = {
  username: "",
  email: "",
  role: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_USER":
      return {
        username: action.payload.username,
        email: action.payload.email,
        role: action.payload.role,
      };

    case "UPDATE_FIELD":
      return {
        ...state,
        [action.field]: action.value,
      };

    default:
      return state;
  }
}

function EditUserModal({
  open,
  onClose,
  user,
  fetchUsers,
}) {
  const [state, dispatch] = useReducer(
    reducer,
    initialState
  );

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      dispatch({
        type: "SET_USER",
        payload: user,
      });
    }
  }, [user]);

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

      await api.put(`/users/${user.id}`, {
        username: state.username,
        email: state.email,
        role: state.role,
      });

      await fetchUsers();

      onClose();

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

      <div className="bg-white rounded-xl p-8 w-full max-w-xl">

        <h2 className="text-3xl font-bold mb-6">
          Edit User
        </h2>

        <div className="space-y-5">

          <input
            type="text"
            name="username"
            value={state.username}
            onChange={handleChange}
            placeholder="Username"
            className="w-full border p-3 rounded"
          />

          <input
            type="email"
            name="email"
            value={state.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full border p-3 rounded"
          />

          <select
            name="role"
            value={state.role}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          >
            <option value="Admin">Admin</option>
            <option value="Employee">Employee</option>
          </select>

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
            {loading ? "Saving..." : "Save"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default EditUserModal;