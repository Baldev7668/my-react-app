
import { useEffect, useState } from "react";

import styles from "./Users.module.css";

import Modal from "../../../components/ui/Modal";

import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../../../services/userService";

import useApi from "../../../hooks/useApi";

import { useAuth } from "../../../context/AuthContext";

import {
  PERMISSIONS,
  hasPermission,
} from "../../../constants/permissions";


function Users() {

  // ==============================
  // STATES
  // ==============================

  // API se aane wale users ko store karna
  const [users, setUsers] = useState([]);

  // Search input ki value
  const [search, setSearch] = useState("");

  // Modal open ya close karna
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Existing user edit ho raha hai ya nahi
  const [editingUserId, setEditingUserId] = useState(null);

  // Form validation errors
  const [errors, setErrors] = useState({});


  const { user } = useAuth();

// Check karo user kya-kya kar sakta hai
const canCreateUser = hasPermission(user, PERMISSIONS.USERS_CREATE);
const canEditUser = hasPermission(user, PERMISSIONS.USERS_EDIT);
const canDeleteUser = hasPermission(user, PERMISSIONS.USERS_DELETE);


  // GET API ke liye Custom Hook
  const {
    isLoading: isFetching,
    error: fetchError,
    execute,
  } = useApi();


  // POST, PUT aur DELETE ke liye Custom Hook
  const {
    isLoading: isMutating,
    error: mutationError,
    execute: executeMutation,
  } = useApi();


  // Form ka data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Employee",
  });


  // ==============================
  // GET API
  // ==============================

  useEffect(() => {

    // Users API ko load karne wala function
    const fetchUsers = async () => {

      try {

        // Custom Hook ke through GET API call
        const data = await execute(getUsers);

        // API data ko table ke format mein convert karna
        const formattedUsers = data.map((user) => ({
          id: user.id,
          name: user.name,
          email: user.email,
          role: "Employee",
          status: "Active",
        }));

        // Users state update karna
        setUsers(formattedUsers);

      } catch (error) {

        // Error useApi hook already manage kar raha hai
        console.error("Users fetch failed:", error.message);

      }

    };

    fetchUsers();

  }, [execute]);


  // ==============================
  // SEARCH AND STATISTICS
  // ==============================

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


  // ==============================
  // FORM INPUT HANDLING
  // ==============================

  // Input change hone par form data update karna
  const handleInputChange = (event) => {

    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

  };


  // ==============================
  // FORM VALIDATION
  // ==============================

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


    // Errors ko state mein save karna
    setErrors(newErrors);

    // Koi error nahi hai to true return hoga
    return Object.keys(newErrors).length === 0;

  };


  // ==============================
  // ADD USER + EDIT USER
  // ==============================

  // Form submit hone par user add ya update hoga
  const handleSubmit = async (event) => {

    // Browser ka default page reload rokna
    event.preventDefault();

    // Duplicate submission rokna
    if (isMutating) return;

    // Pehle form validate karna
    if (!validateForm()) {
      return;
    }

    // Form ka data prepare karna
    const userData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      role: formData.role,
    };

    try {

      // EDIT USER - PUT API
      if (editingUserId !== null) {

        // Backend par existing user update karna
        const updatedData = await executeMutation(
          updateUser,
          editingUserId,
          userData
        );

        // React state mein updated user dikhana
        setUsers((previousUsers) =>
          previousUsers.map((user) =>
            user.id === editingUserId
              ? {
                  ...user,
                  ...userData,
                  ...updatedData,
                  status: user.status,
                }
              : user
          )
        );

      } else {

        // ADD USER - POST API

        // Backend ko naya user bhejna
        const newUser = await executeMutation(
          createUser,
          userData
        );

        // API response ko table ke format mein convert karna
        const formattedUser = {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: userData.role,
          status: "Active",
        };

        // Naye user ko React state mein add karna
        setUsers((previousUsers) => [
          ...previousUsers,
          formattedUser,
        ]);

      }


      // Form reset karna
      setFormData({
        name: "",
        email: "",
        role: "Employee",
      });

      // Validation errors clear karna
      setErrors({});

      // Editing mode reset karna
      setEditingUserId(null);

      // Modal close karna
      setIsModalOpen(false);

    } catch (error) {

      // Error useApi hook mein bhi save ho raha hai
      console.error("Save User Error:", error.message);

    }

  };


  // ==============================
  // OPEN ADD USER MODAL
  // ==============================

  const openModal = () => {

    // Editing mode reset karna
    setEditingUserId(null);

    // Form empty karna
    setFormData({
      name: "",
      email: "",
      role: "Employee",
    });

    // Purane validation errors clear karna
    setErrors({});

    // Modal open karna
    setIsModalOpen(true);

  };


  // ==============================
  // EDIT USER
  // ==============================

  const handleEdit = (user) => {

    // Kis user ko edit kar rahe hain
    setEditingUserId(user.id);

    // Existing user ka data form mein bharna
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
    });

    // Purane errors clear karna
    setErrors({});

    // Modal open karna
    setIsModalOpen(true);

  };


  // ==============================
  // DELETE USER
  // ==============================

  const handleDelete = async (userId) => {

    // Duplicate request rokna
    if (isMutating) return;

    // User se confirmation lena
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!isConfirmed) {
      return;
    }

    try {

      // Backend ko DELETE API request bhejna
      await executeMutation(deleteUser, userId);

      // API success hone par React state se user remove karna
      setUsers((previousUsers) =>
        previousUsers.filter((user) => user.id !== userId)
      );

    } catch (error) {

      // Error useApi hook mein save ho raha hai
      console.error("Delete User Error:", error.message);

    }

  };


  // ==============================
  // CLOSE MODAL
  // ==============================

  const closeModal = () => {

    setIsModalOpen(false);

    // Validation errors clear karna
    setErrors({});

  };


  // ==============================
  // JSX - UI
  // ==============================

  return (

    <div className={styles.usersPage}>

      {/* Page heading */}
      <div className={styles.pageHeader}>

        <div>
          <h1>Users Management</h1>
          <p>Manage your company users and their access.</p>
        </div>

        {/* Add User button */}

        {canCreateUser && (
        <button
          className={styles.addButton}
          onClick={openModal}
          disabled={isMutating}
        >
          + Add User
        </button>
        )}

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


      {/* GET API loading message */}
      {isFetching && <p>Loading users...</p>}

      {/* GET API error message */}
      {fetchError && (
        <p className={styles.errorText}>{fetchError}</p>
      )}

      {/* POST, PUT ya DELETE API loading */}
      {isMutating && <p>Saving changes...</p>}

      {/* Mutation API error message */}
      {mutationError && (
        <p className={styles.errorText}>{mutationError}</p>
      )}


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

                    {/* Edit button */}
                    {canEditUser && (
                    <button
                      className={styles.editButton}
                      onClick={() => handleEdit(user)}
                      disabled={isMutating}
                    >
                      Edit
                    </button>
                    )}

                    {/* Delete button */}
                    {canDeleteUser && (
                    <button
                      className={styles.deleteButton}
                      onClick={() => handleDelete(user.id)}
                      disabled={isMutating}
                    >
                      Delete
                    </button>
                    )}

                  </td>

                </tr>

              ))}


              {/* Koi user nahi mila */}
              {!isFetching && filteredUsers.length === 0 && (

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


      {/* Add/Edit User Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={
          editingUserId !== null
            ? "Edit User"
            : "Add New User"
        }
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
              onChange={(event) => {

                handleInputChange(event);

                setErrors((previousErrors) => ({
                  ...previousErrors,
                  name: "",
                }));

              }}
              className={errors.name ? styles.inputError : ""}
            />

            {errors.name && (
              <p className={styles.errorText}>
                {errors.name}
              </p>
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
              onChange={(event) => {

                handleInputChange(event);

                setErrors((previousErrors) => ({
                  ...previousErrors,
                  email: "",
                }));

              }}
              className={errors.email ? styles.inputError : ""}
            />

            {errors.email && (
              <p className={styles.errorText}>
                {errors.email}
              </p>
            )}

          </div>


          {/* Role */}
          <div className={styles.formGroup}>

            <label>Role</label>

            <select
              name="role"
              value={formData.role}
              onChange={(event) => {

                handleInputChange(event);

                setErrors((previousErrors) => ({
                  ...previousErrors,
                  role: "",
                }));

              }}
              className={errors.role ? styles.inputError : ""}
            >

              <option value="">Select Role</option>
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
              <option value="Employee">Employee</option>

            </select>

            {errors.role && (
              <p className={styles.errorText}>
                {errors.role}
              </p>
            )}

          </div>


          {/* Form buttons */}
          <div className={styles.modalActions}>

            {/* Cancel button */}
            <button
              type="button"
              className={styles.cancelButton}
              onClick={closeModal}
              disabled={isMutating}
            >
              Cancel
            </button>


            {/* Submit button */}
            <button
              type="submit"
              className={styles.saveButton}
              disabled={isMutating}
            >
              {isMutating ? "Saving..." : "Save"}
            </button>

          </div>

        </form>

      </Modal>

    </div>

  );

}

export default Users;
