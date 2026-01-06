import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const login = async () => {
        const res = await fetch("http://localhost:5000/api/admin/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        if (!res.ok) return alert("Login failed");

        const data = await res.json();
        localStorage.setItem("token", data.token);
        navigate("/admin/upload");
    };

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="bg-gray-900 p-6 rounded-xl w-full max-w-sm space-y-4">
                <h1 className="text-2xl font-bold">Admin Login</h1>

                <input
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 bg-black border border-gray-700 rounded"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-3 bg-black border border-gray-700 rounded"
                />

                <button
                    onClick={login}
                    className="w-full bg-white text-black py-2 rounded"
                >
                    Login
                </button>
            </div>
        </div>
    );
}
