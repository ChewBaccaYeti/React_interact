import React, { useState } from 'react'
import { sculptureList } from '../../../data'

export default function Gallery() {
    const [index, setIndex] = useState(0)
    const [showMore, setShowMore] = useState(false)

    function handleClick() {
        setIndex(index + 1)
    }
    function hadnleShowMore() {
        setShowMore(!showMore)
    }

    let sculpture = sculptureList[index]

    return (
        <>
            <button type='button' onClick={handleClick}>Next</button>
            <h2>
                <i>{sculpture.name}</i>
                by {sculpture.artist}
            </h2>
            <h3>
                ({index + 1} of {sculptureList.length})
            </h3>
            <img
                src={sculpture.url}
                alt={sculpture.alt}
            />
            <button type='button' onClick={hadnleShowMore}>
                {showMore ? 'Hide' : 'Show More'}
            </button>
            {showMore && <p>{sculpture.description}</p>}
        </>
    )
}