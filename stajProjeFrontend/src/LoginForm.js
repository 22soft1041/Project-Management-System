import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8070/auth/login", {
        username,
        password
      });

      const token = res.data.token;
      const decoded = jwtDecode(token);

      // Token içindeki verileri localStorage'a kaydet
      localStorage.setItem("token", token);
      localStorage.setItem("username", decoded.sub);
      localStorage.setItem("role", decoded.role);

      // Role göre yönlendirme
      if (decoded.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/employee");
      }
    } catch (err) {
      console.error(err);
      alert("Giriş başarısız!");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Kullanıcı adı"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Şifre"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Giriş Yap</button>
    </form>
  );
}

export default LoginForm;
