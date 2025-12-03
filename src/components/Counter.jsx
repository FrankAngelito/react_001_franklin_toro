import { useState } from 'react'

function Counter(){
    const [index, setIndex] = useState(0)

    function fib(n){
        if(n === 0) return 0;
        if(n === 1) return 1;
        
        let a = 0, b = 1;
        for(let i = 2; i<=n; i++){
            const next = a + b;
            a= b;
            b = next;
        }
        return b;
    }
    const count = fib(index);


    return (
        <div className='counter'>
            <h2>Fibo: {count} </h2>
            <div className='buttons'>
                <button onClick={() => setIndex(0)}>Reset</button>
                <button onClick={() => setIndex(prev => prev+1)}>+</button>
            </div>
        </div>
    );

}

export default Counter;