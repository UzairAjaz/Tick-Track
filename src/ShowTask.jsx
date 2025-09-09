import React, { useState } from 'react'

export default function ShowTask({ title , onClick }) {

  return <>
      <ul>
         <li onClick={onClick} className='bg-slate-800 text-slate-400 overflow-hidden text-ellipsis my-2 p-2 rounded-md hover:bg-slate-600 hover:text-slate-300'>
          {title}
        </li>
      </ul>
  </>
}
