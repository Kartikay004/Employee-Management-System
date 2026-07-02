import { useEffect, useState } from "react";
import api from "../../api/axios";

import AdminLayout from "../../layouts/AdminLayout";
import SearchBar from "../../components/employees/SearchBar";
import EmployeeTable from "../../components/employees/EmployeeTable";
import AddEmployeeModal from "../../components/employees/AddEmployeeModal";
import EditEmployeeModal from "../../components/employees/EditEmployeeModal";
import DeleteEmployeeModal from "../../components/employees/DeleteEmployeeModal";
function Employees() {
  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
 const [showEditModal, setShowEditModal] = useState(false);
const [selectedEmployee, setSelectedEmployee] = useState(null);
const [showDeleteModal, setShowDeleteModal] = useState(false);
  const fetchEmployees = async () => {
    try {
      const response = await api.get("/employees");
      setEmployees(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  const handleEdit = (employee) => {
  setSelectedEmployee(employee);
  setShowEditModal(true);
};
const handleDelete = (employee) => {
  setSelectedEmployee(employee);
  setShowDeleteModal(true);
};

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">
          Employees
        </h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
        >
          + Add Employee
        </button>
      </div>

      <SearchBar />

      <EmployeeTable
  employees={employees}
  onEdit={handleEdit}
  onDelete={handleDelete}
/>
      <AddEmployeeModal
        open={showModal}
        onClose={() => {
          setShowModal(false);
          fetchEmployees();
        }}
      />
      <EditEmployeeModal
  open={showEditModal}
  onClose={() => setShowEditModal(false)}
  employee={selectedEmployee}
  fetchEmployees={fetchEmployees}
/>
<DeleteEmployeeModal
  open={showDeleteModal}
  onClose={() => setShowDeleteModal(false)}
  employee={selectedEmployee}
  fetchEmployees={fetchEmployees}
/>
    </AdminLayout>
  );
}

export default Employees;