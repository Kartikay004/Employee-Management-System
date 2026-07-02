import { useEffect, useState } from "react";
import api from "../../api/axios";

import AdminLayout from "../../layouts/AdminLayout";

import StatCard from "../../components/dashboard/StatCard";
import RecentEmployees from "../../components/dashboard/RecentEmployees";
import DepartmentChart from "../../components/dashboard/DepartmentChart";

import {
  FaUsers,
  FaBuilding,
  FaUserShield,
  FaMoneyBillWave,
} from "react-icons/fa";

function Dashboard() {
  const [stats, setStats] = useState({
    total_employees: 0,
    total_departments: 0,
    total_users: 0,
    total_payroll: 0,
  });

  const fetchDashboard = async () => {
    try {
      const response = await api.get("/dashboard/admin");
      setStats(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  return (
    <AdminLayout>
      <h1 className="text-4xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <StatCard
          title="Employees"
          value={stats.total_employees}
          icon={<FaUsers />}
          color="bg-blue-600"
        />

        <StatCard
          title="Departments"
          value={stats.total_departments}
          icon={<FaBuilding />}
          color="bg-green-600"
        />

        <StatCard
          title="Users"
          value={stats.total_users}
          icon={<FaUserShield />}
          color="bg-purple-600"
        />

        <StatCard
          title="Payroll"
          value={`₹${Number(stats.total_payroll).toLocaleString("en-IN")}`}
          icon={<FaMoneyBillWave />}
          color="bg-orange-500"
        />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

  <RecentEmployees />

  <DepartmentChart />

</div>

    </AdminLayout>
  );
}

export default Dashboard;