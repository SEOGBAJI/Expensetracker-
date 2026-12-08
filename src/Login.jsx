
import finance from "./Assets/personal-finance-45.png";
import './Login.css'
import { Link, useNavigate } from 'react-router';
import supabase from './supabase-client';
import { useState } from 'react';
const Login = () => {
  
const [loginData, setLoginData] = useState({ email: '', password: '' });
const [loading, setLoading] = useState(false);
const [message, setMessage] = useState('');

const navigate = useNavigate();

const handleLogin = async (e) => {
  e.preventDefault();
  setLoading(true);
  setMessage("");

  const { error } = await supabase.auth.signInWithPassword({
    email: loginData.email,
    password: loginData.password
  });
  setLoading(false);

  if (error) {
    setMessage(error.message);
    return;
  }
  navigate('/homepage');
}
  
  return (
    <div className="page">
     <section className="login-section">
      <h1 style={{
       color: "#F4845F",
       fontSize: "30px",
       textAlign: "center"
      }}>EXPENSETRACKER</h1>
      <div className="login-form">
        <img 
          src={finance} 
          alt="Personal finance" 
          style={{
            width: "400px",
            height: "500px",
            color: "#F4845F"
          }} 
          />
        <form className="login-input" onSubmit={handleLogin}>
          <p style={{
           textAlign: "center",
           color: "#F4845F",
           fontSize: "15px",
           marginTop: "1rem",
           marginBottom: "2rem"
          }}>LOGIN YOUR ACCOUNT</p>
          <label>EMAIL</label> 
          <input
            value={loginData.email}
            onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
            className="input"
            id="email"
            type="email"
            placeholder="Input your email"
            required
          />
          <label style={{
            marginTop: "1rem"
          }}>PASSWORD</label>
          <input
            value={loginData.password}
            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
            className="input"
            id="password"
            type="password"
            placeholder="Input your password"
            required
          />
          <p style={{
              color: "red",
              fontSize: "11px",
              marginTop:  "5px"
              }}
           >
             {message}
           </p>
          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: "5px",
              backgroundColor: "#F4845F",
              color: "white",
              border: "none",
              padding: "3px",
              borderRadius: "2px"
            }}
          >
            {loading ? "logging in.." : "login"}
          </button>
          <p style={{marginTop: "1rem"}}>
            Don't have an account?
            <Link to="/signup" style={{
              color: "#F4845F",
              textDecoration: "none",
              marginleft: "5px"}}>
              SIGNUP</Link></p>
          </form>
        </div>
       </section>
     </div>
  )
}

export default Login