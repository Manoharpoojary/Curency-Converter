
import { useState,useEffect } from "react"


const useCurencyExchange = (curency='usd') => {

    const [data,setData]=useState({})
    useEffect(()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${curency}.json`)
        .then(res=>res.json())
        .then(res=>setData(res[curency]))
    },[curency])
    return data
}

export default useCurencyExchange