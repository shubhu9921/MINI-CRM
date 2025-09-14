import { useState } from "react";
import { useRouter } from "next/router";
import { apiRequest } from "../utils/api";
import { v4 as uuidv4 } from "uuid";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("rep");
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const user = {
        id: uuidv4(),
        name,
        email,
        password,
        role,
      };

      await apiRequest("/users", {
        method: "POST",
        body: user,
      });

      alert("Registration successful!");
      router.push("/login");
    } catch (err) {
      console.error(err);
      alert(err.message || "Something went wrong");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <form
        onSubmit={handleRegister}
        className="bg-white p-4 rounded shadow"
        style={{ width: "400px" }}
      >
        <h2 className="mb-4 text-center">Register</h2>

        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="mb-4">
          <label className="form-label">Role</label>
          <select
            className="form-select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="rep">Rep</option>
            <option value="manager">Manager</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button className="btn btn-success w-100">Register</button>
      </form>
    </div>
  );
}
