// import React, { useState, useEffect } from 'react';
// import { Building, Lock, Mail, Eye, EyeOff, X, Loader2 } from 'lucide-react';
// import { useAuth } from '../contexts/AuthContext';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';
// const Login: React.FC = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [showForgotPassword, setShowForgotPassword] = useState(false);
//   const [resetEmail, setResetEmail] = useState('');
//   const [resetLoading, setResetLoading] = useState(false);
//   const [resetMessage, setResetMessage] = useState('');
//   const [newPassword, setNewPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [showResetPassword, setShowResetPassword] = useState(false);
//   const [resetToken, setResetToken] = useState('');
//   const { login } = useAuth();
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [loginError, setLoginError] = useState(''); 

//   // Check for token and email in URL query parameters
//   useEffect(() => {
//     const searchParams = new URLSearchParams(location.search);
//     const token = searchParams.get('token');
//     const emailParam = searchParams.get('email');

//     if (token && emailParam) {
//       setResetToken(token);
//       setResetEmail(emailParam);
//       setShowResetPassword(true);
//     } else {
//       setShowResetPassword(false);
//       setResetToken('');
//       setResetEmail('');
//     }
//   }, [location.search]);

//   // const handleSubmit = async (e: React.FormEvent) => {
//   //   e.preventDefault();
//   //   setIsLoading(true);
//   //   setResetMessage('');

//   //   try {
//   //     await login(email, password);

//   //   } catch (error) {
//   //     console.error('Login failed:', error);
//   //     setResetMessage('Invalid credentials');
//   //   } finally {
//   //     setIsLoading(false);
//   //   }
//   // };
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setLoginError(''); // Clear previous login errors

//     try {
//       await login(email, password);
//       toast.success('Login successful!'); // Explicit success toast
//     } catch (error) {
//       console.error('Login failed:', error);
//       setLoginError('Invalid email or password');
//       toast.error('Invalid email or password');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleForgotPassword = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setResetLoading(true);
//     setResetMessage('');

//     try {
//       const response = await fetch('http://localhost:8000/api/password/email', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email: resetEmail }),
//       });

//       const data = await response.json();
//       setResetMessage(data.message);
//       if (response.ok) {
//         setResetEmail('');
//       }
//     } catch (error) {
//       setResetMessage('Failed to send reset link. Please try again.');
//     } finally {
//       setResetLoading(false);
//     }
//   };

//   const handleResetPassword = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setResetLoading(true);
//     setResetMessage('');

//     if (newPassword !== confirmPassword) {
//       setResetMessage('Passwords do not match.');
//       setResetLoading(false);
//       return;
//     }

//     try {
//       const response = await fetch('http://localhost:8000/api/password/reset', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           email: resetEmail,
//           token: resetToken,
//           password: newPassword,
//           password_confirmation: confirmPassword,
//         }),
//       });

//       const data = await response.json();
//       setResetMessage(data.message);
//       if (response.ok) {
//         setShowResetPassword(false);
//         setNewPassword('');
//         setConfirmPassword('');
//         setResetEmail('');
//         setResetToken('');
//         navigate('/login', { replace: true }); // Clear query params after reset
//       }
//     } catch (error) {
//       setResetMessage('Failed to reset password. Please try again.');
//     } finally {
//       setResetLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
//       <div className="max-w-md w-full space-y-8">
//         <div className="bg-white rounded-2xl shadow-xl p-8">
//           <div className="text-center mb-8">
//             <div className="flex justify-center mb-4">
//               <div className="bg-blue-600 rounded-full p-3">
//                 <Building className="h-8 w-8 text-white" />
//               </div>
//             </div>
//             <h2 className="text-3xl font-bold text-gray-900">RentManager</h2>
//             <p className="mt-2 text-gray-600">
//               {showResetPassword ? 'Reset your password' : 'Sign in to your account'}
//             </p>
//           </div>

//           {/* {!showResetPassword && (
//             <div className="bg-blue-50 rounded-lg p-4 mb-6">
//               <h3 className="text-sm font-medium text-blue-900 mb-2">Demo Credentials:</h3>
//               <div className="space-y-1 text-sm text-blue-800">
//                 <div>Admin: admin@example.com</div>
//                 <div>User: user@example.com</div>
//                 <div>Password: any password</div>
//               </div>
//             </div>
//           )} */}

//           {showResetPassword ? (
//             <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//               <div className="bg-white rounded-lg p-6 w-full max-w-md">
//                 <div className="flex justify-between items-center mb-4">
//                   <h3 className="text-lg font-semibold">Reset Password</h3>
//                   <button
//                     onClick={() => {
//                       setShowResetPassword(false);
//                       setResetEmail('');
//                       setResetToken('');
//                       navigate('/login', { replace: true });
//                     }}
//                   >
//                     <X className="h-5 w-5 text-gray-600" />
//                   </button>
//                 </div>
//                 <form onSubmit={handleResetPassword} className="space-y-6">
//                   <div>
//                     <label htmlFor="new-password" className="block text-sm font-medium text-gray-700 mb-2">
//                       New Password
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <Lock className="h-5 w-5 text-gray-400" />
//                       </div>
//                       <input
//                         id="new-password"
//                         type={showPassword ? 'text' : 'password'}
//                         value={newPassword}
//                         onChange={(e) => setNewPassword(e.target.value)}
//                         className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
//                         placeholder="Enter new password"
//                         required
//                       />
//                       <button
//                         type="button"
//                         onClick={() => setShowPassword(!showPassword)}
//                         className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
//                       >
//                         {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                       </button>
//                     </div>
//                   </div>

//                   <div>
//                     <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700 mb-2">
//                       Confirm Password
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <Lock className="h-5 w-5 text-gray-400" />
//                       </div>
//                       <input
//                         id="confirm-password"
//                         type={showPassword ? 'text' : 'password'}
//                         value={confirmPassword}
//                         onChange={(e) => setConfirmPassword(e.target.value)}
//                         className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
//                         placeholder="Confirm new password"
//                         required
//                       />
//                     </div>
//                   </div>

//                   {resetMessage && (
//                     <p className={`text-sm ${resetMessage.includes('Failed') ? 'text-red-600' : 'text-green-600'}`}>
//                       {resetMessage}
//                     </p>
//                   )}

//                   <div className="flex justify-end space-x-2">
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setShowResetPassword(false);
//                         setResetEmail('');
//                         setResetToken('');
//                         navigate('/login', { replace: true });
//                       }}
//                       className="px-4 py-2 text-gray-600 hover:text-gray-800"
//                     >
//                       Cancel
//                     </button>
//                     <button
//                       type="submit"
//                       disabled={resetLoading}
//                       className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
//                     >
//                       {resetLoading ? 'Resetting...' : 'Reset Password'}
//                     </button>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           ) : (
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div>
//                 <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
//                   Email Address
//                 </label>
//                 <div className="relative">
//                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                     <Mail className="h-5 w-5 text-gray-400" />
//                   </div>
//                   <input
//                     id="email"
//                     type="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
//                     placeholder="Enter your email"
//                     required
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
//                   Password
//                 </label>
//                 <div className="relative">
//                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                     <Lock className="h-5 w-5 text-gray-400" />
//                   </div>
//                   <input
//                     id="password"
//                     type={showPassword ? 'text' : 'password'}
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
//                     placeholder="Enter your password"
//                     required
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
//                   >
//                     {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                   </button>
//                 </div>
//               </div>

//               <div className="flex justify-end">
//                 <button
//                   type="button"
//                   onClick={() => setShowForgotPassword(true)}
//                   className="text-sm text-blue-600 hover:text-blue-800"
//                 >
//                   Forgot Password?
//                 </button>
//               </div>

//               <button
//                 type="submit"
//                 disabled={isLoading}
//                 className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
//               >
//                 {isLoading ? 'Signing in...' : 'Sign In'}
//               </button>
//               <div className="flex justify-center">
//                     <button
//                       type="button"
//                       onClick={() => navigate('/register')}
//                       className="w-full mt-4 text-sm font-medium text-blue-600 hover:text-blue-800 bg-white border border-blue-600 py-3 px-4 rounded-lg hover:bg-blue-50 transition-colors"
//                     >
//                       New User? Sign up.
//                     </button>
//                   </div>
//             </form>
//           )}

//           {showForgotPassword && (
//             <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//               <div className="bg-white rounded-lg p-6 w-full max-w-md">
//                 <div className="flex justify-between items-center mb-4">
//                   <h3 className="text-lg font-semibold">Reset Password</h3>
//                   <button onClick={() => setShowForgotPassword(false)}>
//                     <X className="h-5 w-5 text-gray-600" />
//                   </button>
//                 </div>
//                 <form onSubmit={handleForgotPassword} className="space-y-4">
//                   <div>
//                     <label htmlFor="reset-email" className="block text-sm font-medium text-gray-700 mb-2">
//                       Email Address
//                     </label>
//                     <input
//                       id="reset-email"
//                       type="email"
//                       value={resetEmail}
//                       onChange={(e) => setResetEmail(e.target.value)}
//                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                       placeholder="Enter your email"
//                       required
//                     />
//                   </div>
//                   {resetMessage && (
//                     <p className={`text-sm ${resetMessage.includes('Failed') ? 'text-red-600' : 'text-green-600'}`}>
//                       {resetMessage}
//                     </p>
//                   )}
//                   <div className="flex justify-end space-x-2">
//                     <button
//                       type="button"
//                       onClick={() => setShowForgotPassword(false)}
//                       className="px-4 py-2 text-gray-600 hover:text-gray-800"
//                     >
//                       Cancel
//                     </button>
//                     <button
//                       type="submit"
//                       disabled={resetLoading}
//                       className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
//                     >
//                       {resetLoading ? 'Sending...' : 'Send Reset Link'}
//                     </button>
//                   </div>
                  
//                 </form>
//               </div>
//             </div>
//           )}

//           <div className="mt-8 text-center">
//             <p className="text-sm text-gray-600">
//               Property rental management made simple
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;














import React, { useState, useEffect } from 'react';
import { Building, Lock, Mail, Eye, EyeOff, X, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetMessage, setResetMessage] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [resetToken, setResetToken] = useState('');
  const [loginError, setLoginError] = useState('');
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Check for token and email in URL query parameters
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const token = searchParams.get('token');
    const emailParam = searchParams.get('email');

    if (token && emailParam) {
      setResetToken(token);
      setResetEmail(emailParam);
      setShowResetPassword(true);
    } else {
      setShowResetPassword(false);
      setResetToken('');
      setResetEmail('');
    }
  }, [location.search]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginError('');

    try {
      await login(email, password);
      toast.success('Login successful!');
    } catch (error) {
      console.error('Login failed:', error);
      setLoginError('Invalid email or password');
      toast.error('Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetLoading(true);
    setResetMessage('');

    try {
      const response = await fetch('http://localhost:8000/api/password/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: resetEmail }),
      });

      const data = await response.json();
      setResetMessage(data.message);
      if (response.ok) {
        setResetEmail('');
      }
    } catch (error) {
      setResetMessage('Failed to send reset link. Please try again.');
    } finally {
      setResetLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetLoading(true);
    setResetMessage('');

    if (newPassword !== confirmPassword) {
      setResetMessage('Passwords do not match.');
      setResetLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/api/password/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: resetEmail,
          token: resetToken,
          password: newPassword,
          password_confirmation: confirmPassword,
        }),
      });

      const data = await response.json();
      setResetMessage(data.message);
      if (response.ok) {
        setShowResetPassword(false);
        setNewPassword('');
        setConfirmPassword('');
        setResetEmail('');
        setResetToken('');
        navigate('/login', { replace: true });
      }
    } catch (error) {
      setResetMessage('Failed to reset password. Please try again.');
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="bg-blue-600 rounded-full p-3">
                <Building className="h-8 w-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">RentManager</h2>
            <p className="mt-2 text-gray-600">
              {showResetPassword ? 'Reset your password' : 'Sign in to your account'}
            </p>
          </div>

          {showResetPassword ? (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 w-full max-w-md">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Reset Password</h3>
                  <button
                    onClick={() => {
                      setShowResetPassword(false);
                      setResetEmail('');
                      setResetToken('');
                      navigate('/login', { replace: true });
                    }}
                  >
                    <X className="h-5 w-5 text-gray-600" />
                  </button>
                </div>
                <form onSubmit={handleResetPassword} className="space-y-6">
                  <div>
                    <label htmlFor="new-password" className="block text-sm font-medium text-gray-700 mb-2">
                      New Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="new-password"
                        type={showPassword ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="Enter new password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700 mb-2">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="confirm-password"
                        type={showPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="Confirm new password"
                        required
                      />
                    </div>
                  </div>

                  {resetMessage && (
                    <p className={`text-sm ${resetMessage.includes('Failed') ? 'text-red-600' : 'text-green-600'}`}>
                      {resetMessage}
                    </p>
                  )}

                  <div className="flex justify-end space-x-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowResetPassword(false);
                        setResetEmail('');
                        setResetToken('');
                        navigate('/login', { replace: true });
                      }}
                      className="px-4 py-2 text-gray-600 hover:text-gray-800"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={resetLoading}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center"
                    >
                      {resetLoading ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin mr-2" />
                          Resetting...
                        </>
                      ) : (
                        'Reset Password'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(true)}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  Forgot Password?
                </button>
              </div>

              {loginError && (
                <p className="text-sm text-red-600">{loginError}</p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin mr-2" />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => navigate('/register')}
                  className="w-full mt-4 text-sm font-medium text-blue-600 hover:text-blue-800 bg-white border border-blue-600 py-3 px-4 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  New User? Sign up.
                </button>
              </div>
            </form>
          )}

          {showForgotPassword && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 w-full max-w-md">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Reset Password</h3>
                  <button onClick={() => setShowForgotPassword(false)}>
                    <X className="h-5 w-5 text-gray-600" />
                  </button>
                </div>
                <form onSubmit={handleForgotPassword} className="space-y-4">
                  <div>
                    <label htmlFor="reset-email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      id="reset-email"
                      type="email"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                  {resetMessage && (
                    <p className={`text-sm ${resetMessage.includes('Failed') ? 'text-red-600' : 'text-green-600'}`}>
                      {resetMessage}
                    </p>
                  )}
                  <div className="flex justify-end space-x-2">
                    <button
                      type="button"
                      onClick={() => setShowForgotPassword(false)}
                      className="px-4 py-2 text-gray-600 hover:text-gray-800"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={resetLoading}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center"
                    >
                      {resetLoading ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin mr-2" />
                          Sending...
                        </>
                      ) : (
                        'Send Reset Link'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Property rental management made simple
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;