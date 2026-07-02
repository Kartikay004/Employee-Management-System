import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import EmployeeLayout from "../../layouts/EmployeeLayout";
import api from "../../api/axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
function Profile() {
  const { user } = useContext(AuthContext);

  const [profile, setProfile] = useState({
    first_name: "",
    last_name: "",
    username: "",
    email: "",
    phone: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
const [showNewPassword, setShowNewPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const fetchProfile = async () => {
    try {
      const response = await api.get(
        `/employees/${user.employeeId}`
      );

      setProfile({
        first_name: response.data.first_name,
        last_name: response.data.last_name,
        username: user.username,
        email: response.data.email,
        phone: response.data.phone,
      });

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const updateProfile = async () => {

    try {

      // Backend pending

      
      await api.put(
        `/employees/profile/${user.employeeId}`,
        {
          email: profile.email,
          phone: profile.phone,
        }
      );
      

      alert("Backend API Pending");

    } catch (error) {
      console.log(error);
    }

  };

  const resetPassword = async () => {

  if (
    passwordData.newPassword !==
    passwordData.confirmPassword
  ) {
    alert("Passwords do not match");
    return;
  }

  try {

    const response = await api.put(
      "/users/reset-password",
      {
        current_password:
          passwordData.currentPassword,

        new_password:
          passwordData.newPassword,
      }
    );

    alert(response.data.message);

    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

  } catch (error) {

     console.log(error.response);

  console.log(error.response?.data);


  }

};

  return (
    <EmployeeLayout>

      <h1 className="text-4xl font-bold mb-8">
        My Profile
      </h1>

      <div className="bg-white rounded-xl shadow p-8">

        <div className="grid grid-cols-2 gap-5">

          <input
            value={profile.first_name}
            disabled
            className="border p-3 rounded bg-gray-100"
          />

          <input
            value={profile.last_name}
            disabled
            className="border p-3 rounded bg-gray-100"
          />

          <input
            value={profile.username}
            disabled
            className="border p-3 rounded bg-gray-100"
          />

          <input
            name="email"
            value={profile.email}
            onChange={handleProfileChange}
            className="border p-3 rounded"
          />

          <input
            name="phone"
            value={profile.phone}
            onChange={handleProfileChange}
            className="border p-3 rounded"
          />

        </div>

        <button
          onClick={updateProfile}
          className="mt-6 bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
        >
          Update Profile
        </button>

      </div>

      <div className="bg-white rounded-xl shadow p-8 mt-8">

        <h2 className="text-2xl font-bold mb-5">
          Reset Password
        </h2>

        <div className="grid gap-5">

          <input
            type="password"
            name="currentPassword"
            placeholder="Current Password"
            value={passwordData.currentPassword}
            onChange={handlePasswordChange}
            className="border p-3 rounded"
          />

          <input
            type="password"
            name="newPassword"
            placeholder="New Password"
            value={passwordData.newPassword}
            onChange={handlePasswordChange}
            className="border p-3 rounded"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={passwordData.confirmPassword}
            onChange={handlePasswordChange}
            className="border p-3 rounded"
          />

        </div>

        <button
          onClick={resetPassword}
          className="mt-6 bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700"
        >
          Reset Password
        </button>

      </div>

    </EmployeeLayout>
  );
}

export default Profile;