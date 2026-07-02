import { useEffect, useState } from "react";
import api from "../../api/axios";

import EmployeeLayout from "../../layouts/EmployeeLayout";
import SearchBar from "../../components/employees/SearchBar";
import EmployeeListTable from "../../components/employee/EmployeeListTable";

function Employees() {
  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    try {
      const response = await api.get("/employees");
      setEmployees(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <EmployeeLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">
          Employees
        </h1>
      </div>

      <SearchBar />

      <EmployeeListTable
  employees={employees}
/>
    </EmployeeLayout>
  );
}

export default Employees;