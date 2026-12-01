import {useState} from "react";

function Counter(){
    const [count, setCount] = useState(0)
    
    function handleIncrement(){
        setCount((previousCount) => previousCount + 1)
    }
    function handleReset(){
    setCount(0)
    }
    return(
        <div>
            <p>Contador: {count}</p>
            <div className="actions">
                <button type="button" onClick={handleIncrement}></button>
            <button type="button" onClick={handleIncrement}>
                Sumar 1
            </button>
            <button type="button" onClick={handleReset}>
                Reiniciar
            </button>
            </div>
        </div>
    )
}


export default Counter