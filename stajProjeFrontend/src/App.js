import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import axios from "axios";

import Layout from "./Layout";
import LoginForm from "./LoginForm";
import AdminDashboard from "./AdminDashboard";
import EmployeeDashboard from "./EmployeeDashboard";

import CreateProject from "./CreateProject";
import CreateEmployee from "./CreateEmployee";
import AssignEmployee from "./AssignEmployee";
import ListAll from "./ListAll";


import ProjectDetails from "./ProjectDetails";



import EmployeeProjects from "./EmployeeProjects";

function App() {
  const token = localStorage.getItem("token"); // tarayıcıda kayıtlı jwt token ı alıyor giriş yapmış kullanıcıyı tanımak için
  const baseURL = "http://localhost:8070"; // spring boot projesi bu port ta çalışıyor.

  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);
  //useState-> react te değişken tanımlama yöntemi
  //project listesi ilk başta boş array
  //setler bu listeleri güncellemek için kullanılan fonksiyonlar

  // Projeleri çek
  const fetchProjects = () => {
    axios
      .get(`${baseURL}/projects`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setProjects(res.data))
      .catch((err) => console.error(err));
  };
  // axios.get(..) backend ten /projects endpointini çağırır.
  // Header da Authorization: Bearer{token} gönderilir güvenlik için.
  // başarılı olursa setProjects(res.data) ile gelen veriyi kaydeder.
  // get kısmı-> backend api ne get isteği gönderir. axios sana bir promise doner.
  // promise başarılı ise yani backend cevap gönderdiğinde çalışır.
  // res parametresi bankend den gelen cevabı içerir.
  // res.data backendin json olarak gönderdiği asıl veri meesela projelr listesi
  // setProject le güncellenir. projects isimle state in içine backend den gelen veriyi koyuyoruz





  // Çalışanları çek
  const fetchEmployees = () => {
    axios
      .get(`${baseURL}/employees`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setEmployees(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    if (token) { // eğer token varsa yani kulanıcı giriş yaptıysa
      fetchProjects(); //projeleri ve
      fetchEmployees(); //çalışanları çek
    }
  }, [token]);

  // Proje sil
  const deleteProject = (id) => {
    axios
      .delete(`${baseURL}/projects/${id}`, { headers: { Authorization: `Bearer ${token}` } }) //backend’den proje sil.
      .then(() => fetchProjects()) //Sonra fetchProjects() çağırarak listeyi güncelle.
      .catch((err) => alert("Proje silinemedi: " + err.message));
  };

  // Çalışan sil
  const deleteEmployee = (id) => {
    axios
      .delete(`${baseURL}/employees/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      .then(() => fetchEmployees())
      .catch((err) => alert("Çalışan silinemedi: " + err.message));
  };

  // Proje oluştur
  const createProject = (project) => {
    axios
      .post(`${baseURL}/projects`, project, { headers: { Authorization: `Bearer ${token}` } }) //axios.post → backend’e yeni proje gönderir.
      .then(() => {
        fetchProjects();
        alert("Proje oluşturuldu...");
      })
      .catch((err) => alert("Proje oluşturulamadı: " + err.message));
  };

  // Projeyi bitir
  const completeProject = (projectId) => {
    axios
      .put(`${baseURL}/projects/${projectId}/complete`, null, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        alert(`Proje tamamlandı: ${res.data.name}`);
        fetchProjects();
      })
      .catch((err) => alert("Proje tamamlanamadı: " + err.message));
  };

  // Çalışan oluştur
  const createEmployee = (employee) => {
    return axios
      .post(`${baseURL}/employees`, employee, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        fetchEmployees();
        return res.data; // başarılı eklemeyi döndür
      })
      .catch((err) => {
        if (err.response && err.response.data) {
          throw new Error(err.response.data); // CreateEmployee component’i bunu yakalayacak
        } else {
          throw new Error("Çalışan oluşturulamadı!");
        }
      });
  };

  // Çalışanı projeye ata
  const assignEmployeeToProject = (projectId, employeeId) => {
    axios
      .post(`${baseURL}/projects/${projectId}/assign/${employeeId}`, null, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        alert(`Çalışan atandı. Yeni status: ${res.data.status}`);
        fetchProjects();
      })
      .catch((err) => {
        if (err.response && err.response.data) {
          alert(err.response.data); // backend’den gelen hata mesajını göster
        } else {
          alert("Çalışan atama başarısız");
        }
      });
  };

  //res: Sunucudan gelen cevap objesi.
  //res.data: Backend’in döndürdüğü asıl veri (JSON).


  //  Neden null gövde? Bu endpoint, gerekli bilgiyi path parametrelerinden (URL’deki 12 ve 34) alıyor.
  //  Yani sunucuya “ekstra veri” yollamıyorsun. Bu yüzden data argümanı null.

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<LoginForm />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route
            path="/admin/create-project"
            element={<CreateProject projects={projects} createProject={createProject} />}
          />



<Route path="/projects/:projectId" element={<ProjectDetails />}/>













          <Route
            path="/admin/create-employee"
            element={<CreateEmployee createEmployee={createEmployee} />}
          />
          <Route
            path="/admin/assign-employee"
            element={
              <AssignEmployee
                projects={projects}
                employees={employees}
                baseURL={baseURL}
                token={token}
                fetchProjects={fetchProjects}
                assignEmployeeToProject={assignEmployeeToProject}
              />
            }
          />
          <Route
            path="/admin/list-all"
            element={
              <ListAll
                projects={projects}
                employees={employees}
                deleteProject={deleteProject}
                deleteEmployee={deleteEmployee}
                completeProject={completeProject}
              />
            }
          />
          <Route path="/employee/:employeeId/projects" element={<EmployeeProjects />} />
          <Route path="/employee" element={<EmployeeDashboard />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;

// router: URL değiştikçe hangi component’in gösterileceğini yönetir.
// layout: Tüm sayfaların etrafını saran ortak iskelet (örn. üst menü, yan menü, footer).