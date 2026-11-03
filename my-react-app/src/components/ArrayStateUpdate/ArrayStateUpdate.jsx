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
        <div className='flex flex-col text-[#f4f3ec] gap-2 bg-[#08060d] border-2 border-[#c084fc] rounded-lg p-4 m-2'>
            <h2>List of Food (Click on item to remove it)</h2>
            <ul id='foodList'>{foods.map((food, index) => <li key={index} onClick={() => handleRemoveFood(index)}>{food}</li>)}</ul>
            <input className='border border-b-4 border-[#c084fc] rounded-lg p-1'
                id='foodInput' type='text' placeholder='Enter the food name' />
            <span className='flex flex-row gap-2'>
                <button className='bg-[#C084FC80] border-2 border-[#c084fc] rounded-lg p-1 m-0.5 cursor-pointer hover:bg-purple-400 hover:border-purple-600 transition'
                    onClick={handleAddFood}>Add food</button>
            </span>
        </div>
    )
}