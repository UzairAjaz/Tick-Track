import CreateProject from "./CreateProject";
import SideBar from "./SideBar";
import NewTask from "./NewTask";
import { useState } from "react";
import TaskDetails from "./TaskDetails";

function App() {
  const [task, setTask] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    return saved.filter(t => t);
  })
  const [selectedComponent, setSelectedComponent] = useState({
    projectId: undefined,
  })
  const [selectedTask, setSelectedTask] = useState(null);
  const [taskToEdit, setTaskToEdit] = useState(null);
  function HandleComponents() {
    setSelectedComponent({ projectId: null });
    setSelectedTask(null);
    setTaskToEdit(null);
  }
  function HandleCancel() {
    setSelectedComponent({ projectId: undefined });
    setSelectedTask(null);
    setTaskToEdit(null);
  }
  function HandleShowTask(task) {
    setSelectedTask(task);
    setSelectedComponent({ projectId: "task" });
  }
  function HandleDeleteTask(id) {
    const updatedTask = task.filter(task => task.id !== id)
    setTask(updatedTask);
    localStorage.setItem("tasks", JSON.stringify(updatedTask));
    setSelectedTask(null);
    setSelectedComponent({ projectId: undefined })
  }
  function HandleEditTask(task) {
    setTaskToEdit(task);
    setSelectedComponent({ projectId: null });
  }
  function HandleBack() {
    setSelectedComponent({ projectId: undefined });
    setSelectedTask(null);
    setTaskToEdit(null);
  }
  function HandleStatus(id) {
    const updateStatus = task.map((t) =>
      t.id === id ? { ...t, isCompleted: !t.isCompleted } : t
    );

    setTask(updateStatus);
    localStorage.setItem("tasks", JSON.stringify(updateStatus));

    const updatedSelected = updateStatus.find(t => t.id === id);
    setSelectedTask(updatedSelected);
  }
  
  function HandleSaveTask(newTask) {

    let updatedTasks;

    if (!newTask || !newTask.Title) return;

    if (task.find(t => t.id === newTask.id)) {
      updatedTasks = task.map(t => (t.id === newTask.id ? newTask : t));
    }
    else {
      updatedTasks = [...task, newTask];
    }
    setTask(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));

    setSelectedComponent({ projectId: undefined });
    setTaskToEdit(null);
  }

  let content;

  if (selectedComponent.projectId === null) {
    content = <NewTask key={taskToEdit ? taskToEdit.id : "new"} onCancel={HandleCancel} onSave={HandleSaveTask} taskToEdit={taskToEdit} />
  }
  else if (selectedComponent.projectId === undefined) {
    content = <CreateProject HandleOpen={HandleComponents} />
  }
  else if (selectedComponent.projectId === "task" && selectedTask) {
    content = <TaskDetails
      id={selectedTask.id}
      title={selectedTask.Title}
      description={selectedTask.Description}
      dueDate={selectedTask.Date}
      onDelete={HandleDeleteTask}
      onEdit={HandleEditTask}
      onBack={HandleBack}
      statusCompleted={HandleStatus}
      statusCompletedState={selectedTask.isCompleted} />
  }
  return (
    <>
      <main className="flex">
        <SideBar HandleOpen={HandleComponents} showSelectedTask={HandleShowTask} tasks={task} />
        {content}
      </main>

    </>
  );
}

export default App;
