import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import EmployeeLayout from "../../layouts/EmployeeLayout";
import api from "../../api/axios";

import {
  FaBuilding,
  FaUserTie,
  FaMoneyBillWave,
  FaCalendarAlt,
} from "react-icons/fa";

function Dashboard() {
  const { user } = useContext(AuthContext);

  const [employee, setEmployee] = useState(null);

  const fetchEmployee = async () => {
    try {
      const response = await api.get(
        `/employees/${user.employeeId}`
      );

      setEmployee(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (user.employeeId) {
      fetchEmployee();
    }
  }, []);

  if (!employee) {
    return (
      <EmployeeLayout>
        <h2 className="text-2xl font-semibold">
          Loading...
        </h2>
      </EmployeeLayout>
    );
  }

  return (
    <EmployeeLayout>

      <h1 className="text-4xl font-bold mb-8">
        Welcome, {user.username} 👋
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="bg-white shadow rounded-xl p-6 flex items-center gap-4">

          <FaBuilding className="text-4xl text-blue-600" />

          <div>

            <p className="text-gray-500">
              Department
            </p>

            <h2 className="text-2xl font-bold">
              {employee.department_name}
            </h2>

          </div>

        </div>

        <div className="bg-white shadow rounded-xl p-6 flex items-center gap-4">

          <FaUserTie className="text-4xl text-green-600" />

          <div>

            <p className="text-gray-500">
              Position
            </p>

            <h2 className="text-2xl font-bold">
              {employee.position}
            </h2>

          </div>

        </div>

        <div className="bg-white shadow rounded-xl p-6 flex items-center gap-4">

          <FaMoneyBillWave className="text-4xl text-orange-500" />

          <div>

            <p className="text-gray-500">
              Salary
            </p>

            <h2 className="text-2xl font-bold">
              ₹{Number(employee.salary).toLocaleString("en-IN")}
            </h2>

          </div>

        </div>

        <div className="bg-white shadow rounded-xl p-6 flex items-center gap-4">

          <FaCalendarAlt className="text-4xl text-purple-600" />

          <div>

            <p className="text-gray-500">
              Hire Date
            </p>

            <h2 className="text-2xl font-bold">
              {employee.hire_date}
            </h2>

          </div>

        </div>

      </div>

      <div className="bg-white shadow rounded-xl p-6 mt-8">

        <h2 className="text-2xl font-bold mb-4">
          Personal Information
        </h2>

        <div className="grid grid-cols-2 gap-5">

          <div>

            <p className="text-gray-500">
              First Name
            </p>

            <h3 className="text-xl font-semibold">
              {employee.first_name}
            </h3>

          </div>

          <div>

            <p className="text-gray-500">
              Last Name
            </p>

            <h3 className="text-xl font-semibold">
              {employee.last_name}
            </h3>

          </div>

          <div>

            <p className="text-gray-500">
              Email
            </p>

            <h3 className="text-xl font-semibold">
              {employee.email}
            </h3>

          </div>

          <div>

            <p className="text-gray-500">
              Phone
            </p>

            <h3 className="text-xl font-semibold">
              {employee.phone}
            </h3>

          </div>

        </div>

      </div>

    </EmployeeLayout>
  );
}

export default Dashboard;