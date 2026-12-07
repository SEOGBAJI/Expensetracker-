import { useState } from 'react'
import './SignUp.css'
import PersonalInfo from './PersonalInfo';
import SignUpInfo from './SignUpInfo';


const SignUp = () => {
  const [message, setMessage] = useState("");
  const [page, setPage] = useState(0);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    DOB: "",
    employment: ""
  })
  
  const formTitles = ["Sign Up", "Personal Info"]

  const pageDisplay = () => {
    if (page === 0) {
      return <SignUpInfo 
      formData={formData} 
      setFormData={setFormData} 
      page={page}
      setPage={setPage}
      message={message}
      setMessage={setMessage}
      />
    } else {
      return <PersonalInfo
       formData={formData} 
       setFormData={setFormData}
       page={page}
       setPage={setPage}
       message={message}       
       setMessage={setMessage}
     />
    }
  }
  return (
    <main className="signup-page">
      <div className="signup-section">
        <h1 style={{
         color: "#F4845F",
         fontSize: "30px",
         textAlign: "center",
         marginTop: "1rem"
        }}>EXPENSETRACKER</h1>
        <div className="progressbar">
          <div style={{width: page === 0 ? "50%" : "100%"}}></div>
        </div>
        <div className="signup-header"
          style={{
            color: "#F4845F"
          }}>
          {formTitles[page]}
        </div>
        <div className="body">{pageDisplay()}</div>
        
      </div>
    </main>
  )
}

export default SignUp 