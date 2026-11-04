import React from 'react'

export default function UpdaterFunc() {
    const [count, setCount] = React.useState(0)
    const [car, setCar] = React.useState({
        year: 2007,
        make: 'Seat',
        model: 'Altea XL',
        owner: 'Venedykt',
    })

    const btnStyle = 'border-2 border-blue-500 rounded-lg bg-amber-300 hover:bg-amber-500 hover:border-blue-700 hover:text-blue-700 cursor-pointer p-1'
    const inputStyle = 'border-2 border-blue-500 rounded-lg bg-amber-300 p-1'

    function handleYearChange(event) {
        setCar({ ...car, year: event.target.value })
    }

    function handleMakeChange(event) {
        setCar(car => ({ ...car, make: event.target.value }))
    }
    function handleModelChange(event) {
        setCar(c => ({ ...car, model: event.target.value }))
    }
    function handleOwnerChange(event) {
        setCar(prevCar => ({ ...car, owner: event.target.value }))
    }

    function increment() {
        setCount(prevCount => prevCount + 1)
    }
    function double() {
        setCount(prevCount => prevCount * 2)
    }
    function decrement() {
        setCount(count => count - 1)
    }
    function substract() {
        setCount(count => count / 2)
    }
    function reset() {
        setCount(0)
    }

    return (
        <div className='flex flex-col gap-2 p-4 m-2 text-[#08060d] border-2 border-amber-500 rounded-lg bg-blue-300 shadow-lg'>
            <span className='underline'>Count: {count}</span>
            <div className='flex flex-row justify-center items-center gap-2'>
                <button button className={btnStyle} onClick={substract}>substract [/2]</button >
                <button button className={btnStyle} onClick={decrement}>decrement [-1]</button >
                <button className={btnStyle} onClick={reset}>reset [0]</button>
                <button className={btnStyle} onClick={increment}>increment [+1]</button>
                <button className={btnStyle} onClick={double}>double [*2]</button>
            </div>
            <div className='flex flex-col justify-center items-center gap-2'>
                <span className='overline'>Your current car, {car.owner}, is a {car.make} {car.model} of {car.year} year.</span>
                <input className={inputStyle}
                    type='number' value={car.year} onChange={handleYearChange} />
                <input className={inputStyle}
                    type='text' value={car.make} onChange={handleMakeChange} />
                <input className={inputStyle}
                    type='text' value={car.model} onChange={handleModelChange} />
                <input className={inputStyle}
                    type='text' value={car.owner} onChange={handleOwnerChange} />
            </div>
        </div >
    )
};