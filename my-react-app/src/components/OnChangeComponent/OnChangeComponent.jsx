import React, { useState } from 'react'

function OnChangeComponent() {
    const [name, setName] = useState('Guest')
    const [quantity, setQuantity] = useState(0)
    const [comment, setComment] = useState('')
    const [payment, setPayment] = useState('Select an option')
    const [shipping, setShipping] = useState('Delivery')

    function handleNameChange(event) {
        setName(event.target.value)
    }
    function handleQuantityChange(event) {
        setQuantity(event.target.value)
    }
    function handleCommentChange(event) {
        setComment(event.target.value)
    }
    function handlePaymentChange(event) {
        setPayment(event.target.value)
    }
    function handleShippingChange(event) {
        setShipping(event.target.value)
    }

    return (
        <div className='flex flex-col text-[#f4f3ec] gap-2 bg-[#08060d] border-2 border-[#c084fc] rounded-lg p-4 m-2'>
            <ul className='flex flex-col gap-2 justify-center items-center'>
                <li className='flex flex-col gap-2'>
                    <label for='name'>My name is {name}</label>
                    <input
                        className='border border-b-4 border-[#c084fc] rounded-lg p-4 m-2'
                        id='name' type='text' value={name} onChange={handleNameChange} />
                </li>
                <li className='flex flex-col gap-2'>
                    <label for='quantity'>My quantity is {quantity}</label>
                    <input
                        className='border border-b-4 border-[#c084fc] rounded-lg p-4 m-2'
                        id='quantity' type='number' value={quantity} onChange={handleQuantityChange} />
                </li>
                <li className='flex flex-col gap-2'>
                    <label for='comment'>My comment is {comment}</label>
                    <textarea
                        className='border border-b-4 border-[#c084fc] rounded-lg p-4 m-2'
                        id='comment' type='text' spellCheck='true' placeholder='Leave a comment.' value={comment} onChange={handleCommentChange} />
                </li>
                <li className='flex flex-col gap-2'>
                    <label for='payment'>Select an option: </label>
                    <select
                        className='border border-b-4 border-[#c084fc] rounded-lg p-4 m-2'
                        id='payment' value={payment} onChange={handlePaymentChange}>
                        <option value=''>Select an option</option>
                        <option value='Visa'>Visa</option>
                        <option value='MasterCard'>MasterCard</option>
                        <option value='Debit'>Debit</option>
                        <option value='Giftcard'>Giftcard</option>
                    </select>
                    <span className='border border-b-4 border-[#c084fc] rounded-lg p-4 m-2'>
                        {payment}
                    </span>
                </li>
                <li className='flex flex-col gap-2'>
                    <label>Pick Up[
                        <input
                            type='radio' value='Pick Up'
                            checked={shipping === 'Pick Up'}
                            onChange={handleShippingChange} />]
                    </label>
                    <label>Delivery[
                        <input
                            type='radio' value='Delivery'
                            checked={shipping === 'Delivery'}
                            onChange={handleShippingChange} />]
                    </label>
                    <label>Exchange[
                        <input
                            type='radio' value='Exchange'
                            checked={shipping === 'Exchange'}
                            onChange={handleShippingChange} />]
                    </label>
                    <span className='border border-b-4 border-[#c084fc] rounded-lg p-4 m-2'>
                        {shipping}
                    </span>
                </li>
            </ul>
        </div>
    )
};
export default OnChangeComponent;
