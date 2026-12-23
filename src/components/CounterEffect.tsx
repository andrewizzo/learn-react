import { useEffect, useState } from "react";

function CounterEffect(){

    const [count,setCount] = useState(0)
    useEffect(() => {
        console.log('Il contatore è cambiato:',count);
    },[count])

    // useEffect(() => {
    //     console.log('effect eseguito');
    // },[])

    return(
        <>
            <h1>{count}</h1>
            <button onClick={() => {setCount(prevCount => prevCount + 1)}}>Incrementa</button>
            <button onClick={() => {setCount(prevCount => prevCount > 0 ? prevCount - 1 : 0)}}>Decrementa</button>
        </>
    )
}

export default CounterEffect