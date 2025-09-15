// import React, { useState } from 'react';
// import { Form, Button, Alert } from 'react-bootstrap';
// import { useDispatch } from 'react-redux';
// import { login } from '../features/auth/authSlice';
// import { useNavigate } from 'react-router-dom';

// const LoginPage = () => {
//   const [prn, setPrn] = useState('');
//   const [error, setError] = useState('');
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     // Simple validation - just check if PRN is entered
//     if (!prn.trim()) {
//       setError('Please enter your registration number');
//       return;
//     }
    
//     dispatch(login(prn));
//     navigate('/dashboard');
//   };

//   return (
//     <div className="container mt-5" style={{ maxWidth: '500px' }}>
//       <h2 className="mb-4">College Login</h2>
//       {error && <Alert variant="danger">{error}</Alert>}
      
//       <Form onSubmit={handleSubmit}>
//         <Form.Group className="mb-3">
//           <Form.Label>PRN/SRN/Staff ID</Form.Label>
//           <Form.Control
//             type="text"
//             value={prn}
//             onChange={(e) => setPrn(e.target.value)}
//             placeholder="Enter your college registration number"
//             required
//           />
//         </Form.Group>

//         <Button variant="primary" type="submit" className="w-100">
//           Login
//         </Button>
//       </Form>
//     </div>
//   );
// };

// export default LoginPage;

// import React, { useState } from 'react';
// import { Form, Button, Alert, Spinner } from 'react-bootstrap';
// import { useDispatch, useSelector } from 'react-redux';
// import { loginSuccess, loginFailure } from '../features/auth/authSlice';
// import { useNavigate } from 'react-router-dom';

// const LoginPage = () => {
//   const [prn, setPrn] = useState('');
//   const [error, setError] = useState('');
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { loading } = useSelector((state) => state.auth);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!prn.trim()) {
//       setError('Please enter your registration number');
//       return;
//     }

//     try {
//       // Simulate API call
//       await new Promise(resolve => setTimeout(resolve, 500));
      
//       // Validate PRN format (example: minimum 6 characters)
//       if (prn.length < 6) {
//         throw new Error('Invalid registration number format');
//       }

//       dispatch(loginSuccess(prn));
//       navigate('/dashboard');
//     } catch (err) {
//       dispatch(loginFailure(err.message));
//       setError(err.message);
//     }
//   };

//   return (
//     <div className="container mt-5" style={{ maxWidth: '500px' }}>
//       <h2 className="mb-4">College Login</h2>
//       {error && <Alert variant="danger">{error}</Alert>}
      
//       <Form onSubmit={handleSubmit}>
//         <Form.Group className="mb-3">
//           <Form.Label>PRN/SRN/Staff ID</Form.Label>
//           <Form.Control
//             type="text"
//             value={prn}
//             onChange={(e) => setPrn(e.target.value)}
//             placeholder="Enter your college registration number"
//             required
//             disabled={loading}
//           />
//         </Form.Group>

//         <Button 
//           variant="primary" 
//           type="submit" 
//           className="w-100"
//           disabled={loading}
//         >
//           {loading ? (
//             <Spinner as="span" animation="border" size="sm" />
//           ) : (
//             'Login'
//           )}
//         </Button>
//       </Form>
//     </div>
//   );
// };

// export default LoginPage;

// import { loginSuccess, loginFailure } from '../features/authSlice';

// import React, { useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { login } from './features/auth/authSlice';

// const LoginPage = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const dispatch = useDispatch();
//   const { loading, error } = useSelector(state => state.auth);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     dispatch(login({ email, password }));
//   };

//   return (
//     <div className="container mt-5" style={{ maxWidth: '400px' }}>
//       <h2>Login</h2>
//       {error && <div className="alert alert-danger">{error}</div>}

//       <form onSubmit={handleSubmit}>
//         <input
//           type="email"
//           placeholder="Email"
//           className="form-control mb-3"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//           disabled={loading}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           className="form-control mb-3"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//           disabled={loading}
//         />
//         <button className="btn btn-primary w-100" disabled={loading}>
//           {loading ? 'Logging in...' : 'Login'}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default LoginPage;



// import React, { useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';


// import { login } from '../features/auth/authSlice';
// const LoginPage = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const dispatch = useDispatch();
//   const { loading, error } = useSelector((state) => state.auth);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     dispatch(login({ email, password }));
//   };

//   return (
//     <div className="container mt-5" style={{ maxWidth: '400px' }}>
//       <h2>Login</h2>
//       {error && <div className="alert alert-danger">{error}</div>}

//       <form onSubmit={handleSubmit}>
//         <input
//           type="email"
//           placeholder="Email"
//           className="form-control mb-3"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//           disabled={loading}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           className="form-control mb-3"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//           disabled={loading}
//         />
//         <button className="btn btn-primary w-100" disabled={loading}>
//           {loading ? 'Logging in...' : 'Login'}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default LoginPage;

// import React, { useState } from 'react';

// function Login({ onLogin }) {
//   const [prn, setPrn] = useState('');
//   const [error, setError] = useState('');

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     if (!prn) {
//       setError('Please enter your PRN');
//       return;
//     }

//     try {
//       const res = await fetch('http://localhost:5000/api/auth/login', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ prn }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         setError(data.message || 'Login failed');
//         return;
//       }

//       // Save token to localStorage and pass user to parent
//       localStorage.setItem('token', data.token);
//       onLogin(data.user);
//     } catch (err) {
//       setError('Server error');
//     }
//   };

//   return (
//     <div style={{ maxWidth: 400, margin: 'auto' }}>
//       <h2>Login with PRN</h2>
//       <form onSubmit={handleLogin}>
//         <input
//           type="text"
//           placeholder="PRN(Pesxxxxxxxxxx)"
//           value={prn}
//           onChange={(e) => setPrn(e.target.value)}
//           style={{ width: '100%', padding: '8px' }}
//         />
//         <button type="submit" style={{ width: '100%', marginTop: 10 }}>
//           Login
//         </button>
//       </form>
//       {error && <p style={{ color: 'red' }}>{error}</p>}
//     </div>
//   );
// }

// export default Login;














// import React, { useState } from 'react';

// function Login({ onLogin }) {
//   const [prn, setPrn] = useState('');
//   const [error, setError] = useState('');
//   const [isLoading, setIsLoading] = useState(false);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError('');

//     if (!prn) {
//       setError('Please enter your PRN');
//       setIsLoading(false);
//       return;
//     }

//     // Validate PRN format (Pesxxxxxxxxxx)
//     const prnPattern = /^Pes\d{10}$/;
//     if (!prnPattern.test(prn)) {
//       setError('PRN must be in format: Pes followed by 10 digits (e.g., Pes1234567890)');
//       setIsLoading(false);
//       return;
//     }

//     try {
//       const res = await fetch('http://localhost:5000/api/auth/login', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ prn }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         setError(data.message || 'Login failed');
//         setIsLoading(false);
//         return;
//       }

//       // Save token to localStorage and pass user to parent
//       localStorage.setItem('token', data.token);
//       onLogin(data.user);
//     } catch (err) {
//       setError('Server error. Please try again later.');
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.card}>
//         <div style={styles.header}>
//           <h2 style={styles.title}>Student Login</h2>
//           <p style={styles.subtitle}>Enter your PRN to access your account</p>
//         </div>
        
//         <form onSubmit={handleLogin} style={styles.form}>
//           <div style={styles.inputContainer}>
//             <input
//               type="text"
//               placeholder="PRN (Pesxxxxxxxxxx)"
//               value={prn}
//               onChange={(e) => setPrn(e.target.value)}
//               style={styles.input}
//               disabled={isLoading}
//             />
//             <span style={styles.inputIcon}>👤</span>
//           </div>
          
//           <button 
//             type="submit" 
//             style={{
//               ...styles.button,
//               ...(isLoading ? styles.buttonLoading : {})
//             }}
//             disabled={isLoading}
//           >
//             {isLoading ? (
//               <div style={styles.spinnerContainer}>
//                 <div style={styles.spinner}></div>
//                 <span>Logging in...</span>
//               </div>
//             ) : (
//               'Login'
//             )}
//           </button>
//         </form>
        
//         {error && (
//           <div style={styles.error}>
//             <span style={styles.errorIcon}>⚠️</span>
//             {error}
//           </div>
//         )}
        
//         <div style={styles.footer}>
//           <p style={styles.helpText}>
//             Don't know your PRN? Contact administration
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     minHeight: '100vh',
//     backgroundColor: '#f5f7fa',
//     padding: '20px',
//     fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
//   },
//   card: {
//     backgroundColor: 'white',
//     borderRadius: '12px',
//     boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
//     padding: '30px',
//     width: '100%',
//     maxWidth: '400px',
//     transition: 'transform 0.3s ease, box-shadow 0.3s ease',
//   },
//   header: {
//     textAlign: 'center',
//     marginBottom: '30px'
//   },
//   title: {
//     color: '#2d3748',
//     margin: '0 0 8px 0',
//     fontSize: '24px',
//     fontWeight: '600'
//   },
//   subtitle: {
//     color: '#718096',
//     margin: '0',
//     fontSize: '14px'
//   },
//   form: {
//     width: '100%'
//   },
//   inputContainer: {
//     position: 'relative',
//     marginBottom: '20px'
//   },
//   input: {
//     width: '100%',
//     padding: '14px 14px 14px 40px',
//     border: '1px solid #e2e8f0',
//     borderRadius: '8px',
//     fontSize: '16px',
//     transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
//     boxSizing: 'border-box',
//     outline: 'none'
//   },
//   inputIcon: {
//     position: 'absolute',
//     left: '12px',
//     top: '50%',
//     transform: 'translateY(-50%)',
//     fontSize: '18px'
//   },
//   button: {
//     width: '100%',
//     padding: '14px',
//     backgroundColor: '#4299e1',
//     color: 'white',
//     border: 'none',
//     borderRadius: '8px',
//     fontSize: '16px',
//     fontWeight: '600',
//     cursor: 'pointer',
//     transition: 'background-color 0.3s ease, transform 0.2s ease',
//     outline: 'none'
//   },
//   buttonLoading: {
//     backgroundColor: '#bee3f8',
//     cursor: 'not-allowed'
//   },
//   spinnerContainer: {
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: '8px'
//   },
//   spinner: {
//     width: '18px',
//     height: '18px',
//     border: '2px solid transparent',
//     borderTop: '2px solid white',
//     borderRadius: '50%',
//     animation: 'spin 1s linear infinite'
//   },
//   error: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//     backgroundColor: '#fed7d7',
//     color: '#c53030',
//     padding: '12px 16px',
//     borderRadius: '8px',
//     marginTop: '20px',
//     fontSize: '14px'
//   },
//   errorIcon: {
//     fontSize: '16px'
//   },
//   footer: {
//     marginTop: '20px',
//     textAlign: 'center'
//   },
//   helpText: {
//     color: '#a0aec0',
//     fontSize: '12px',
//     margin: '0'
//   }
// };

// // Add CSS animation for the spinner
// const styleSheet = document.styleSheets[0];
// const keyframes = `
// @keyframes spin {
//   0% { transform: rotate(0deg); }
//   100% { transform: rotate(360deg); }
// }
// `;
// styleSheet.insertRule(keyframes, styleSheet.cssRules.length);

// export default Login;