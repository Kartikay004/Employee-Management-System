import { useReducer,useState,useEffect } from "react";
import api from "../../api/axios";

const initialState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  department: "",
  position: "",
  salary: "",
  hireDate: "",
};

function employeeReducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        [action.field]: action.value,
      };
    case "SET_EMPLOYEE":
  return {
    firstName: action.payload.first_name,
    lastName: action.payload.last_name,
    email: action.payload.email,
    phone: action.payload.phone,
    department: action.payload.department_id,
    position: action.payload.position,
    salary: action.payload.salary,
    hireDate: action.payload.hire_date,
  };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

function EditEmployeeModal({
  open,
  onClose,
  employee,
  fetchEmployees,
}) {
  const [state, dispatch] = useReducer(
    employeeReducer,
    initialState
  );
  const [loading, setLoading] = useState(false);
  

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };
  useEffect(() => {

  if (employee) {

    dispatch({
      type: "SET_EMPLOYEE",
      payload: employee,
    });

  }

}, [employee]);
 const handleSubmit = async () => {
  console.log("Button Clicked");
  console.log(state);

  try {
    setLoading(true);

    await api.put(
  `/employees/${employee.id}`,
  {
    first_name: state.firstName,
    last_name: state.lastName,
    email: state.email,
    phone: state.phone,
    department_id: Number(state.department),
    position: state.position,
    salary: Number(state.salary),
    hire_date: state.hireDate,
  }
);
    alert("Employee edited successfully!");
    console.log("Calling onClose");
   await fetchEmployees();

onClose();

    console.log("Success");
    console.log(response.data);

  } catch (error) {

    console.log(error);

    console.log(error.response);

    console.log(error.response?.data);

  } finally {

    setLoading(false);

  }
};

if (!open) return null;

  
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white rounded-xl w-full max-w-2xl p-8">

        <h1 className="text-3xl font-bold mb-6">
  Edit Employee
</h1>

        <div className="grid grid-cols-2 gap-5">

          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={state.firstName}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={state.lastName}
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
            type="text"
            name="phone"
            placeholder="Phone"
            value={state.phone}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <select
    name="department"
    value={state.department}
    onChange={handleChange}
    className="border p-3 rounded"
>

<option value="">
Select Department
</option>

<option value="1">
IT
</option>

<option value="2">
HR
</option>

<option value="3">
Finance
</option>

<option value="5">
Marketing
</option>
<option value="4">
Sales
</option>

</select>

          <input
            type="text"
            name="position"
            placeholder="Position"
            value={state.position}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="number"
            name="salary"
            placeholder="Salary"
            value={state.salary}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="date"
            name="hireDate"
            value={state.hireDate}
            onChange={handleChange}
            className="border p-3 rounded"
          />

        </div>

        {/* Temporary State Preview (Remove Later) */}
 

        <div className="flex justify-end gap-3 mt-8">

     <button
  type="button"
  onClick={() => onClose()}
  className="px-5 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
>
  Cancel
</button>

         <button
  type="button"
  onClick={handleSubmit}
  disabled={loading}
  className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
>
  {loading ? "Saving..." : "Save Employee"}
</button>

        </div>

      </div>
    </div>
  );
}

export default EditEmployeeModal;