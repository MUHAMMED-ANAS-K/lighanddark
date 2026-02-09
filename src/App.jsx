import React, { useState } from 'react'
import './App.css'
function App() {
  const [theam,setTheam]= useState("light")
 let fun = ()=>{
    setTheam(theam === 'light' ? 'dark' : 'light')
  }

  return (
    <div>
     <div className={theam === 'light' ? 'bdy' : 'bdy-dark' }>
      <h1>Hello anas</h1>
      <button onClick={fun}>click</button>
    </div>
 
      
    </div>
  )
}

export default App