import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import EditUser from "./Edituser";
import "./form/Userlist.css";

const Userlist = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchUsers = async () => {
        try {
            setLoading(true);

            const { data } = await axios.get(
                "http://localhost:8080/api/users"
            );

            setUsers(data);
        } catch (error) {
            console.error(error);
            toast.error(
                error.response?.data?.message || "Failed to fetch users"
            );
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmDelete) return;

        try {
            await axios.delete(
                `http://localhost:8080/api/users/${id}`
            );

            toast.success("User Deleted Successfully");
            fetchUsers();
        } catch (error) {
            console.error(error);
            toast.error(
                error.response?.data?.message || "Error deleting user"
            );
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    if (loading) {
        return (
            <div className="user-list-container">
                <h2>Loading Users...</h2>
            </div>
        );
    }

    return (
        <div className="user-list-container">
            <h2 className="user-list-title">User List</h2>

            {users.length === 0 ? (
                <h3 className="no-users-text">No Users Found</h3>
            ) : (
                users.map((user) => (
                    <div key={user._id} className="user-card">
                        <h3>{user.username}</h3>

                        <p>
                            <strong>Email:</strong> {user.email}
                        </p>

                        <p>
                            <strong>Terms Accepted:</strong>{" "}
                            {user.agreeTerms ? "Yes" : "No"}
                        </p>

                        <div className="button-group">
                            <EditUser
                                user={user}
                                fetchUsers={fetchUsers}
                            />

                            <button
                                className="delete-btn"
                                onClick={() =>
                                    handleDelete(user._id)
                                }
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default Userlist;