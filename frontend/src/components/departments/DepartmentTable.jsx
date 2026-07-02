function DepartmentTable({
  departments,
  onEdit,
  onDelete,
  showActions = true,
}) {

  return (

    <div className="bg-white rounded-xl shadow overflow-x-auto">

      <table className="w-full">

        <thead className="bg-gray-100">

          <tr>

            <th className="p-4 text-left">
              Department Name
            </th>

            <th className="p-4 text-left">
              Description
            </th>

          {showActions && (
  <th className="p-4 text-center">
    Actions
  </th>
)}

          </tr>

        </thead>

        <tbody>

          {departments.map((department) => (

            <tr
              key={department.id}
              className="border-b hover:bg-gray-50"
            >

              <td className="p-4">
                {department.department_name}
              </td>

              <td>
                {department.description}
              </td>

             {showActions && (
  <td className="text-center">

    <button
      onClick={() => onEdit(department)}
      className="bg-yellow-500 text-white px-3 py-1 rounded mr-2 hover:bg-yellow-600"
    >
      Edit
    </button>

    <button
      onClick={() => onDelete(department)}
      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
    >
      Delete
    </button>

  </td>
)}

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default DepartmentTable;