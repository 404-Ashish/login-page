import "./login.css";

function Login() {
  return (
    <div className="login-wrapper">
      <div className="glass-card">
        <div className="avatar">
  <img src="/parul-logo.jpeg" alt="Parul Sevashram Hospital" />
</div>


        <div className="input-box">
          <span>✉️</span>
          <input type="email" placeholder="Email ID" />
        </div>

        <div className="input-box">
          <span>🔒</span>
          <input type="password" placeholder="Password" />
        </div>

        <div className="options">
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <a href="#">Forgot Password?</a>
        </div>

        <button className="login-btn">LOGIN</button>
      </div>
    </div>
  );
}

export default Login;
