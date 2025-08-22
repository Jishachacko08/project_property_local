// import React, { createContext, useContext, useState, useEffect } from 'react';
// import axios from 'axios';



// interface User {
//   id: number;
//   name: string;
//   email: string;
//   role: string;
//   avatar?: string;
//   user_type?: number;
//   permissions?: { menu: { [key: string]: boolean }; action: { [key: string]: boolean } };

// }

// interface AuthContextType {
//   user: User | null;
//   isLoading: boolean;
//   login: (email: string, password: string) => Promise<void>;
//   logout: () => void;
//   refreshUser: () => Promise<void>;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [isLoading, setIsLoading] = useState(true);






//   useEffect(() => {
//     const checkAuth = async () => {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         setIsLoading(false);
//         return;
//       }
//       try {
//         const response = await axios.get('http://127.0.0.1:8000/api/user', {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         const userData = response.data;
//         console.log('User data from API:', userData);
//         setUser({
//           ...userData,

//           role: userData.role || (userData.user_type === 1 ? 'admin' : userData.user_type === 2 ? 'property_manager' : 'user'),
//           permissions: userData.permissions || { menu: {}, action: {} },
//         });

//       } catch (error) {
//         console.error('Auth check failed:', error);
//         localStorage.removeItem('token');
//         setUser(null);
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     checkAuth();
//   }, []);


//   const login = async (email: string, password: string) => {
//     try {
//       const response = await axios.post('http://127.0.0.1:8000/api/login', { email, password });
//       const token = response.data.token;
//       localStorage.setItem('token', token);

//       // 🔁 Fetch full user details with permissions
//       const userResponse = await axios.get('http://127.0.0.1:8000/api/user', {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const userData = userResponse.data;

//       setUser({
//         ...userData,
//         role: userData.role || (userData.user_type === 1 ? 'admin' : userData.user_type === 2 ? 'property_manager' : 'user'),
//         permissions: userData.permissions || { menu: {}, action: {} },
//       });
//     } catch (error) {
//       throw new Error('Invalid credentials');
//     }
//   };



//   const logout = () => {
//     localStorage.removeItem('token');
//     setUser(null);
//   };


//   let isRefreshing = false;
// const refreshUser = async () => {
//   if (isRefreshing) return;
//   isRefreshing = true;
//   const token = localStorage.getItem('token');
//   if (!token) return;

//   try {
//     console.log('refreshUser called');
//     const res = await axios.get('http://127.0.0.1:8000/api/user', {
//       headers: { Authorization: `Bearer ${token}` }
//     });
//     const userData = res.data;
//     console.log('Refreshed user data:', userData);
//     setUser({
//       ...userData,
//       role: userData.role || (userData.user_type === 1 ? 'admin' : userData.user_type === 2 ? 'property_manager' : 'user'),
//       permissions: userData.permissions || { menu: {}, action: {} },
//     });
//   } catch (error) {
//     console.error('Failed to refresh user:', error);
//   } finally {
//     isRefreshing = false;
//   }
// };
// // const refreshUser = async () => {
// //   const token = localStorage.getItem('token');
// //   if (!token) return;

// //   try {
// //     console.log('refreshUser called'); // Debug
// //     const res = await axios.get('http://127.0.0.1:8000/api/user', {
// //       headers: { Authorization: `Bearer ${token}` }
// //     });
// //     const userData = res.data;
// //     console.log('Refreshed user data:', userData); // Debug
// //     setUser({
// //       ...userData,
// //       role: userData.role || (userData.user_type === 1 ? 'admin' : userData.user_type === 2 ? 'property_manager' : 'user'),
// //       permissions: userData.permissions || { menu: {}, action: {} },
// //     });
// //   } catch (error) {
// //     console.error('Failed to refresh user:', error);
// //     // Ensure no toast here
// //     // toast.error('Failed to refresh user'); // Remove if present
// //   }
// // };

//   return (
//     <AuthContext.Provider value={{ user, isLoading, login, logout, refreshUser }}>
//       {children}

//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };





import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  avatar?: string;
  user_type?: number;
  permissions?: { menu: { [key: string]: boolean }; action: { [key: string]: boolean } };
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUser = async (token: string) => {
    try {
      console.log('Fetching user with token:', token); // Debug
      const response = await axios.get('http://127.0.0.1:8000/api/user', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const userData = response.data;
      console.log('User data fetched:', userData); // Debug
      if (!userData.id) {
        throw new Error('Invalid user data: missing ID');
      }
      setUser({
        id: userData.id,
        name: userData.name,
        email: userData.email,
        role: userData.role || (userData.user_type === 1 ? 'admin' : userData.user_type === 2 ? 'property_manager' : 'user'),
        avatar: userData.avatar || 'user/default.jpeg',
        user_type: userData.user_type,
        permissions: userData.permissions || { menu: {}, action: {} },
      });
    } catch (error: any) {
      console.error('Failed to fetch user:', error.response?.data || error.message);
      throw error;
    }
  };

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      console.log('Auth check - Token:', token); // Debug
      if (!token) {
        console.log('No token found, setting user to null');
        setUser(null);
        setIsLoading(false);
        return;
      }
      try {
        await fetchUser(token);
      } catch (error) {
        localStorage.removeItem('token');
        setUser(null);
        toast.error('Session expired, please log in again');
      } finally {
        setIsLoading(false);
      }
    };
    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/login', { email, password });
      const token = response.data.token;
      console.log('Login successful, token:', token); // Debug
      localStorage.setItem('token', token);
      await fetchUser(token);
    } catch (error: any) {
      console.error('Login failed:', error.response?.data || error.message);
      throw new Error(error.response?.data?.message || 'Invalid credentials');
    }
  };

  const logout = () => {
    console.log('Logging out, removing token'); // Debug
    localStorage.removeItem('token');
    setUser(null);
  };

  const refreshUser = async () => {
    const token = localStorage.getItem('token');
    console.log('Refresh user - Token:', token); // Debug
    if (!token) {
      console.log('No token found, setting user to null');
      setUser(null);
      return;
    }
    try {
      await fetchUser(token);
    } catch (error: any) {
      console.error('Failed to refresh user:', error.response?.data || error.message);
      localStorage.removeItem('token');
      setUser(null);
      toast.error('Session expired, please log in again');
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
