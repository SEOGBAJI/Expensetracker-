
import finance from "./Assets/personal-finance-45.png";
import { Link } from 'react-router';
import supabase from './supabase-client';
import { useState } from 'react';



const PersonalInfo = ({ formData, setFormData, setPage, message, setMessage }) => {
const [loading, setLoading] = useState(false);

  
const handleSignUp = async (e) => {
  e.preventDefault()
  setLoading(true);
  setMessage("");

  const { data, error } = await supabase.auth.signUp({
    email: formData.email,
    password: formData.password,
  }); 

  if (error) {
    setMessage(error.message);
    setLoading(false);
    return;
  }

  const { error: insertError } = await supabase.from('Formdetails').insert({
    User_id: data.user.id,
    Fullname: formData.fullName,
    Gender: formData.gender,
    'Date-of-birth': formData.DOB,
    Employment: formData.employment,
  });
  setLoading(false);
  
  if(insertError) {
    setMessage(insertError.message);
    return;
  }
  setMessage("account created successfuly")
}

  
  return (
    <div className="step2">
         <img 
          className="sign-img"
          src={finance} 
          alt="Personal finance" 
          style={{
            width: "400px",
            height: "500px",
            color: "#F4845F"
          }} 
          />
       <form className="signup-form" onSubmit={handleSignUp}>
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
              <option value="">select employment status</option>
              <option value="employed">Employed</option>
              <option value="unemployed">Unemployed</option>
              <option value="student">Student</option>
           </select>
           <label>GENDER</label>
           <select 
             className="gender" 
             required
             value={formData.gender}
             onChange={(e) => 
              setFormData({ ...formData, gender: e.target.value })}
             >
             <option value="">select your gender</option>
             <option value="male">male</option>
             <option value="female">female</option>
             <option value="rather not say">rather not say</option>
           </select>
           <p style={{
              color: "red",
              fontSize: "11px",
              marginTop:  "5px"
              }}
           >
             {message}
           </p>
           <div className="form2-btns" style={{
            marginTop: "10px",
            display: "flex",
            gap: "3px"
           }}>
            <button
              type="button"
              style={{fontSize: "11px"}}
              onClick={() => {
              setPage((currpage) => currpage - 1)}} 
            >
              prev
            </button>
            <button
              type="submit"
              disabled={loading}
              style={{fontSize: "11px"}}
            >
              {loading ? 'creating account...' : 'sign up'}</button>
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