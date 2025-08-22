import React, { useState } from "react";
import { useNavigate } from "react-router-dom";




function ListAll({ projects, employees, deleteProject, deleteEmployee, completeProject }) {
  const navigate = useNavigate();

  const [projectSearch, setProjectSearch] = useState("");
  const [employeeSearch, setEmployeeSearch] = useState("");


  const handleViewProjects = (employeeId) => {
    navigate(`/employee/${employeeId}/projects`);
  };


  const filteredProjects = projects.filter((p) =>
      p.name.toLowerCase().includes(projectSearch.toLowerCase())
    );

    const filteredEmployees = employees.filter((e) =>
      e.name.toLowerCase().includes(employeeSearch.toLowerCase())
    );



return (
  <div style={{ padding: "20px", fontFamily: "'Poppins', sans-serif", background: "#f0f4f8", minHeight: "100vh" }}>
    <button
      onClick={() => navigate(-1)}
      style={{
        background: "#3399ff", color: "#fff", padding: "5px 10px", fontSize: "0.8rem", borderRadius: "5px", border: "none", cursor: "pointer"
      }}
    >
      ◀ Geri
    </button>

    {/* Projeler */}
    <h2 style={{ marginTop: "20px" }}>Tüm Projeler</h2>
    <input
      type="text"
      placeholder="Projede ara..."
      value={projectSearch}
      onChange={(e) => setProjectSearch(e.target.value)}
      style={{
        marginBottom: "15px",
        width: "300px",
        padding: "6px 10px",
        borderRadius: "6px",
        border: "1px solid #ccc",
        fontSize: "0.9rem",
      }}
    />
    <ul style={{ marginBottom: "40px", paddingLeft: "0", listStyle: "none" }}>
      {filteredProjects.map((p) => (
        <li key={p.id} style={{ marginBottom: "15px" }}>
          <b>{p.name}</b> - {p.status} - {p.id} <br />
          <button
            onClick={() => { if(window.confirm("Projeyi silmek istediğinize emin misiniz?")) deleteProject(p.id); }}
            style={{ padding: "3px 6px", fontSize: "0.7rem", marginRight: "5px" }}
          >
            Sil
          </button>
          <button
            onClick={() => completeProject(p.id)}
            disabled={p.status === "TAMAMLANDI"}
            style={{ padding: "3px 6px", fontSize: "0.7rem", marginRight: "5px" }}
          >
            Bitir
          </button>
          <button
            onClick={() => navigate(`/projects/${p.id}`)}
            style={{ padding: "3px 6px", fontSize: "0.7rem" }}
          >
            Detay
          </button>
        </li>
      ))}
    </ul>

    {/* Çalışanlar */}
    <h2>Tüm Çalışanlar</h2>
    <input
      type="text"
      placeholder="Çalışanda ara..."
      value={employeeSearch}
      onChange={(e) => setEmployeeSearch(e.target.value)}
      style={{
        marginBottom: "15px",
        width: "300px",
        padding: "6px 10px",
        borderRadius: "6px",
        border: "1px solid #ccc",
        fontSize: "0.9rem",
      }}
    />
    <ul style={{ paddingLeft: "0", listStyle: "none" }}>
      {filteredEmployees.map((e) => (
        <li key={e.id} style={{ marginBottom: "15px" }}>
          {e.name} (ID: {e.id}) ({e.role}) <br />
          <button
            onClick={() => { if(window.confirm("Çalışanı silmek istediğinize emin misiniz?")) deleteEmployee(e.id); }}
            style={{ padding: "3px 6px", fontSize: "0.7rem", marginRight: "5px" }}
          >
            Sil
          </button>
          <button
            onClick={() => handleViewProjects(e.id)}
            style={{ padding: "3px 6px", fontSize: "0.7rem" }}
          >
            Projeleri Gör
          </button>
        </li>
      ))}
    </ul>
  </div>
);

  }

  export default ListAll;