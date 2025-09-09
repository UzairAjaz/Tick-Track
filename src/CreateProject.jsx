import React from 'react'
import slateImg from "./assets/Slate-color-img.png"

export default function CreateProject({HandleOpen}) {
    return <>
        <div className='mx-auto flex flex-col justify-center items-center gap-2'>
            <img src={slateImg} alt="Pic" className="w-16 h-16 object-contain" />
            <h2 className='font-bold text-slate-700 capitalize'>no project selected</h2> 
            <p className='text-slate-400 '>Select a project or get started with a new one</p>
        <p>
            <button onClick={HandleOpen} className='py-2 px-4 bg-slate-800 rounded-md text-slate-300 mt-4'>Create new project</button>
        </p>
        </div>
    </>
}
