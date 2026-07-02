import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function EmployeeLayout({ children }) {
  return (
    <div className="flex">

      <Sidebar role="Employee" />

      <div className="flex-1">

        <Navbar />

        <div className="p-6">

          {children}

        </div>

      </div>

    </div>
  );
}

export default EmployeeLayout;