import React from 'react'
import finance from "./Assets/personal-finance-45.png";
import { Link } from 'react-router';




const PersonalInfo = ({ formData, setFormData, setPage }) => {

  const handleSignUp = (e) => {
    
  }

  
  return (
    <div className="step2">
         <img 
          src={finance} 
          alt="Personal finance" 
          style={{
            width: "400px",
            height: "500px",
            color: "#F4845F"
          }} 
          />
       <form className="signup-form">
          <p style={{
            color: "#F4845F",
            marginBottom: "20px"
           }}>CREATE YOUR ACCOUNT</p> 
           <label>DATE OF BIRTH</label>
           <input
             value={formData.DOB}
             onChange={(e) => 
              setFormData({ ...formData, DOB: e.target.value })}
             id="dob"
             type="date"
             required
           />
           <label>EMPLOYMENT STATUS</label>
           <select 
             className="employment" 
             required
             value={formData.employment}
             onChange={(e) => 
              setFormData({ ...formData, employment: e.target.value })}
             >
              <option value="option 1">Employed</option>
              <option value="option 2">Unemployed</option>
              <option value="option 3">Student</option>
           </select>
           <label>GENDER</label>
           <select 
             className="gender" 
             required
             value={formData.gender}
             onChange={(e) => 
              setFormData({ ...formData, gender: e.target.value })}
             >
             <option value="option 1">male</option>
             <option value="option 2">female</option>
             <option value="option 3">rather not say</option>
           </select>
           <div className="form2-btns" style={{
            marginTop: "10px",
            display: "flex",
            gap: "3px"
           }}>
            <button
              style={{fontSize: "11px"}}
              onClick={() => {
              setPage((currpage) => currpage - 1)}} 
            >
              prev
            </button>
            <button
              style={{fontSize: "11px"}}
            >signup</button>
           </div>
           <p style={{
              marginTop: "1rem",
              color: "white"
              }}>Already have am account?
             <Link to="/login" style={{
              color: "#F4845F",
              textDecoration: "none",
              marginLeft: "5px"}}>
              LOGIN</Link>
           </p>
         </form>
        </div> 
  )
}

export default PersonalInfo