import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap'


function Counter() {

    const[counter,setCounter]=useState(0)
    
        useEffect(() => {
    const interval = setInterval(() => {
      setCounter((prevCounter) => prevCounter + 1);
    }, 1000); 

    
    return () => clearInterval(interval);
  }, []);


    
    
    function reset(){
        setCounter(0)
    }
  return (
    <div className="container border"style={{marginTop:'150px'}}>
        <div className="text-center mb-5" >
             <h1 className='mt-4 text-warning'>Counter Application</h1>
             <h1 className='mt-4'>{counter}</h1>
             <Button variant="danger" className='mt-4' onClick={reset}>Reset</Button>

        </div>
       
    </div>
    
  )
}


export default Counter
