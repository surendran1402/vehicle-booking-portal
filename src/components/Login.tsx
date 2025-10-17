import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    
    const users = [
      { email: 'admin@gmail.com', password: 'admin123', role: 'admin' },
      { email: 'faculty@gmail.com', password: 'faculty123', role: 'faculty' }
    ];

    console.log('Entered Email:', email);
    console.log('Entered Password:', password);

    const user = users.find(u => {
      console.log(`Checking user: ${u.email}, Password: ${u.password}`);
      return u.email === email && u.password === password;
    });

        if (user) {
          console.log('✅ Login successful!');
          localStorage.setItem('userRole', user.role);
          localStorage.setItem('isLoggedIn', 'true');
          // Navigate based on role
          if (user.role === 'admin') {
            navigate('/admin-dashboard');
          } else {
            navigate('/faculty-dashboard');
          }
        } else {
      console.log('❌ Incorrect email or password!');
      setErrorMessage('Invalid email or password');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Vehicle Booking Portal</h1>
          <p>Sign in to your account</p>
        </div>
        
        <form onSubmit={login} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email"
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="Enter your email" 
              name="email" 
              required 
            />
          </div>
  
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password"
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="Enter your password" 
              name="password" 
              required 
            />
          </div>
  
          <button type="submit" className="login-btn">Sign In</button>
        </form>
  
        {errorMessage && <div className="error-message">{errorMessage}</div>}
      </div>
    </div>
  );
};

export default Login;
