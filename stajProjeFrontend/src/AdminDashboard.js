import React from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate(); //navigate değişkeni ile useNavigate fonksiyonu çağırdı
  //Artık navigate("/...") yazarsak istediğimiz sayfaya gidebiliriz.

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <div style={{display: "flex", gap:"10px"}}>
      <button onClick={() => navigate("/admin/create-project")}>Yeni Proje Oluştur</button>
       <button onClick={() => navigate("/admin/create-employee")}>Yeni Çalışan Ekle</button>
      <button onClick={() => navigate("/admin/assign-employee")}>Projeye Çalışan Ata</button>
      <button onClick={() => navigate("/admin/list-all")}>Tüm Projeler ve Çalışanlar</button>
      </div>
    </div>
  );
}

export default AdminDashboard;


// react-router-dom bir js kütüphanesi, useNavigate bu kütüphanenin bir özelliği
// react router dom sayfalar arası geçiş yapmamızı sağlar.
// useNavigate ise kod ile başka sayfaya yönlendirme yapar tarayıcıda ileri geri gitmek gibi.
// onClick={} -> butona tıklandığında nolcak?
// "/admin/create-project" -> bu gibi sayfaların yolu app.js de belirtiliyor.
//yani tıklandığında kullanıcı /admin/create-project sayfasına yönlendirilecek.
