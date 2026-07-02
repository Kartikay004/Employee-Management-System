import { useEffect, useState } from "react";
import api from "../../api/axios";
function EmployeeTable({
  employees,
  onEdit,
  onDelete,
  showActions = true,
}){
    
  
 

  const fetchEmployees = async () => {
    try {
      const response = await api.get("/employees");
      setEmployees(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  

  return (
    <div className="bg-white rounded-xl shadow overflow-x-auto">
      <table className="w-full">

        <thead className="bg-gray-100">
          <tr>
            <th className="p-4 text-left">Name</th>
            <th className="p-4 text-left">Email</th>
            <th className="p-4 text-left">Department</th>
            <th className="p-4 text-left">Position</th>
            <th className="p-4 text-left">Salary</th>
            <th className="p-4 text-left">Hire Date</th>
         
  {showActions && (
  <td className="text-center">

    <button
      onClick={() => onEdit(employee)}
      className="bg-yellow-500 text-white px-3 py-1 rounded mr-2 hover:bg-yellow-600"
    >
      Edit
    </button>

    <button
      onClick={() => onDelete(employee)}
      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
    >
      Delete
    </button>

  </td>
)}

          </tr>
        </thead>

        <tbody>

          {employees.map((employee) => (
            <tr
              key={employee.id}
              className="border-b hover:bg-gray-50"
            >

              <td className="p-4">
                {employee.first_name} {employee.last_name}
              </td>

              <td>{employee.email}</td>

             <td>{employee.department_name}</td>

              <td>{employee.position}</td>

              <td>₹{employee.salary}</td>

              <td>{employee.hire_date}</td>

              <td className="text-center">

                 <button
                 onClick={() => onEdit(employee)}
    className="bg-yellow-500 text-white px-3 py-1 rounded mr-2 hover:bg-yellow-600"
  >
    Edit
  </button>

                <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  onClick={() => onDelete(employee)}>
                  Delete
                </button>

              </td>

            </tr>
          ))}

        </tbody>

      </table>
    </div>
  );
}

export default EmployeeTable;