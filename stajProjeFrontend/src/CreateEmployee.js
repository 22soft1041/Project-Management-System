import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


function CreateEmployee({ createEmployee }) {
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    email: "",
    role: "EMPLOYEE",
    username: "",
    password: "",
  });

  const [errorMessage, setErrorMessage] = useState(""); // Hata mesajı için

   const navigate = useNavigate();

  const handleSubmit = () => {
    setErrorMessage(""); // Önce eski hatayı temizle

    const passwordRegex = /^(?=.*\d).{8,}$/;
    if (!passwordRegex.test(newEmployee.password)) {
      setErrorMessage("Şifre en az 8 karakter olmalı ve en az bir rakam içermelidir.");
      return;
    }

    createEmployee(newEmployee)
      .then(() => {
        // Başarılı ekleme
        setNewEmployee({
          name: "",
          email: "",
          role: "EMPLOYEE",
          username: "",
          password: "",
        });
        setErrorMessage("");
        alert("Çalışan başarıyla eklendi!");
      })
      .catch((err) => {
        setErrorMessage(err.message); // backend’den gelen hatayı göster
      });
  };

  return (
    <div>
    <button onClick={() => navigate(-1)}>◀ Geri</button>
      <h2>Yeni Çalışan Ekle</h2>
      <input
        placeholder="Ad"
        value={newEmployee.name}
        onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
      />
      <input
        placeholder="Email"
        value={newEmployee.email}
        onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })}
      />
      <div style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
            <label style={{ marginRight: "10px", minWidth: "50px" }}>Role:</label>
            <select
              value={newEmployee.role}
              onChange={(e) => setNewEmployee({ ...newEmployee, role: e.target.value })}
              style={{
                padding: "8px 12px",
                fontSize: "1rem",
                borderRadius: "8px",
                border: "1px solid #ccc",
                outline: "none",
                minWidth: "150px",
              }}
            >
              <option value="ADMIN">Admin</option>
              <option value="EMPLOYEE">Employee</option>
            </select>
          </div>

          <input
            placeholder="Kullanıcı Adı"
            value={newEmployee.username}
            onChange={(e) => setNewEmployee({ ...newEmployee, username: e.target.value })}
          />
          <input
            type="password"
            placeholder="Şifre"
            value={newEmployee.password}
            onChange={(e) => setNewEmployee({ ...newEmployee, password: e.target.value })}
          />
          <br />
          <button onClick={handleSubmit} style={{ marginTop: "10px" }}>Ekle</button>

          {errorMessage && <p style={{ color: "red", marginTop: "10px" }}>{errorMessage}</p>}
        </div>
      );
}

export default CreateEmployee;
