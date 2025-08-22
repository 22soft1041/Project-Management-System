import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AccountSettings() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [mode, setMode] = useState(null); // "username" veya "password"
  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");
  const navigate = useNavigate();
  const baseURL = "http://localhost:8070";

  const handleChangePassword = () => {
    if (!currentPassword || !newPassword) return alert("Alanlar boş olamaz");

    // backend'e isteği gönder
    axios
      .put(
        `${baseURL}/employees/change-password`,
        { currentPassword, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => {
        alert("Şifre başarıyla değiştirildi");
        navigate(-1);
      })
      .catch((err) => alert(err.response?.data || "Şifre değiştirilemedi"));
  };

  const handleChangeUsername = () => {
    if (!currentPassword || !newUsername) return alert("Alanlar boş olamaz");

    axios
      .put(
        `${baseURL}/employees/change-username`,
        { currentPassword, newUsername },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => {
        alert("Kullanıcı adı başarıyla değiştirildi");
        navigate(-1);
      })
      .catch((err) => alert(err.response?.data || "Kullanıcı adı değiştirilemedi"));
  };

  return (
    <div>
      <button onClick={() => navigate(-1)}>◀ Geri</button>
      <h1>Hesap Ayarları</h1>

      <button onClick={() => setMode("password")}>Şifre Değiştir</button>
      <button onClick={() => setMode("username")}>Kullanıcı Adı Değiştir</button>

      {mode === "password" && (
        <div>
          <h3>Şifre Değiştir</h3>
          <input
            type="password"
            placeholder="Mevcut Şifreniz"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Yeni Şifre"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <button onClick={handleChangePassword}>Kaydet</button>
        </div>
      )}

      {mode === "username" && (
        <div>
          <h3>Kullanıcı Adı Değiştir</h3>
          <input
            type="password"
            placeholder="Mevcut Şifreniz"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
          <input
            type="text"
            placeholder="Yeni Kullanıcı Adı"
            value={newUsername}
            onChange={(e) => setNewUsername(e.target.value)}
          />
          <button onClick={handleChangeUsername}>Kaydet</button>
        </div>
      )}
    </div>
  );
}

export default AccountSettings;
