import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


function CreateProject({ projects, createProject }) {
  const [newProject, setNewProject] = useState({
    name: "",
    description: "",
    status: "YENI",
  });


  const navigate = useNavigate();



  const handleSubmit = () => {
    if (!newProject.name.trim()) {
      alert("Proje adı boş olamaz.");
      return;
    }
    const exists = projects.some(
      (p) => p.name.toLowerCase() === newProject.name.trim().toLowerCase()
    );
    if (exists) {
      alert("Bu isimde bir proje zaten var. Lütfen farklı bir isim girin.");
      return;
    }
    createProject(newProject);
    setNewProject({ name: "", description: "", status: "YENI" });
  };

  return (
    <div>
    <button onClick={() => navigate(-1)}>◀ Geri</button>
      <h2>Yeni Proje Oluştur</h2>
      <input
        placeholder="Proje Adı"
        value={newProject.name}
        onChange={(e) =>
          setNewProject({ ...newProject, name: e.target.value })
        }
      />
      <input
        placeholder="Açıklama"
        value={newProject.description}
        onChange={(e) =>
          setNewProject({ ...newProject, description: e.target.value })
        }
      />

      <button onClick={handleSubmit}>Oluştur</button>
    </div>
  );
}

export default CreateProject;
