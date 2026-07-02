import { useEffect, useState } from "react";
import api from "../../api/axios";

import AdminLayout from "../../layouts/AdminLayout";


import SearchBar from "../../components/users/SearchBar";
import UserTable from "../../components/users/UserTable";

import AddUserModal from "../../components/users/AddUserModal";
 import EditUserModal from "../../components/users/EditUserModal";
import DeleteUserModal from "../../components/users/DeleteUserModal";

function Users() {
  const [users, setUsers] = useState([]);

  const [showModal, setShowModal] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const response = await api.get("/users");
      setUsers(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleEdit = (user) => {
    setSelectedUser(user);
    setShowEditModal(true);
  };

  const handleDelete = (user) => {
    setSelectedUser(user);
    setShowDeleteModal(true);
  };

  return (
    <AdminLayout>

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Users
        </h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
        >
          + Add User
        </button>

      </div>

      <SearchBar />

      <UserTable
        users={users}
        onEdit={handleEdit}
        onDelete={handleDelete} 
      />
      <AddUserModal
        open={showModal}
        onClose={() => {
          setShowModal(false);
          fetchUsers();
        }}
      /> 
      <EditUserModal
  open={showEditModal}
  onClose={() => setShowEditModal(false)}
  user={selectedUser}
  fetchUsers={fetchUsers}
/>
<DeleteUserModal
  open={showDeleteModal}
  onClose={() => setShowDeleteModal(false)}
  user={selectedUser}
  fetchUsers={fetchUsers}
/>

   

    </AdminLayout> 
  );   

}

export default Users;