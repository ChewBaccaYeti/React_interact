import { useState, useEffect } from 'react';

/*
    useState - hook that allows to create a stateful variable and a SETter function to update its value in the VDOM - [var, setVar]

    1. useEffect(() => {}) - Runs after every re-render
    2. useEffect(() => {}, []) - Runs only on mount
    3. useEffect(() => {}, [dependencies]) - Runs on mount + when value changes
*/

export default function MyComponent() {
    const [name, setName] = useState('Guest')
    const [age, setAge] = useState(0)
    const [isEmployed, setIsEmployed] = useState(false)
    const [count, setCount] = useState(0)
    const [color, setColor] = useState('#f4f3ec')
    const [width, setWidth] = useState(window.innerWidth)
    const [height, setHeight] = useState(window.innerHeight)

    const updateName = () => {
        setName('Venedykt')
    }
    const updateAge = () => {
        setAge(age + 1)
    }
    const updateStatus = () => {
        setIsEmployed(!isEmployed)
    }
    function updateColor() {
        setColor(c => c === '#bbf7d0' ? '#f54927' : '#bbf7d0')
    }
    function handleResize() {
        setWidth(window.innerWidth)
        setHeight(window.innerHeight)
    }

    let increment = () => { setCount(count + 1) }
    let decrement = () => { setCount(count - 1) }
    let reset = () => { setCount(0) }

    const counterObj = [
        { label: 'Increment', action: increment },
        { label: 'Decrement', action: decrement },
        { label: 'Reset', action: reset },
    ]

    useEffect(() => {
        document.title = `Count is ${count}, color: ${color}`
    }, [count, color])
    useEffect(() => {
        window.addEventListener('resize', handleResize)
        return () => {
            window.removeEventListener('resize', handleResize)
        }
    }, [])
    useEffect(()=> {
        document.title = `Width: ${width}, Height: ${height}`
    },[width, height])

    return (
        <div className='flex flex-col text-[#f4f3ec] gap-2 bg-[#08060d] border-2 border-[#c084fc] rounded-lg p-4 m-2'>
            <div>
                <p><b>Name: {name}</b></p>
                <button
                    className='bg-[#C084FC80] border-2 border-[#c084fc] rounded-lg p-1 m-0.5 cursor-pointer hover:bg-purple-400 hover:border-purple-600 transition'
                    type='button'
                    onClick={updateName}>
                    Set name
                </button>
            </div>
            <div>
                <p><b>Age: {age}</b></p>
                <button
                    className='bg-[#C084FC80] border-2 border-[#c084fc] rounded-lg p-1 m-0.5 cursor-pointer hover:bg-purple-400 hover:border-purple-600 transition'
                    type='button'
                    onClick={updateAge}>
                    Set age
                </button>
            </div>
            <div>
                <p><b>Status: {isEmployed ? 'Employed/Yes' : 'Not employed/No'}</b></p>
                <button
                    className='bg-[#C084FC80] border-2 border-[#c084fc] rounded-lg p-1 m-0.5 cursor-pointer hover:bg-purple-400 hover:border-purple-600 transition'
                    type='button'
                    onClick={updateStatus}>
                    Set status
                </button>
            </div>
            <div>
                <p style={{ color: color }}><b>Color: {color}</b></p>
                <button
                    className='bg-[#C084FC80] border-2 border-[#c084fc] rounded-lg p-1 m-0.5 cursor-pointer hover:bg-purple-400 hover:border-purple-600 transition'
                    type='button'
                    onClick={updateColor}>
                    Set color
                </button>
            </div>
            <div>
                <p><b>Width: {width}px</b></p>
                <p><b>Height: {height}px</b></p>
            </div>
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