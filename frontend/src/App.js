import "./App.css";

import axios from "axios";

import {
  useEffect,
  useState,
} from "react";

function App() {

  const API =
    "https://taskmanager-backend-v2q1.onrender.com";


  const token =
    localStorage.getItem("token");


  // AUTH

  const [isLogin, setIsLogin] =
    useState(true);

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");


  // NAVIGATION

  const [activeTab, setActiveTab] =
    useState("dashboard");


  // PROJECTS

  const [projects, setProjects] =
    useState([]);

  const [projectName,
    setProjectName
  ] = useState("");

  const [projectDescription,
    setProjectDescription
  ] = useState("");


  // TASKS

  const [tasks, setTasks] =
    useState([]);

  const [taskTitle,
    setTaskTitle
  ] = useState("");

  const [selectedProject,
    setSelectedProject
  ] = useState("");


  const config = {
    headers: {
      Authorization: token,
    },
  };


  // REGISTER

  const registerUser =
    async () => {

    try {

      await axios.post(
        `${API}/api/auth/register`,
        {
          name,
          email,
          password,
        }
      );

      alert("Registered");

      setIsLogin(true);

    } catch {

      alert("Registration failed");

    }

  };


  // LOGIN

  const loginUser =
    async () => {

    try {

      const res =
        await axios.post(
          `${API}/api/auth/login`,
          {
            email,
            password,
          }
        );

      localStorage.setItem(
        "token",
        res.data.token
      );

      window.location.reload();

    } catch {

      alert("Login failed");

    }

  };


  // LOGOUT

  const logout = () => {

    localStorage.removeItem(
      "token"
    );

    window.location.reload();

  };


  // FETCH PROJECTS

  const fetchProjects =
    async () => {

    try {

      const res =
        await axios.get(
          `${API}/api/projects`,
          config
        );

      setProjects(res.data);

    } catch (err) {

      console.log(err);

    }

  };


  // FETCH TASKS

  const fetchTasks =
    async () => {

    try {

      const res =
        await axios.get(
          `${API}/api/tasks`,
          config
        );

      setTasks(res.data);

    } catch (err) {

      console.log(err);

    }

  };


  useEffect(() => {

    if (token) {

      fetchProjects();

      fetchTasks();

    }

  }, []);


  // CREATE PROJECT

  const createProject =
    async () => {

    try {

      await axios.post(

        `${API}/api/projects`,

        {
          name: projectName,
          description:
            projectDescription,
        },

        config

      );

      setProjectName("");

      setProjectDescription("");

      fetchProjects();

    } catch {

      alert("Project failed");

    }

  };


  // CREATE TASK

  const createTask =
    async () => {

    try {

      await axios.post(

        `${API}/api/tasks`,

        {
          title: taskTitle,
          projectId:
            selectedProject,
        },

        config

      );

      setTaskTitle("");

      fetchTasks();

    } catch {

      alert("Task failed");

    }

  };


  // COMPLETE TASK

  const completeTask =
    async (task) => {

    await axios.put(

      `${API}/api/tasks/${task._id}`,

      {
        ...task,
        status: "Completed",
      },

      config

    );

    fetchTasks();

  };


  // DELETE TASK

  const deleteTask =
    async (id) => {

    await axios.delete(

      `${API}/api/tasks/${id}`,

      config

    );

    fetchTasks();

  };



  // LOGIN PAGE

  if (!token) {

    return (

      <div className="auth-container">

        <div className="auth-box">

          <h1 className="auth-title">
            TeamFlow
          </h1>

          <h2>
            {
              isLogin
              ? "Login"
              : "Register"
            }
          </h2>


          {!isLogin && (

            <input
              placeholder="Name"
              value={name}
              onChange={(e)=>
                setName(
                  e.target.value
                )
              }
            />

          )}


          <input
            placeholder="Email"
            value={email}
            onChange={(e)=>
              setEmail(
                e.target.value
              )
            }
          />


          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>
              setPassword(
                e.target.value
              )
            }
          />


          <button
            onClick={
              isLogin
              ? loginUser
              : registerUser
            }
          >

            {
              isLogin
              ? "Login"
              : "Register"
            }

          </button>


          <p
            className="switch-auth"
            onClick={()=>
              setIsLogin(
                !isLogin
              )
            }
          >

            {
              isLogin
              ? "Create account"
              : "Already have account?"
            }

          </p>

        </div>

      </div>

    );

  }



  return (

    <div className="dashboard">


      {/* SIDEBAR */}

      <div className="sidebar">

        <div>

          <h1 className="logo">
            TeamFlow
          </h1>


          <div className="nav-links">

            <button
              onClick={()=>
                setActiveTab(
                  "dashboard"
                )
              }
            >
              Dashboard
            </button>


            <button
              onClick={()=>
                setActiveTab(
                  "projects"
                )
              }
            >
              Projects
            </button>


            <button
              onClick={()=>
                setActiveTab(
                  "tasks"
                )
              }
            >
              Tasks
            </button>

          </div>

        </div>


        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>



      {/* MAIN */}

      <div className="main-content">


        {/* DASHBOARD */}

        {activeTab ===
          "dashboard" && (

        <>

          <h1 className="page-title">
            Dashboard
          </h1>


          <div className="top-cards">

            <div className="card">
              <h2>
                {projects.length}
              </h2>
              <p>Projects</p>
            </div>


            <div className="card">
              <h2>
                {tasks.length}
              </h2>
              <p>Tasks</p>
            </div>


            <div className="card">
              <h2>

                {
                  tasks.filter(
                    (t)=>
                      t.status ===
                      "Completed"
                  ).length
                }

              </h2>

              <p>Completed</p>

            </div>

          </div>


          <div className="forms">


            {/* PROJECT */}

            <div className="form-box">

              <h3>
                Create Project
              </h3>

              <input
                placeholder="Project Name"
                value={projectName}
                onChange={(e)=>
                  setProjectName(
                    e.target.value
                  )
                }
              />


              <textarea
                placeholder="Description"
                value={
                  projectDescription
                }
                onChange={(e)=>
                  setProjectDescription(
                    e.target.value
                  )
                }
              />

              <button
                onClick={
                  createProject
                }
              >
                Add Project
              </button>

            </div>



            {/* TASK */}

            <div className="form-box">

              <h3>
                Create Task
              </h3>

              <input
                placeholder="Task Title"
                value={taskTitle}
                onChange={(e)=>
                  setTaskTitle(
                    e.target.value
                  )
                }
              />


              <select
                value={
                  selectedProject
                }
                onChange={(e)=>
                  setSelectedProject(
                    e.target.value
                  )
                }
              >

                <option value="">
                  Select Project
                </option>

                {projects.map(
                  (project)=>(
                  <option
                    value={
                      project._id
                    }
                  >
                    {project.name}
                  </option>
                ))}

              </select>


              <button
                onClick={createTask}
              >
                Add Task
              </button>

            </div>

          </div>

        </>

        )}



        {/* PROJECTS */}

        {activeTab ===
          "projects" && (

        <div>

          <h1 className="page-title">
            Projects
          </h1>


          <div className="projects-grid">

            {projects.map(
              (project)=>{

              const projectTasks =
                tasks.filter(
                  (task)=>

                    String(
                      task.projectId
                    )

                    ===

                    String(
                      project._id
                    )

                );

              return (

                <div className="project-card">

                  <h2>
                    {project.name}
                  </h2>

                  <p>
                    {
                      project.description
                    }
                  </p>


                  <div className="task-list">

                    {projectTasks.map(
                      (task)=>(

                      <div className="task-card">

                        <div className="task-top">

                          <h4>
                            {task.title}
                          </h4>

                          <span
                            className={
                              task.status ===
                              "Completed"

                              ?

                              "completed-badge"

                              :

                              "pending-badge"
                            }
                          >

                            {task.status}

                          </span>

                        </div>


                        <div className="task-actions">

                          <button
                            className="complete-btn"
                            onClick={()=>
                              completeTask(
                                task
                              )
                            }
                          >
                            Complete
                          </button>


                          <button
                            className="delete-btn"
                            onClick={()=>
                              deleteTask(
                                task._id
                              )
                            }
                          >
                            Delete
                          </button>

                        </div>

                      </div>

                    ))}

                  </div>

                </div>

              );

            })}

          </div>

        </div>

        )}



        {/* TASKS */}

        {activeTab ===
          "tasks" && (

        <div>

          <h1 className="page-title">
            Tasks
          </h1>


          <div className="tasks-grid">

            {tasks.map((task)=>(

              <div className="task-card large-task-card">

                <h3>
                  {task.title}
                </h3>

                <p>
                  Status:
                  {task.status}
                </p>


                <div className="task-actions">

                  <button
                    className="complete-btn"
                    onClick={()=>
                      completeTask(
                        task
                      )
                    }
                  >
                    Complete
                  </button>


                  <button
                    className="delete-btn"
                    onClick={()=>
                      deleteTask(
                        task._id
                      )
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

        )}

      </div>

    </div>

  );

}

export default App;