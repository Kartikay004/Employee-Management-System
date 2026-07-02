function EmployeeListTable({ employees }) {
  return (
    <div className="bg-white rounded-xl shadow overflow-x-auto">

      <table className="w-full">

        <thead className="bg-gray-100">

          <tr>
            <th className="p-4 text-left">Name</th>
            <th className="p-4 text-left">Email</th>
            <th className="p-4 text-left">Department</th>
            <th className="p-4 text-left">Position</th>
          </tr>

        </thead>

        <tbody>

          {employees.map((employee) => (

            <tr
              key={employee.id}
              className="border-b hover:bg-gray-50"
            >
              <td className="p-4">
                {employee.first_name} {employee.last_name}
              </td>

              <td>{employee.email}</td>

              <td>{employee.department_name}</td>

              <td>{employee.position}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default EmployeeListTable;