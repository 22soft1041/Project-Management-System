import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import {  useNavigate } from "react-router-dom";


function EmployeeProjects() {
  const { employeeId } = useParams();
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:8070/projects/my-projects/${employeeId}`)
      .then((res) => setProjects(res.data))
      .catch((err) => console.error(err));
  }, [employeeId]);

  return (
    <div>
    <button onClick={() => navigate(-1)}>◀ Geri</button>
      <h2>Çalışanın Projeleri (ID: {employeeId})</h2>
      <ul>
        {projects.length > 0 ? (
          projects.map((p) => (
            <li key={p.id}>
              <b>{p.name}</b> - {p.status} <br />
              {p.description}
            </li>
          ))
        ) : (
          <p>Bu çalışana atanmış proje yok.</p>
        )}
      </ul>

    </div>
  );
}

export default EmployeeProjects;
