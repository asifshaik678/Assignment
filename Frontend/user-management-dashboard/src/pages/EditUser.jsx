import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function UserList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/api/users")
            .then(res => res.json())
            .then(data => setUsers(data));
    }, []);

    const deleteUser = async (id) => {
        await fetch(`http://localhost:5000/api/users/${id}`, { method: "DELETE" });
        setUsers(users.filter(u => u._id !== id));
    };

    return (
        <div className="container">
            <h2>User Dashboard</h2>
            <Link to="/add">Add User</Link>

            {users.map(user => (
                <div key={user._id} className="card">
                    <p><b>{user.name}</b></p>
                    <p>{user.email}</p>
                    <Link to={`/edit/${user._id}`}>Edit</Link>
                    <button onClick={() => deleteUser(user._id)}>Delete</button>
                </div>
            ))}
        </div>
    );
}

export default UserList;
