import React, { useState } from 'react'

export default function TaskDetails({ id, title, description, dueDate, onDelete, onEdit, onBack, statusCompleted , statusCompletedState }) {

    function handleDelete() {
        const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        const updatedTasks = tasks.filter(task => task.id !== id);
        localStorage.setItem("tasks", JSON.stringify(updatedTasks));

        if (onDelete) {
            onDelete(id);
        }
    }
    return <>
        <section>
            <div className='p-16 '>
                <div className='flex gap-3'>
                    <input onChange={() => statusCompleted(id)}   checked={statusCompletedState}  type="checkbox" className='w-7 h-11' />
                    <h1 className='text-slate-900 font-bold text-4xl mb-4 break-all'>{title}</h1>
                </div>
                <p className='text-slate-400 mb-16'>Due Date: {dueDate}</p>
                <p className='text-slate-700 break-all'>{description}</p>
            </div>

            <div className='flex float-end gap-2 mr-2'>
                <button onClick={onBack} className='p-2 bg-slate-700 hover:bg-slate-900 text-slate-50 rounded-md'>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 19L3 12L10 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M3 12H21" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                    </svg>
                </button>
                <button onClick={() => onEdit({ id, Title: title, Description: description, Date: dueDate })} className='p-1 bg-slate-700 hover:bg-slate-900 text-slate-50 rounded-md'>
                    <svg xmlns="http://www.w3.org/2000/svg"
                        width="20" height="20"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true">
                        <path d="M3 17.25V21h3.75l11.06-11.06-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                    </svg>
                </button>
                <button onClick={handleDelete} className='p-1 bg-slate-700 hover:bg-slate-900 text-slate-50 rounded-md'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M3 6h18v2H3V6zm2 3h14l-1.2 11.1A2 2 0 0 1 15.8 22H8.2a2 2 0 0 1-1.98-1.9L5 9zm5-6h4l1 1h4v2H4V4h4l1-1z" />
                    </svg>
                </button>
            </div>
        </section>
    </>
}
