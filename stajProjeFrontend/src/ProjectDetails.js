import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function ProjectDetails() {
  const { projectId } = useParams(); // URL'den projectId alır
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const baseURL = "http://localhost:8070";

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [project, setProject] = useState(null); // Proje detayları için

  // Proje ve çalışan verilerini çek
  const fetchProjectData = () => {
    setLoading(true);

    // Proje detaylarını al
    axios
      .get(`${baseURL}/projects/${projectId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setProject(res.data))
      .catch((err) => {
        console.error(err);
        alert("Proje detayları alınamadı");
      });

    // Projeye atanmış çalışanları al
    axios
      .get(`${baseURL}/projects/employeesFromThisProject/${projectId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setEmployees(res.data))
      .catch((err) => {
        console.error(err);
        alert("Projeye atanmış çalışanlar alınamadı");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProjectData();
  }, [projectId, token]);

  // Çalışanı projeden kaldır
  const handleRemoveEmployee = (employeeId) => {
    if (!window.confirm("Bu çalışan projeden çıkarılsın mı?")) return;

    axios
      .delete(`${baseURL}/projects/${projectId}/remove/${employeeId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        alert("Çalışan projeden çıkarıldı");
        fetchProjectData();
      })
      .catch((err) => {
        console.error(err);
        alert("Çalışan projeden çıkarılamadı");
      });
  };

  // Projeyi sil
  const handleDeleteProject = () => {
    if (!window.confirm("Projeyi silmek istediğinize emin misiniz?")) return;

    axios
      .delete(`${baseURL}/projects/${projectId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        alert("Proje silindi");
        navigate("/projects"); // Tüm projeler sayfasına dön
      })
      .catch((err) => {
        console.error(err);
        alert("Proje silinemedi");
      });
  };

  // Projeyi bitir
  const handleCompleteProject = () => {
    axios
      .put(`${baseURL}/projects/${projectId}/complete`, null, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        alert("Proje tamamlandı");
        fetchProjectData();
      })
      .catch((err) => {
        console.error(err);
        alert("Proje tamamlanamadı");
      });
  };

  if (loading) return <p style={{ textAlign: "center", marginTop: "50px" }}>Yükleniyor...</p>;
  if (!project) return <p style={{ textAlign: "center", marginTop: "50px" }}>Proje bulunamadı</p>;

  return (
      <div style={{ maxWidth: "800px", margin: "40px auto", padding: "20px", fontFamily: "'Poppins', sans-serif", background: "#f9f9f9", borderRadius: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "#3399ff",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            padding: "6px 12px",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          ◀ Geri
        </button>

        <h1 style={{ color: "#333", marginBottom: "10px" }}>{project.name}</h1>
        <p><b>Proje ID:</b> {projectId}</p>
        <p><b>Durum:</b> <span style={{ color: project.status === "TAMAMLANDI" ? "green" : "orange" }}>{project.status}</span></p>

        <h3 style={{ marginTop: "20px" }}>Proje Açıklaması</h3>
        <p style={{ background: "#fff", padding: "10px", borderRadius: "6px", border: "1px solid #ddd" }}>
          {project.description || "Açıklama yok"}
        </p>

        <h3 style={{ marginTop: "30px" }}>Projeye Atanan Çalışanlar</h3>
        {employees.length === 0 ? (
          <p>Bu projeye atanmış çalışan yok.</p>
        ) : (
          <ul style={{ listStyle: "none", paddingLeft: 0 }}>
            {employees.map((emp) => (
              <li key={emp.id} style={{ background: "#fff", padding: "10px", borderRadius: "6px", marginBottom: "10px", display: "flex", justifyContent: "space-between", alignItems: "center", border: "1px solid #ddd" }}>
                <span>- {emp.name} (ID: {emp.id})</span>
                {project.status === "DEVAM_EDIYOR" && (
                  <button
                    onClick={() => {
                      if (window.confirm("Bu çalışan projeden çıkarılsın mı?")) {
                        axios
                          .delete(`${baseURL}/projects/${projectId}/remove/${emp.id}`, {
                            headers: { Authorization: `Bearer ${token}` },
                          })
                          .then(() => fetchProjectData())
                          .catch(() => alert("Çalışan projeden çıkarılamadı"));
                      }
                    }}
                    style={{
                      background: "#ff4d4f",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }}
                  >
                    Projeden Kaldır
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  export default ProjectDetails;
