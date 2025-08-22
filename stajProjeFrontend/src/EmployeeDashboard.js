import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EmployeeDashboard() {
  const [projects, setProjects] = useState([]);
  const [filterStatus, setFilterStatus] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");
  const baseURL = "http://localhost:8070";
  const navigate = useNavigate();

  // Projeleri çek
  const fetchProjects = (status) => {
    axios
      .get(`${baseURL}/employees/byUsername/${username}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const employeeId = res.data.id;
        return axios.get(`${baseURL}/projects/my-projects/${employeeId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
      })
      .then((res) => {
        if (status) {
          const filtered = res.data.filter((p) => p.status === status);
          setProjects(filtered);
        } else {
          setProjects(res.data);
        }
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchProjects(filterStatus);
    // eslint-disable-next-line
  }, []);

  // Arama ile filtreleme
  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h1>Employee Dashboard</h1>

      <h2>Projelerim</h2>

      <div style={{ marginBottom: "10px", display: "flex", gap: "60px", marginLeft:"50px" }}>
        <button
          onClick={() => {
            setFilterStatus("DEVAM_EDIYOR");
            fetchProjects("DEVAM_EDIYOR");
          }}
        >
          Devam Eden Projelerim
        </button>
        <button
          onClick={() => {
            setFilterStatus("TAMAMLANDI");
            fetchProjects("TAMAMLANDI");
          }}
        >
          Tamamlanan Projelerim
        </button>
      </div>

      {/* Arama çubuğu */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Proje ismine göre ara..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "5px", width: "300px" }}
        />
      </div>

      <ul>
        {filteredProjects.length > 0 ? (
          filteredProjects.map((p) => (
            <li key={p.id} style={{ marginBottom: "20px" }}>
              <b>📄 {p.name}</b> - {p.status}
              <br />
              <button
                onClick={() => navigate(`/projects/${p.id}`)}
                style={{ marginTop: "10px" }}
              >
                Detay
              </button>
            </li>
          ))
        ) : (
          <p>Projeleriniz bulunamadı.</p>
        )}
      </ul>
    </div>
  );
}

export default EmployeeDashboard;
