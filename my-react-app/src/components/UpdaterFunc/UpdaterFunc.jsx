import React from 'react'

export default function UpdaterFunc() {
    const [count, setCount] = React.useState(0)

    const btnStyle = 'border-2 border-blue-500 rounded-lg bg-amber-300 text-blue-500 hover:bg-amber-500 hover:border-blue-700 hover:text-blue-700 cursor-pointer m-1 p-0.5'

    function increment() {
        setCount(prevCount => prevCount + 1)
        setCount(prevCount => prevCount + 1)
        setCount(prevCount => prevCount + 1)
    }

    function decrement() {
        setCount(count => count - 1)
        setCount(count => count - 1)
        setCount(count => count - 1)
    }

    function reset() {
        setCount(0)
    }

    return (
        <div className='m-1 p-0.5 border-2 border-amber-500 rounded-lg bg-blue-300'>
            <span>Count: {count}</span>
            <div className='flex flex-row justify-center items-center gap-2'>
                <button className={btnStyle} onClick={decrement}>decrement</button>
                <button className={btnStyle} onClick={reset}>reset</button>
                <button className={btnStyle} onClick={increment}>increment</button>
            </div>
        </div>
    )
};