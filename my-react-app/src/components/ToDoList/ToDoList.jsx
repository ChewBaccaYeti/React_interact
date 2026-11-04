import React from 'react'

export default function ToDoList() {
    const [tasks, setTasks] = React.useState(['Breakfast', 'Shower', 'Walking'])
    const [newTask, setNewTask] = React.useState('')

    function handleInputChange(event) {
        setNewTask(event.target.value)
    }
    function handleAddTask() {
        if (newTask.trim() !== '') {
            setTasks(t => [...tasks, newTask])
            setNewTask('')
        }
    }
    function handleRemoveTask(index) {
        setTasks(tasks.filter((_, indx) => indx != index))
    }
    function handleMoveTaskUp(index) {
        const updatedTasks = [...tasks]
        if (index > 0) {
            [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]]
            setTasks(updatedTasks)
        }
    }
    function handleMoveTaskDown(index) {
        const updatedTasks = [...tasks]
        if (index < tasks.length - 1) {
            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]]
            setTasks(updatedTasks)
        }
    }

    return (
        <div className='flex flex-col justify-center items-center bg-[#f4f3ec] rounded-xl shadow-2xl text-[#08060d] m-4 p-2'>
            <h1 className='text-[#08060d]!'>To-Do-List</h1>
            <div>
                <input className='bg-[#f4f3ec] border-2 border-[#08060d] rounded-lg p-1 m-0.5 cursor-auto hover:bg-gray-400 transition'
                    type='text' placeholder='Enter the task...' value={newTask} onChange={handleInputChange} />
                <button className='bg-[#bbf7d0] border-2 border-[#4ade80] rounded-lg p-1 m-0.5 cursor-pointer'
                    type='button' onClick={handleAddTask}>Add task ❇️</button>
            </div>
            <ol className='flex flex-col justify-center items-center gap-2'>
                {tasks.map((task, index) =>
                    <li key={index} className='border-2 border-[#08060d] rounded-lg p-1 m-0.5'>
                        <span className='p-1 m-1 underline font-bold'>{task}</span>
                        <div className='flex flex-row justify-center items-center gap-2'>
                            <button className='bg-[#F54927] border-2 border-[#c71111] rounded-lg p-1 m-0.5 cursor-pointer'
                                type='button' onClick={() => handleRemoveTask(index)}>Remove task ❌</button>
                            <button className='bg-blue-500 border-2 border-blue-300 rounded-lg p-1 m-0.5 cursor-pointer'
                                type='button' onClick={() => handleMoveTaskUp(index)}>Move Up ⬆️</button>
                            <button className='bg-blue-500 border-2 border-blue-300 rounded-lg p-1 m-0.5 cursor-pointer'
                                type='button' onClick={() => handleMoveTaskDown(index)}>Move Down ⬇️</button>
                        </div>
                    </li>
                )}
            </ol>
        </div>
    )
}