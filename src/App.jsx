import { BrowserRouter } from "react-router";
import Header from './Header.jsx';
import Routes from './Routes.jsx';
import AuthProvider from "./context/AuthProvider.jsx";
import { useState } from 'react';



export default function App() {
    const [token, setToken] = useState(() => {
        return localStorage.getItem("token");
    });

    const [user, setUser] = useState(null);

    const setTokenWithCache = (token) => {
        setToken(token);

        if(!token) {
            localStorage.removeItem("token");
        }else{

            localStorage.setItem("token", token);
        }
    }

    return (
        <AuthProvider value={{token, setToken: setTokenWithCache, user, setUser}}>
            <BrowserRouter>
                <Header />
                <Routes />
            </BrowserRouter>
        </AuthProvider>
    );
}