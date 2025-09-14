import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { apiRequest } from "../utils/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (token && role) {
      redirectByRole(role);
    }
  }, []);

  const redirectByRole = (role) => {
    if (role === "admin") router.push("/admin");
    else if (role === "manager") router.push("/dashboard");
    else router.push("/leads"); // rep
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Fetch all users from db.json
      const users = await apiRequest("/users");

      // Match email + password
      const user = users.find(
        (u) => u.email === email && u.password === password
      );

      if (!user) {
        alert("Invalid email or password");
        return;
      }

      // Fake token = user id
      localStorage.setItem("token", user.id);
      localStorage.setItem("role", user.role);

      redirectByRole(user.role);
    } catch (err) {
      console.error(err);
      alert(err.message || "Login failed");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <form
        onSubmit={handleLogin}
        className="bg-white p-4 rounded shadow"
        style={{ width: "350px" }}
      >
        <h2 className="mb-4 text-center">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="form-control mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="form-control mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="btn btn-primary w-100" type="submit">
          Login
        </button>

        <div className="mt-3 text-center">
          <small>
            Don’t have an account?{" "}
            <a href="/register" className="text-decoration-none">
              Register here
            </a>
          </small>
        </div>
      </form>
    </div>
  );
}
