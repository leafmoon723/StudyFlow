
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('studyflow-tasks')
    return savedTasks ? JSON.parse(savedTasks) : []
  })
  const [taskName, setTaskName] = useState('')
  const [dueDate, setDueDate] = useState('')

  useEffect(() => {
    localStorage.setItem('studyflow-tasks', JSON.stringify(tasks))
  }, [tasks])

  const completedTasks = tasks.filter((task) => task.completed).length
  const progress =
    tasks.length === 0 ? 0 : Math.round((completedTasks / tasks.length) * 100)

  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1
    }
    return new Date(a.dueDate) - new Date(b.dueDate)
  })

  function addTask(e) {
    e.preventDefault()

    const cleanedName = taskName.replace(/^[\s\u3000]+|[\s\u3000]+$/g, '')
    if (!cleanedName || !dueDate) return

    const newTask = {
      id: Date.now(),
      name: cleanedName.trim().replace(/^[\s\u3000]+|[\s\u3000]+$/g, ''),
      dueDate,
      completed: false,
    }

    setTasks([...tasks, newTask])
    setTaskName('')
    setDueDate('')
  }

  function toggleTask(id) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  return (
    <div className="app">
      <header className="header">
        <h1>StudyFlow</h1>
        <p>Your study life, organized.</p>
      </header>

      <main className="container">
        <section className="welcome">
          <div>
            <p className="eyebrow">YOUR ACADEMIC DASHBOARD</p>
            <h2>Stay on top of your studies.</h2>
            <p>Organize assignments and make progress one task at a time.</p>
          </div>
        </section>

        <section className="progress-card">
          <div className="progress-heading">
            <div>
              <h3>Your Progress</h3>
              <p>{completedTasks} of {tasks.length} tasks completed</p>
            </div>
            <strong>{progress}%</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </section>

        <section className="task-section">
          <div className="section-heading">
            <div>
              <h3>My Assignments</h3>
              <p>Keep track of what you need to get done.</p>
            </div>
          </div>

          <form className="task-form" onSubmit={addTask}>
            <input
              type="text"
              placeholder="Enter assignment name..."
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
            />

            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />

            <button type="submit">+ Add Task</button>
          </form>

          <div className="task-list">
            {tasks.length === 0 ? (
              <div className="empty-state">
                <h3>No assignments yet</h3>
                <p>Add your first assignment to get started!</p>
              </div>
            ) : (
              sortedTasks.map((task) => (
                <div className="task-item" key={task.id}>
                  <label className="task-info">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                    />
                    <div className="task-text">
                      <span className={`task-name ${task.completed ? 'completed' : ''}`}>
                        {task.name.replace(/^[\s\u3000]+|[\s\u3000]+$/g, '')}
                      </span>
                      <small className="task-due">Due: {task.dueDate}</small>
                    </div>
                  </label>

                  <button
                    className="delete-button"
                    onClick={() => deleteTask(task.id)}
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
