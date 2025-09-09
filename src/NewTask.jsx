import { useRef } from 'react'

export default function NewTask({ onCancel, onSave, taskToEdit }) {

    const inputClasses = "bg-slate-200 mt-1 mb-3 p-2";

    const title = useRef(null);
    const description = useRef(null);
    const date = useRef(null);

    function SaveTask() {
        const titleValue = title.current.value.trim();
        const descriptionValue = description.current.value.trim();
        const dateValue = date.current.value.trim();

        [title.current, description.current, date.current].forEach(e => {
            e.classList.remove("border-red-500", "bg-red-100", "focus");
        });

        if (!titleValue || !descriptionValue || !dateValue) {
            if (!titleValue) {
                title.current.classList.add("border-red-500", "bg-red-100");
                title.current.focus();
                return; 
            }
            if (!descriptionValue) {
                description.current.classList.add("border-red-500", "bg-red-100");
                description.current.focus();
                return;
            }
            if (!dateValue) {
                date.current.classList.add("border-red-500", "bg-red-100");
                date.current.focus();
                return;
            }
        }
        const task = {
            id: taskToEdit ? taskToEdit.id : Date.now(),
            Title: title.current.value,
            Description: description.current.value,
            Date: date.current.value,
            isCompleted: false
        }

        if (onSave) {
            onSave(task);
        }

        title.current.value = "";
        description.current.value = "";
        date.current.value = "";

        onCancel();
    }
    return <>
        <div className='flex flex-col justify-center m-8 w-2/5'>
            <p className='grid uppercase'>
                <label htmlFor="Title" className='text-xs'>Title</label>
                <input ref={title} type="text" className={inputClasses} required defaultValue={taskToEdit ? taskToEdit.Title : ""} />

                <label htmlFor="Description" className='text-xs'>Description</label>
                <textarea ref={description} type="text" className={`${inputClasses} overflow-auto`} required defaultValue={taskToEdit ? taskToEdit.Description : ""} />

                <label htmlFor="Due Date" className='text-xs'>Due Date</label>
                <input ref={date} type="Date" className={inputClasses} required defaultValue={taskToEdit ? taskToEdit.Date : ""} />
            </p>
            <div className='self-end'>
                <button onClick={onCancel} className='py-2 px-6 rounded-md'>Cancel</button>
                <button onClick={SaveTask} className='py-2 px-6 bg-slate-700 hover:bg-slate-900 text-slate-50 rounded-md'>{taskToEdit ? "Update" : "Save"}</button>
            </div>
        </div>
    </>
}
