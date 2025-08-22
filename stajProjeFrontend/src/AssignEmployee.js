import React, { useState } from "react";
import axios from "axios";
import {  useNavigate } from "react-router-dom";


function AssignEmployee({ projects, employees, baseURL, token, fetchProjects }) {
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
    const navigate = useNavigate();


  const handleAssign = () => {
    if (!selectedProjectId || !selectedEmployeeId) {
      alert("Lütfen proje ve çalışan seçin.");
      return;
    }

    axios
      .post(
        `${baseURL}/projects/${selectedProjectId}/assign/${selectedEmployeeId}`,
        null,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => {
        alert("Çalışan projeye atandı");
        fetchProjects(); // projeler listesini güncelle
        setSelectedProjectId("");
        setSelectedEmployeeId("");
      })
      .catch((err) => {
        if (err.response && err.response.data) {
          alert("UYARI: Bu çalışan bu projeye daha önce atanmış...");
        } else {
          alert("Çalışan atama başarısız");
        }
      });
  };

  return (
    <div>
    <button onClick={() => navigate(-1)}>◀ Geri</button>
      <h2>Projeye Çalışan Ata</h2>
      <select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              style={{
                              padding: "8px 12px",
                              fontSize: "1rem",
                              borderRadius: "8px",
                              border: "1px solid #ccc",
                              outline: "none",
                              minWidth: "150px",
                            }}
            >
              <option value="">Projeyi Seç</option>
              {projects
                .filter((p) => p.status !== "TAMAMLANDI") // sadece tamamlanmamış projeler
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.status})
                  </option>
                ))}
            </select>
      <select value={selectedEmployeeId} onChange={(e) => setSelectedEmployeeId(e.target.value)}
      style={{
                      padding: "8px 12px",
                      fontSize: "1rem",
                      borderRadius: "8px",
                      border: "1px solid #ccc",
                      outline: "none",
                      minWidth: "150px",
                    }}
                    >
        <option value="">Çalışanı Seç</option>
        {employees.filter((e) => e.role === "EMPLOYEE").map((e) => (
          <option key={e.id} value={e.id}>{e.name}</option>
        ))}
      </select>
      <button onClick={handleAssign}>Ata</button>
    </div>
  );
}

export default AssignEmployee;
