import { useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import api from "../../api/axios";

function RecentEmployees() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchRecentEmployees();
  }, []);

  const fetchRecentEmployees = async () => {
    try {
      const response = await api.get("/dashboard/recent-employees");
      setEmployees(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getBadgeColor = (department) => {
    switch (department) {
      case "IT":
        return "bg-blue-100 text-blue-700";

      case "HR":
        return "bg-green-100 text-green-700";

      case "Finance":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">
          Recent Employees
        </h2>

        <Link
          to="/admin/employees"
          className="text-blue-600 font-semibold hover:underline"
        >
          View All
        </Link>

      </div>

      <div className="space-y-4">

        {employees.map((employee) => (

          <div
            key={employee.id}
            className="flex justify-between items-center border rounded-xl p-4 hover:shadow-md transition"
          >

            <div className="flex items-center gap-4">

              <FaUserCircle
                size={45}
                className="text-gray-500"
              />

              <div>

                <h3 className="font-semibold text-lg">
                  {employee.first_name} {employee.last_name}
                </h3>

                <div className="flex gap-2 mt-1">

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getBadgeColor(employee.department_name)}`}
                  >
                    {employee.department_name}
                  </span>

                  <span className="text-gray-500 text-sm">
                    {employee.position}
                  </span>

                </div>

              </div>

            </div>

            <div className="text-right">

              <p className="text-sm text-gray-500">
                Joined
              </p>

              <p className="font-medium">
                {employee.hire_date}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default RecentEmployees;