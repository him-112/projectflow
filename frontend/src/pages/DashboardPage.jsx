import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const DashboardPage = () => {
  const [projects, setProjects] = useState([]);
  const [newProjectTitle, setNewProjectTitle] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get("/projects");
        setProjects(res.data);
      } catch (error) {
        console.error("Coulf not fetch projects", error);
        // If token is invalid or expired, logout user
        handleLogout();
      }
    };
    fetchProjects();
  }, []);

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!newProjectTitle) return;
    try {
      const res = await api.post("/projects", { title: newProjectTitle });
      setProjects([res.data, ...projects]);
      setNewProjectTitle(""); // clear input
    } catch (error) {
      console.error("Failed to create Project", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <button onClick={handleLogout}>Logout</button>
      <hr />
      <h2>Create New Projects</h2>
      <form onSubmit={handleCreateProject}>
        <input
          type="text"
          placeholder="New Project Title"
          value={newProjectTitle}
          onChange={(e) => setNewProjectTitle(e.target.value)}
        />
        <button type="submit">Create</button>
      </form>

      <h2>My Projects</h2>
      {projects.length > 0 ? (
        <ul>
            {projects.map((project) => (
                <li key={project.project_id}>{project.title}</li>
            ))}
        </ul>
      ) : (
        <p>You have no projects yet. Create one!</p>
      )}
    </div>
  );
};

export default DashboardPage;