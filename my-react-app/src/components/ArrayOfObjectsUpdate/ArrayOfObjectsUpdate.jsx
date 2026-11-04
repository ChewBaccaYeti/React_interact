import React from 'react'

export default function ArrayOfObjectsUpdate() {
    const [cars, setCars] = React.useState([])
    const [carYear, setYear] = React.useState(new Date().getFullYear())
    const [carMake, setMake] = React.useState('')
    const [carModel, setModel] = React.useState('')

    const style = 'text-[#f4f3ec] border border-b-4 border-[#c084fc] rounded-lg p-4 m-2'

    function handleAddCar() {
        const newCar = { year: carYear, make: carMake, model: carModel }
        setCars(c => [...c, newCar])
    }
    function handleRemoveCar(index) {
        setCars(cars.filter((_, indx) => indx !== index))
    }
    function handleYearChange(event) {
        setYear(event.target.value)
    }
    function handleMakeChange(event) {
        setMake(event.target.value)
    }
    function handleModelChange(event) {
        setModel(event.target.value)
    }

    return (
        <div className='flex flex-col text-[#f4f3ec] gap-2 bg-[#08060d] border-2 border-[#c084fc] rounded-lg p-4 m-2'>
            <h2 className='text-[#f4f3ec]!'>
                List of Car Objects
            </h2>
            <ul>
                {cars.map((car, index) =>
                    <li key={index} onClick={() => handleRemoveCar(index)}>{car.year} {car.make} {car.model}</li>
                )}
            </ul>
            <input className={style} type='number' value={carYear} onChange={handleYearChange} /><br />
            <input className={style} type='text' value={carMake} onChange={handleMakeChange} placeholder='Enter car make' /><br />
            <input className={style} type='text' value={carModel} onChange={handleModelChange} placeholder='Enter car model' /><br />
            <button className={style} type='button' onClick={handleAddCar}>Add car</button>
        </div>
    )
};