import React, { useState } from 'react'

function Color() {
    const [btnStyle,setBtnStyle]= useState({height:'100vh', backgroundColor:''})
    const colorChange = (btncolor) =>{
        setBtnStyle({height:'100vh', backgroundColor: btncolor})
    }
  return (
    <div style={btnStyle}>
        <h1 className='text-center p-5' style={{fontSize:'50px',fontFamily:'serif'}}>BACKGROUND COLOR CHANGER</h1>
           <div style={{height:'50vh'}} className='d-flex align-items-center justify-content-center gap-5'>
            <button onClick={()=>{colorChange('brown')}} style={{backgroundColor:'white'}} className="btn border border-dark border-2 rounded-2 ">RED</button>
            <button onClick={()=>{colorChange('cyan')}} style={{backgroundColor:'white'}} className="btn border border-dark border-2 rounded-2 ">BLUE</button>
            <button onClick={()=>{colorChange('green')}} style={{backgroundColor:'white'}} className="btn border border-dark border-2 rounded-2 ">GREEN</button> 
            <button onClick={()=>{colorChange('purple')}} style={{backgroundColor:'white'}} className="btn border border-dark border-2 rounded-2 ">PURPLE</button> 
           </div>
    </div>
  )
}

export default Color