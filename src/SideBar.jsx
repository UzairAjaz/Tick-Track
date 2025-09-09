import ShowTask from './ShowTask'
import LogoImage from "./assets/Copilot_20250908_190800.png"
export default function SideBar({ HandleOpen, showSelectedTask, tasks }) {
    const taskToShow = tasks
        .filter(task => task)
        .map((task) => (
        <ShowTask key={task.id} title={task.Title} onClick={() => showSelectedTask(task)} />
    ));
    return (
        <>
            <aside className="px-4 py-16 bg-slate-900 text-slate-50 md:w-72 min-h-screen">
                <div className='mb-8 flex items-center'>
                    <img className='h-16' src={LogoImage} alt="Logo" />
                    <p className='text-4xl '>Tick Track</p>
                </div>
                <h2 className="mb-8 font-bold uppercase md:text-xl text-slate-200">your projects</h2>
                <button onClick={HandleOpen} className=" text-left px-2 py-1 rounded-sm mt-1 mb-4 bg-slate-800 text-slate-500 hover:text-slate-300 hover:bg-slate-600">+ Add Project</button>
                <ul>{tasks.length > 0 ?
                    (taskToShow) : <p className='text-slate-600'>No Tasks Yet</p>
                }
                </ul>
            </aside>
        </>
    )
}
