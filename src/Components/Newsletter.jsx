import React, { useState } from 'react';
import "./Newsletter.css";
import { BsEnvelopeFill } from "react-icons/bs";
export default function Newsletter() {
 const [showMessage, setShowMessage] = useState(false);
 
    return (
   
    <section
    
      className=" Newsletter"
      id=" Newsletter"
      style={{
        backgroundImage: "url('/background3.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "0vh",
        display: "flex",
        alignItems: "center",
        padding: "20vh",
        color: "white",
        
      }}
    >
        <div className='News-icon'>
         <BsEnvelopeFill  size={60} color="#072e22"  />    
</div>
      <div className='Newsletter-text' >
       
       <div className='News-text'>
      

            <h1 className=" Newsletter-description">
        Join Our Newsletter 
</h1>
 
<p className='Newsletter-p2'>Get the latest updates and exclusive offers</p>

       </div>
 
<div className='News-input'>
    <input placeholder='Youer email address' type="text" className='input' />
<button   onClick={() => setShowMessage(true)}   className=" Newsletter-btn">Subscribe</button>
{showMessage && (
  <p className="success-message">
    تم الاشتراك بنجاح ❤️
  </p>
)}
</div>
</div>



    </section>
    
  );
  
}