import { useEffect, useState } from "react";
import api from "../../api/axios";

import EmployeeLayout from "../../layouts/EmployeeLayout";
import SearchBar from "../../components/departments/SearchBar";
import DepartmentTable from "../../components/departments/DepartmentTable";

function Departments() {
  const [departments, setDepartments] = useState([]);

  const fetchDepartments = async () => {
    try {
      const response = await api.get("/departments");
      setDepartments(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  return (
    <EmployeeLayout>

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Departments
        </h1>

      </div>

      <SearchBar />

      <DepartmentTable
        departments={departments}
        showActions={false}
      />

    </EmployeeLayout>
  );
}

export default Departments;