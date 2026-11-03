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
        <div className='flex flex-col text-[#f4f3ec] gap-2 bg-[#08060d] border-2 border-[#c084fc] rounded-lg p-4 m-2'>
            <p><b>Name: {name}</b></p>
            <button
                className='bg-[#C084FC80] border-2 border-[#c084fc] rounded-lg p-1 m-0.5 cursor-pointer hover:bg-purple-400 hover:border-purple-600 transition'
                type='button'
                onClick={updateName}>
                Set name
            </button>
            <p><b>Age: {age}</b></p>
            <button
                className='bg-[#C084FC80] border-2 border-[#c084fc] rounded-lg p-1 m-0.5 cursor-pointer hover:bg-purple-400 hover:border-purple-600 transition'
                type='button'
                onClick={updateAge}>
                Set age
            </button>
            <p><b>Status: {isEmployed ? 'Employed/Yes' : 'Not employed/No'}</b></p>
            <button
                className='bg-[#C084FC80] border-2 border-[#c084fc] rounded-lg p-1 m-0.5 cursor-pointer hover:bg-purple-400 hover:border-purple-600 transition'
                type='button'
                onClick={updateStatus}>
                Set status
            </button>
            <div className='flex flex-row justify-center items-center gap-2 bg-[#C084FC80] border-2 border-[#c084fc] rounded-lg p-4 m-2'>
                {counterObj.map((btn, index) => (
                    <button
                    key={index}
                    className='bg-[#08060d] border-2 border-[#f4f3ec] rounded-lg p-1 m-0.5 cursor-pointer hover:bg-gray-600 hover:border-gray-800 transition'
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