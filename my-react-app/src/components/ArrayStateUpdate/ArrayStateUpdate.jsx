import { useState } from 'react'

export default function ArrayStateUpdate() {
    const [foods, setFoods] = useState([
        'Pizza',
        'Pasta',
        'Orange',
        'Meatball',
        'Bolognesa',
        'Beer',
        'Apple',
    ])

    function handleAddFood() {
        const addFood = document.getElementById('foodInput').value
        document.getElementById('foodInput').value = ''
        setFoods(f => [...f, addFood])
    }
    function handleRemoveFood(index) {
        setFoods(foods.filter((_, indx) => indx !== index))
    }

    return (
        <div className='flex flex-col justify-center items-center gap-2 border border-b-4 border-purple-500 text-[#08060d] bg-purple-300 rounded-lg p-1'>
            <h2>List of Food (Click on item to remove it)</h2>
            <ul id='foodList'>{foods.map((food, index) => <li key={index} onClick={() => handleRemoveFood(index)}>{food}</li>)}</ul>
            <input className='border border-b-4 border-purple-500 rounded-lg p-1'
                id='foodInput' type='text' placeholder='Enter the food name' />
            <span className='flex flex-row gap-2'>
                <button className='border border-b-4 border-purple-500 bg-purple-700 hover:bg-purple-300 rounded-lg p-1 cursor-pointer'
                    onClick={handleAddFood}>Add food</button>
            </span>
        </div>
    )
}