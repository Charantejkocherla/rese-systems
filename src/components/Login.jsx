import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Login.css";

function Login() {

  const navigate = useNavigate();

  const [email,setEmail]=useState("");

  const [password,setPassword]=useState("");

  const [error,setError]=useState("");

  const handleLogin=async(e)=>{

    e.preventDefault();

    try{

      const response=await api.post("/api/auth/login",{

        email,

        password

      });

      if(response.data.success){

        localStorage.setItem(
          "token",
          response.data.token
        );

        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        navigate("/dashboard");

      }

    }
    catch(err){

      setError(
        err.response?.data?.message ||
        "Login Failed"
      );

    }

  };

  return(

    <div className="container">

      <div className="login-box">

        <h1>Rese Systems</h1>

        <p>Login to Continue</p>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button>
            Login
          </button>

        </form>

        {error && <p className="error">{error}</p>}

        <p style={{marginTop:"20px"}}>

          Don't have an account?

          <Link
            to="/register"
            style={{
              color:"#00dbde",
              marginLeft:"5px"
            }}
          >
            Register
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Login;