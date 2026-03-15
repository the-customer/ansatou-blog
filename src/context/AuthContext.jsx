import { createContext, useContext, useEffect, useState } from "react";
import { mockApi } from "../services/mockApi";

//1. creation du context
const AuthContext = createContext(undefined)

//2. creer la fonction (Composant) qui partage les donees : provider
export function AuthProvider({children}){
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const getUserFromLocalStorage = ()=>{
        const storeUser = localStorage.getItem('currentUser');
        if(storeUser){
            setUser(JSON.parse(storeUser));
            setIsLoading(false);
        }
    }

    useEffect(()=>{
        getUserFromLocalStorage()
    },[]);

    const login = async (username,password)=>{
        const loggedUser = await mockApi.login(username, password);
        setUser(loggedUser);
        localStorage.setItem('currentUser',JSON.stringify(loggedUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('currentUser');
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

//3. Creer un hook pour utiliser le context

export function useAuth(){
    const context = useContext(AuthContext);
    if(context === undefined){
        throw new Error('userAuth must be used withind an AuthProvider')
    }
    return context;
}