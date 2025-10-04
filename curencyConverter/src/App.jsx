
import Curency from './components/Curency'
import useCurencyExchange from './hooks/useCurencyExchange'
import { useState } from 'react'

const App = () => {
  const [amount,setAmount]=useState(0)
  const [from,setFrom]=useState('usd');
  const [to, setTo]=useState('inr')
  const [convertAmt,setConvertAmt]=useState(0)
  let data=useCurencyExchange(from);
  const curencyList=Object.keys(data)

  const convert=()=>{
    setConvertAmt(amount*data[to])
  }

  return (
    <div className='h-screen w-screen'>
      <h1>Curency Converter</h1>
      
<form onSubmit={(e)=>{e.preventDefault();convert()
}}><Curency label="from:" curenice={from} curencyOnchange={(curency)=>setFrom(curency)} amount={amount} amountOnchange={(amount)=>setAmount(amount)} curencyList={curencyList} />
<Curency label="to:" curenice={to} curencyOnchange={(curency)=>setTo(curency)} amount={convertAmt}  curencyList={curencyList} amtinput/>
  <button type='submit'>Convert</button>

</form>


    </div>
  )
}

export default App

