// this file maanages auth/user states
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import {
  signup as signupApi, 
  login as loginApi,
  logout as logoutApi,
  type User,
  type LoginData,
  type SignupData,
} from "../api/authApi";

// context structure
interface AuthContextTypes {
    user: User | null;
    isLoading: boolean;
    isAuthenticated: boolean;

    login: (credential : LoginData) => Promise<void>;
    signup: (credential : SignupData) => Promise<void>;
    logout: () => Promise<void>;
}




const AuthContext = createContext<AuthContextTypes | undefined>(undefined);


interface AuthProviderProp {
    children: ReactNode;
}

export const AuthProvider = ({children} : AuthProviderProp) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const isAuthenticated = !!user;

    const login = async (credential : LoginData) : Promise<void> => {
        try {
            setIsLoading(true);

            // call the api
            const response = await loginApi(credential);
            if (response.success && response.data) {
                setUser(response.data)
            } else {
                throw new Error(response.message || "Logiv failed")
            }
        } catch (error: any) {
            setUser(null);
            throw error;
        } finally {
            setIsLoading(false)
        }
    };

    const signup = async (userData: SignupData): Promise<void> => {
        try {
            setIsLoading(true);

            const response = await signupApi(userData);
            if (response.success && response.data) {
                setUser(response.data)
            } else {
                throw new Error(response.message || "Signup failed");
            }
        } catch (error: any) {
            setUser(null);
            throw error;
        }finally {
            setIsLoading(false)
        }
    }

    const logout = async(): Promise<void> => {
        try{
            setIsLoading(true);
            await logoutApi();
            setUser(null);
        } catch(error) {
            console.log("Logout failed: ", error);
            setUser(null);
        }finally {
            setIsLoading(false)
        }
    }

    // check if user is already logged in 
    // this runs on first mount
    useEffect(() => {
        setIsLoading(false)
    }, []);

    const value: AuthContextTypes = {
     user,
     isLoading,
     isAuthenticated,   
     login,
     signup,
     logout
    };


    // return the provider wrapping children to use in more components later

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )

}


// custom hoook for context consumtion

export const useAuth = ():AuthContextTypes => {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error("useAuth must be used within a AuthProvider");
    }

    return context;
}

export default AuthContext;