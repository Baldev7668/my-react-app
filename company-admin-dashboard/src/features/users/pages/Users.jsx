
import { useState } from "react";
import styles from "./Users.module.css";
import Modal from "../../../components/ui/Modal";

// Abhi ke dummy users
const initialUsers = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@company.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "priya@company.com",
    role: "Manager",
    status: "Active",
  },
  {
    id: 3,
    name: "Amit Kumar",
    email: "amit@company.com",
    role: "Employee",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Neha Singh",
    email: "neha@company.com",
    role: "Employee",
    status: "Active",
  },
  {
    id: 5,
    name: "Rohit Gupta",
    email: "rohit@company.com",
    role: "Manager",
    status: "Active",
  },
];

function Users() {
  // Users ki list ko state mein rakh rahe hain
  const [users, setUsers] = useState(initialUsers);

  // Search input ki value
  const [search, setSearch] = useState("");

  // Modal open ya close karne ke liye
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Check karega ki hum naya user add kar rahe hain ya existing user edit
  const [editingUserId, setEditingUserId] = useState(null);

  const [errors, setErrors] = useState({});

  // Form ka data ek object mein store hoga
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Employee",
  });

  // Search ke according users filter karna
  const filteredUsers = users.filter((user) => {
    return (
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
    );
  });

  // Active users ki counting
  const activeUsers = users.filter(
    (user) => user.status === "Active"
  ).length;

  // Inactive users ki counting
  const inactiveUsers = users.filter(
    (user) => user.status === "Inactive"
  ).length;

  // Input change hone par form data update karna
  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Form ki saari fields validate karne ke liye
const validateForm = () => {
  const newErrors = {};

  // Name validation
  if (!formData.name.trim()) {
    newErrors.name = "Full name is required";
  } else if (formData.name.trim().length < 3) {
    newErrors.name = "Name must be at least 3 characters";
  }

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!formData.email.trim()) {
    newErrors.email = "Email address is required";
  } else if (!emailPattern.test(formData.email.trim())) {
    newErrors.email = "Please enter a valid email address";
  }

  // Role validation
  if (!formData.role) {
    newErrors.role = "Please select a role";
  }

  // Errors ko state mein save karo
  setErrors(newErrors);

  // Agar koi error nahi hai to true return hoga
  return Object.keys(newErrors).length === 0;
};
  
 // Form submit hone par user add ya update karna
const handleSubmit = (event) => {
  // Browser ka default page reload rokna
  event.preventDefault();

  // Pehle form validate karo
if (!validateForm()) {
  return;
}

  // Form ka data prepare karna
  const userData = {
    name: formData.name.trim(),
    email: formData.email.trim(),
    role: formData.role,
  };

  // Agar editingUserId available hai to existing user update hoga
  if (editingUserId !== null) {
    setUsers((previousUsers) =>
      previousUsers.map((user) =>
        user.id === editingUserId
          ? { ...user, ...userData }
          : user
      )
    );
  } else {
    // Otherwise naya user create hoga
    const newUser = {
      id: Date.now(),
      ...userData,
      status: "Active",
    };

    setUsers((previousUsers) => [
      ...previousUsers,
      newUser,
    ]);
  }

  // Form reset karna
  setFormData({
    name: "",
    email: "",
    role: "Employee",
  });

  // Editing mode reset karna
  setEditingUserId(null);

  // Modal close karna
  setIsModalOpen(false);
};

// Naya user add karne ke liye modal open karna
const openModal = () => {
  // Editing mode ko reset karna
  setEditingUserId(null);

  // Form ko empty karna
  setFormData({
    name: "",
    email: "",
    role: "Employee",
  });

  // Modal open karna
  setIsModalOpen(true);
};

// Existing user ko edit karne ke liye
const handleEdit = (user) => {
  // Batana ki kis user ko edit kar rahe hain
  setEditingUserId(user.id);

  // Existing user ka data form mein bharna
  setFormData({
    name: user.name,
    email: user.email,
    role: user.role,
  });

  // Modal open karna
  setIsModalOpen(true);
};

// User ko delete karne ke liye
const handleDelete = (userId) => {
  // Delete karne se pehle confirmation lena
  const isConfirmed = window.confirm(
    "Are you sure you want to delete this user?"
  );

  // Agar admin confirm kare tabhi delete karna
  if (isConfirmed) {
    setUsers((previousUsers) =>
      previousUsers.filter((user) => user.id !== userId) //user.id !== userId Iska matlab hai jis user ki ID delete karni hai, usko chhodkar baaki sab users ki list mein rakho.
    );
  }
};

  // Modal close karne ke liye
  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className={styles.usersPage}>
      {/* Page heading */}
      <div className={styles.pageHeader}>
        <div>
          <h1>Users Management</h1>
          <p>Manage your company users and their access.</p>
        </div>

        {/* Click karne par modal open hoga */}
        <button
          className={styles.addButton}
          onClick={openModal}
        >
          + Add User
        </button>
      </div>

      {/* Statistics cards */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <p>Total Users</p>
          <h2>{users.length}</h2>
        </div>

        <div className={styles.statCard}>
          <p>Active Users</p>
          <h2>{activeUsers}</h2>
        </div>

        <div className={styles.statCard}>
          <p>Inactive Users</p>
          <h2>{inactiveUsers}</h2>
        </div>
      </div>

      {/* Users table */}
      <div className={styles.tableContainer}>
        <div className={styles.tableHeader}>
          <h2>All Users</h2>

          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.usersTable}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>

                  <td>
                    <span
                      className={
                        user.status === "Active"
                          ? styles.active
                          : styles.inactive
                      }
                    >
                      {user.status}
                    </span>
                  </td>

                  <td>
                {/* Existing user ko edit karne ka button */}
                  <button
                      className={styles.editButton}
                      onClick={() => handleEdit(user)}
                  >
                    Edit
                  </button>

                {/* User ko delete karne ka button */}
                  <button
                      className={styles.deleteButton}
                      onClick={() => handleDelete(user.id)}
                      >
                        Delete
                  </button>
                </td>
                  
                      
                    
                  
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="5" className={styles.noResults}>
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal sirf tab dikhega jab isModalOpen true hoga */}
     <Modal
  isOpen={isModalOpen}
  onClose={closeModal}
  title={editingUserId !== null ? "Edit User" : "Add New User"}
  height="470px"
>
  {/* User form */}
  <form onSubmit={handleSubmit} noValidate>

    {/* Full Name */}
    <div className={styles.formGroup}>
      <label>Full Name</label>

    <input
    type="text"
    name="name"
    placeholder="Enter full name"
    value={formData.name}
    onChange={(e) => {
      handleInputChange(e);
      setErrors((prev) => ({ ...prev, name: "" }));
    }}
    className={errors.name ? styles.inputError : ""}
  />

  {errors.name && (
    <p className={styles.errorText}>{errors.name}</p>
  )}
    </div>

    {/* Email Address */}
    <div className={styles.formGroup}>
      <label>Email Address</label>
  <input
    type="email"
    name="email"
    placeholder="Enter email address"
    value={formData.email}
    onChange={(e) => {
      handleInputChange(e);
      setErrors((prev) => ({ ...prev, email: "" }));
    }}
    className={errors.email ? styles.inputError : ""}
  />

  {errors.email && (
    <p className={styles.errorText}>{errors.email}</p>
  )}
    </div>


    {/* Role */}
    <div className={styles.formGroup}>
      <label>Role</label>

  <select
    name="role"
    value={formData.role}
    onChange={(e) => {
      handleInputChange(e);
      setErrors((prev) => ({ ...prev, role: "" }));
    }}
    className={errors.role ? styles.inputError : ""}
  >
    <option value="">Select Role</option>
    <option value="Admin">Admin</option>
    <option value="Manager">Manager</option>
    <option value="Employee">Employee</option>
  </select>

  {errors.role && (
    <p className={styles.errorText}>{errors.role}</p>
  )}
    </div>

    {/* Form buttons */}
    <div className={styles.modalActions}>
      <button
        type="button"
        className={styles.cancelButton}
        onClick={closeModal}
      >
        Cancel
      </button>

      <button
        type="submit"
        className={styles.saveButton}
      >
        {editingUserId !== null ? "Update User" : "Save User"}
      </button>
    </div>

  </form>
</Modal>
    </div>
  );
}

export default Users;
