import { Link, useNavigate } from "react-router-dom";

function Sidebar({ role }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="w-64 min-h-screen bg-slate-900 text-white p-5">

      <h1 className="text-2xl font-bold mb-8">
        EMS
      </h1>

      <nav className="flex flex-col gap-4">

        <Link
          to={`/${role.toLowerCase()}/dashboard`}
          className="hover:text-blue-400"
        >
          Dashboard
        </Link>

        <Link
          to={`/${role.toLowerCase()}/employees`}
          className="hover:text-blue-400"
        >
          Employees
        </Link>

        <Link
          to={`/${role.toLowerCase()}/departments`}
          className="hover:text-blue-400"
        >
          Departments
        </Link>

        {role === "Admin" && (
          <Link
            to="/admin/users"
            className="hover:text-blue-400"
          >
            Users
          </Link>
        )}

        {role === "Employee" && (
          <Link
            to="/employee/profile"
            className="hover:text-blue-400"
          >
            My Profile
          </Link>
        )}

        <button
          onClick={handleLogout}
          className="text-left hover:text-red-400 mt-5"
        >
          Logout
        </button>

      </nav>

    </div>
  );
}

export default Sidebar;