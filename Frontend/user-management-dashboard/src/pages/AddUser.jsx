import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddUser() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    const submit = async () => {
        if (!name || !email) return alert("Required fields missing");

        await fetch("http://localhost:5000/api/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email })
        });

        navigate("/");
    };

    return (
        <div className="container">
            <h2>Add User</h2>
            <input placeholder="Name" onChange={e => setName(e.target.value)} />
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <button onClick={submit}>Save</button>
        </div>
    );
}

export default AddUser;
