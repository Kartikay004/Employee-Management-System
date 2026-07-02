import { useEffect, useState } from "react";
import api from "../../api/axios";

import AdminLayout from "../../layouts/AdminLayout";

import SearchBar from "../../components/departments/SearchBar";
import DepartmentTable from "../../components/departments/DepartmentTable";

import AddDepartmentModal from "../../components/departments/AddDepartmentModal";

import EditDepartmentModal from "../../components/departments/EditDepartmentModal";
import DeleteDepartmentModal from "../../components/departments/DeleteDepartmentModal";

function Departments() {

  const [departments, setDepartments] = useState([]);

  const [showModal, setShowModal] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [selectedDepartment, setSelectedDepartment] = useState(null);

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

  const handleEdit = (department) => {
    setSelectedDepartment(department);
    setShowEditModal(true);
  };

  const handleDelete = (department) => {
    setSelectedDepartment(department);
    setShowDeleteModal(true);
  };

  return (

    <AdminLayout>

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Departments
        </h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
        >
          + Add Department
        </button>

      </div>

      <SearchBar />

      <DepartmentTable
        departments={departments}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
       
      <AddDepartmentModal
  open={showModal}
  onClose={() => {
    setShowModal(false);
    fetchDepartments();
  }}
  />
  < EditDepartmentModal
  open={showEditModal}
  onClose={() => setShowEditModal(false)}
  department={selectedDepartment}
  fetchDepartments={fetchDepartments}
/>

<DeleteDepartmentModal
  open={showDeleteModal}
  onClose={() => setShowDeleteModal(false)}
  department={selectedDepartment}
  fetchDepartments={fetchDepartments}

/>

    </AdminLayout>

  );
}

export default Departments;