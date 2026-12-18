import { useState } from "react";
import { Activity, ArrowRight, LockKeyhole, Mail } from "lucide-react";
import { useApp } from "../context/AppContext";
export default function Login() {
  const { login } = useApp();
  const [email, setEmail] = useState("demo@nexora.app");
  const [password, setPassword] = useState("nexora123");
  const [error, setError] = useState("");
  function submit(e) {
    e.preventDefault();
    if (!email.includes("@") || password.length < 6) { setError("Enter a valid email and a password of at least 6 characters."); return; }
    login(email);
  }
  return <div className="login-page"><div className="login-decoration decor-one"/><div className="login-decoration decor-two"/>
    <div className="login-brand"><span className="brand-mark"><Activity/></span><span>NEXORA<small>BUSINESS INTELLIGENCE</small></span></div>
    <div className="login-card"><div className="eyebrow">WELCOME BACK</div><h1>Good to see you.</h1><p className="muted">Sign in to your workspace and continue where you left off.</p>
      <form onSubmit={submit} className="form-stack"><label>Email address<div className="input-icon"><Mail size={17}/><input type="email" value={email} onChange={e => setEmail(e.target.value)} required/></div></label>
        <label>Password<div className="input-icon"><LockKeyhole size={17}/><input type="password" value={password} onChange={e => setPassword(e.target.value)} required/></div></label>
        {error && <p className="form-error">{error}</p>}<button className="primary-button full-button">Sign in to NEXORA <ArrowRight size={17}/></button>
      </form><div className="demo-hint"><strong>Demo access</strong><span>demo@nexora.app / nexora123</span></div>
    </div><p className="login-footer">© 2026 NEXORA. Business clarity, built into every workflow.</p>
  </div>;
}