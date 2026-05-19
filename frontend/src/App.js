import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [projectTitle, setProjectTitle] = useState("");
  const [projectDesc, setProjectDesc] = useState("");

  const [taskTitle, setTaskTitle] = useState("");
  const [selectedProject, setSelectedProject] = useState("");

  const [activeTab, setActiveTab] = useState("dashboard");

  const [currentProject, setCurrentProject] = useState(null);

  useEffect(() => {
    fetchProjects();
    fetchTasks();
  }, []);

  const fetchProjects = async () => {
    const res = await axios.get("https://taskmanager-backend-v2q1.onrender.com/api/projects");
    setProjects(res.data);
  };

  const fetchTasks = async () => {
    const res = await axios.get("https://taskmanager-backend-v2q1.onrender.com/api/tasks");
    setTasks(res.data);
  };

  const createProject = async () => {

    if (!projectTitle) return;

    await axios.post("https://taskmanager-backend-v2q1.onrender.com/api/projects", {
      title: projectTitle,
      description: projectDesc,
    });

    setProjectTitle("");
    setProjectDesc("");

    fetchProjects();
  };

  const createTask = async () => {

    if (!taskTitle || !selectedProject) {
      alert("Select project first");
      return;
    }

    await axios.post("https://taskmanager-backend-v2q1.onrender.com/api/tasks", {
      title: taskTitle,
      projectId: selectedProject,
    });

    setTaskTitle("");

    fetchTasks();
  };

  const updateStatus = async (id, current) => {

    const newStatus =
      current === "Pending"
        ? "Completed"
        : "Pending";

    await axios.put(
      `https://taskmanager-backend-v2q1.onrender.com/api/tasks/${id}`,
      {
        status: newStatus,
      }
    );

    fetchTasks();
  };

  const deleteTask = async (id) => {

    await axios.delete(
      `https://taskmanager-backend-v2q1.onrender.com/api/tasks/${id}`
    );

    fetchTasks();
  };

  return (

    <div className="app">

      <div className="sidebar">

        <h2>TaskFlow</h2>

        <div className="menu">

          <p
            className={activeTab === "dashboard" ? "active" : ""}
            onClick={() => setActiveTab("dashboard")}
          >
            Dashboard
          </p>

          <p
            className={activeTab === "projects" ? "active" : ""}
            onClick={() => setActiveTab("projects")}
          >
            Projects
          </p>

          <p
            className={activeTab === "tasks" ? "active" : ""}
            onClick={() => setActiveTab("tasks")}
          >
            Tasks
          </p>

        </div>

      </div>

      <div className="main">

        <div className="header">
          <h1>Team Project Dashboard</h1>
        </div>

        {/* DASHBOARD */}

        {activeTab === "dashboard" && (

          <>

            <div className="stats">

              <div className="stat-card">
                <h2>{projects.length}</h2>
                <p>Total Projects</p>
              </div>

              <div className="stat-card">
                <h2>{tasks.length}</h2>
                <p>Total Tasks</p>
              </div>

            </div>

            <div className="forms">

              <div className="card">

                <h2>Create Project</h2>

                <input
                  placeholder="Project Name"
                  value={projectTitle}
                  onChange={(e) =>
                    setProjectTitle(e.target.value)
                  }
                />

                <textarea
                  placeholder="Description"
                  value={projectDesc}
                  onChange={(e) =>
                    setProjectDesc(e.target.value)
                  }
                />

                <button onClick={createProject}>
                  Add Project
                </button>

              </div>

              <div className="card">

                <h2>Create Task</h2>

                <input
                  placeholder="Task Name"
                  value={taskTitle}
                  onChange={(e) =>
                    setTaskTitle(e.target.value)
                  }
                />

                <select
                  value={selectedProject}
                  onChange={(e) =>
                    setSelectedProject(e.target.value)
                  }
                >

                  <option value="">
                    Select Project
                  </option>

                  {projects.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.title}
                    </option>
                  ))}

                </select>

                <button onClick={createTask}>
                  Add Task
                </button>

              </div>

            </div>

          </>

        )}

        {/* PROJECTS */}

        {activeTab === "projects" && (

          <div className="projects-grid">

            {projects.map((project) => (

              <div
                className="project-card"
                key={project._id}
                onClick={() =>
                  setCurrentProject(project)
                }
              >

                <h2>{project.title}</h2>

                <p>{project.description}</p>

                <p>
                  Tasks:
                  {
                    tasks.filter(
                      (t) =>
                        t.projectId === project._id
                    ).length
                  }
                </p>

              </div>

            ))}

          </div>

        )}

        {/* TASKS */}

        {activeTab === "tasks" && (

          <div className="card">

            <h2>All Tasks</h2>

            {tasks.map((task) => {

              const project = projects.find(
                (p) => p._id === task.projectId
              );

              return (

                <div
                  className="task-item"
                  key={task._id}
                >

                  <div>

                    <h3>{task.title}</h3>

                    <p>
                      Project:
                      {" "}
                      {project
                        ? project.title
                        : "No Project"}
                    </p>

                    <span
                      className={
                        task.status === "Completed"
                          ? "completed"
                          : "pending"
                      }
                    >
                      {task.status}
                    </span>

                  </div>

                  <div className="task-buttons">

                    <button
                      onClick={() =>
                        updateStatus(
                          task._id,
                          task.status
                        )
                      }
                    >
                      Update
                    </button>

                    <button
                      className="delete"
                      onClick={() =>
                        deleteTask(task._id)
                      }
                    >
                      Delete
                    </button>

                  </div>

                </div>

              );

            })}

          </div>

        )}

        {/* PROJECT DETAIL */}

        {currentProject && (

          <div className="project-detail">

            <h2>
              {currentProject.title}
            </h2>

            <p>
              {currentProject.description}
            </p>

            <h3>Project Tasks</h3>

            {tasks
              .filter(
                (t) =>
                  t.projectId === currentProject._id
              )
              .map((task) => (

                <div
                  className="task-item"
                  key={task._id}
                >

                  <div>

                    <h4>{task.title}</h4>

                    <span
                      className={
                        task.status === "Completed"
                          ? "completed"
                          : "pending"
                      }
                    >
                      {task.status}
                    </span>

                  </div>

                </div>

              ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default App;