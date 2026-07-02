function UserTable({
  users,
  onEdit,
  onDelete,
}) {

  return (

    <div className="bg-white rounded-xl shadow overflow-x-auto">

      <table className="w-full">

        <thead className="bg-gray-100">

          <tr>

            <th className="p-4 text-left">
              Employee ID
            </th>

            <th className="p-4 text-left">
              Username
            </th>

            <th className="p-4 text-left">
              Email
            </th>

            <th className="p-4 text-left">
              Role
            </th>

            <th className="p-4 text-center">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {users.map((user) => (

            <tr
              key={user.id}
              className="border-b hover:bg-gray-50"
            >

              <td className="p-4">
                {user.employee_id}
              </td>

              <td>
                {user.username}
              </td>

              <td>
                {user.email}
              </td>

              <td>
                {user.role}
              </td>

              <td className="text-center">

                <button
                  onClick={() => onEdit(user)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded mr-2 hover:bg-yellow-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => onDelete(user)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default UserTable;