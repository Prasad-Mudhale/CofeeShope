import React from "react";

function AdminLogin({ username, setUsername, password, setPassword, loginError, handleLogin }) {
  return (
    <section className="login-form-wrapper">
      <div className="login-card">
        <h2>Admin Authentication</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          {loginError && <p className="error-message">{loginError}</p>}
          <button type="submit" className="login-btn">Sign In</button>
        </form>
      </div>
    </section>
  );
}

export default AdminLogin;