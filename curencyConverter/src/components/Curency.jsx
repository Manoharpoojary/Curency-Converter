import React from 'react'

const Curency = ({
    label,curenice,curencyOnchange,amount,amountOnchange,curencyList=[],amtinput=false
}) => {
  return (
    <div>
        <label>:{label}</label>
        <input type='number' value={amount} disabled={amtinput} onChange={(e)=>amountOnchange && amountOnchange(Number(e.target.value))}></input>
        <select value={curenice} onChange={(e)=>curencyOnchange && curencyOnchange(e.target.value)}>
            {curencyList.map((curency)=>(<option key={curency} value={curency}>{curency}</option>))}
        </select>
    </div>
  )
}

export default Curency