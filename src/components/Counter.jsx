import './Counter.css'
import React, { useState } from 'react'

function Counter() {
    const [arr, setArr] = useState([])

    function addPlus() {
        setArr(prevArr => [ ...prevArr, "+"])
    }

    function addMinus() {
        setArr(prevArr => [ ...prevArr, "-"])
        // setArr(prevArr => [ ...prevArr.slice(0, -1)])
    }

    return (
        <div className="counter__wrapper">
            <button className="counter__button" onClick={addMinus}>-</button>
            <button className="counter__button" onClick={addPlus}>+</button>
            <h2 className="counter__text">{arr}</h2>
        </div>
    )
}

export default Counter