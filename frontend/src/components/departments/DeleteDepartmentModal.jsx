import { useState } from "react";
import api from "../../api/axios";

function DeleteDepartmentModal({
  open,
  onClose,
  department,
  fetchDepartments,
}) {

  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleDelete = async () => {

    try {

      setLoading(true);

      await api.delete(
        `/departments/${department.id}`
      );

      alert("Department deleted successfully!");

      await fetchDepartments();

      onClose();

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.detail ||
        "Delete Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

      <div className="bg-white rounded-xl w-full max-w-md p-8">

        <h2 className="text-2xl font-bold mb-4">
          Delete Department
        </h2>

        <p className="mb-6">

          Are you sure you want to delete

          <strong>
            {" "}
            {department?.department_name}
          </strong>

          ?

        </p>

        <div className="flex justify-end gap-3">

          <button
            onClick={onClose}
            className="bg-gray-500 text-white px-5 py-2 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            disabled={loading}
            className="bg-red-600 text-white px-5 py-2 rounded"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>

        </div>

      </div>

    </div>

  );

}

export default DeleteDepartmentModal;