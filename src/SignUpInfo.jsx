import React from 'react'
import finance from "./Assets/personal-finance-45.png";
import { Link } from 'react-router';

const SignUpInfo = ({ formData, setFormData, setPage, message, setMessage }) => {

  const handleNext = (e) => {
    e.preventDefault();
    if(formData.password !== formData.confirmPassword) {
         setMessage("Passwords do not match");
        return;
     }
    setMessage("");
    setPage(((currpage) => currpage + 1)); 
  }
  
  return (
    <div className="step1">
         <img 
          src={finance}
          alt="Personal finance" 
          style={{
            width: "400px",
            height: "500px",
            color: "#F4845F"
          }} 
          />
         <form className="signup-form" onSubmit={handleNext}>
          <p style={{
            color: "#F4845F",
            marginBottom: "20px"
           }}>CREATE YOUR ACCOUNT</p> 
           <label>FULLNAME</label>
           <input
             value={formData.fullName}
             onChange={(e) => 
               setFormData({ ...formData, fullName: e.target.value })}
             id="fullname"
             type="text"
             placeholder="input your name"
             required
           />
           <label>EMAIL</label>
           <input
             value={formData.email}
             onChange={(e) => 
              setFormData({ ...formData, email: e.target.value })}
             id="email"
             type="email"
             placeholder="input your email"
             required
           />
           <label>PASSWORD</label>
           <input
             value={formData.password}
             onChange={(e) => 
             setFormData({ ...formData, password: e.target.value })}
             id="password"
             type="password"
             placeholder="enter password"
             required
           />
           <label>CONFIRM PASSWORD</label>
           <input
             value={formData.confirmPassword}
             onChange={(e) => 
             setFormData({ ...formData, confirmPassword: e.target.value })}
             id="confirmpassword"
             type="password"
             placeholder="confirm password"
             required
           />
           <p style={{
              color: "red",
              fontSize: "11px"
              }}
           >
             {message}
           </p>
           <button style={{
            backgroundColor: "#F4845F",
            padding: "7px",
            border: "none",
            borderRadius: "5px",
            color: "white",
            marginTop: "10px"
            }}
             type="submit"
            >
             next
            </button>
           <p style={{
              marginTop: "1rem",
              color: "white"
              }}>Already have an account?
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

export default SignUpInfo