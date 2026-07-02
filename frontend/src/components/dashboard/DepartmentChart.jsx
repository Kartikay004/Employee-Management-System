import { useEffect, useState } from "react";
import api from "../../api/axios";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function DepartmentChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchChart();
  }, []);

  const fetchChart = async () => {
    try {
      const employeeResponse = await api.get("/employees");
      const employees = employeeResponse.data;

      const counts = {};

      employees.forEach((employee) => {
        const department = employee.department_name;

        if (counts[department]) {
          counts[department]++;
        } else {
          counts[department] = 1;
        }
      });

      const chartData = Object.keys(counts).map((department) => ({
        department,
        employees: counts[department],
      }));

      setData(chartData);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">

      <h2 className="text-2xl font-bold mb-5">
        Employee Distribution by Department
      </h2>

      <ResponsiveContainer width="100%" height={490}>

        <BarChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="department" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="employees"
            fill="#2563eb"
            radius={[8, 8, 0, 0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}

export default DepartmentChart;