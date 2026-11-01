import { useState } from 'react';

export default function MyComponent() {

    const [name, setName] = useState('Guest')
    const [age, setAge] = useState(0)
    const [isEmployed, setIsEmployed] = useState(false)
    const [count, setCount] = useState(0)

    const updateName = () => {
        setName('Venedykt')
    }
    const updateAge = () => {
        setAge(age + 1)
    }
    const updateStatus = () => {
        setIsEmployed(!isEmployed)
    }

    let increment = () => { setCount(count + 1) }
    let decrement = () => { setCount(count - 1) }
    let reset = () => { setCount(0) }

    const counterObj = [
        { label: 'Increment', action: increment },
        { label: 'Decrement', action: decrement },
        { label: 'Reset', action: reset },
    ]

    return (
        <div className='flex flex-col text-gray-800 gap-2 bg-purple-200 border-2 border-purple-400 rounded-lg p-4 m-2'>
            <p><b>Name: {name}</b></p>
            <button
                className='bg-purple-400 border-2 border-purple-600 rounded-lg p-1 m-0.5 cursor-pointer hover:bg-purple-600 hover:border-purple-800 transition'
                type='button'
                onClick={updateName}>
                Set name
            </button>
            <p><b>Age: {age}</b></p>
            <button
                className='bg-purple-400 border-2 border-purple-600 rounded-lg p-1 m-0.5 cursor-pointer hover:bg-purple-600 hover:border-purple-800 transition'
                type='button'
                onClick={updateAge}>
                Set age
            </button>
            <p><b>Status: {isEmployed ? 'Employed/Yes' : 'Not employed/No'}</b></p>
            <button
                className='bg-purple-400 border-2 border-purple-600 rounded-lg p-1 m-0.5 cursor-pointer hover:bg-purple-600 hover:border-purple-800 transition'
                type='button'
                onClick={updateStatus}>
                Set status
            </button>
            <div className='flex flex-row justify-center items-center gap-2 bg-green-200 border-2 border-green-400 rounded-lg p-4 m-2'>
                {counterObj.map((btn, index) => (
                    <button
                    key={index}
                    className='bg-gray-400 border-2 border-gray-600 rounded-lg p-1 m-0.5 cursor-pointer hover:bg-gray-600 hover:border-gray-800 transition'
                    type='button'
                    onClick={btn.action}>
                        {btn.label}
                    </button>
                ))}
                <span>{count}</span>
            </div>
        </div>
    )
};