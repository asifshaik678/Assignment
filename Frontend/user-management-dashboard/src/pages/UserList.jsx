import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditUser() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState({ name: "", email: "" });

    useEffect(() => {
        fetch(`http://localhost:5000/api/users/${id}`)
            .then(res => res.json())
            .then(data => setUser(data));
    }, [id]);

    const update = async () => {
        await fetch(`http://localhost:5000/api/users/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        });
        navigate("/");
    };

    return (
        <div className="container">
            <h2>Edit User</h2>
            <input value={user.name} onChange={e => setUser({ ...user, name: e.target.value })} />
            <input value={user.email} onChange={e => setUser({ ...user, email: e.target.value })} />
            <button onClick={update}>Update</button>
        </div>
    );
}

export default EditUser;
