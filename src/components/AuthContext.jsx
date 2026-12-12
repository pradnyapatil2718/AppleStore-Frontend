
import { createContext, useState } from "react"

export const AuthContext = createContext()

export function AuthProvider({ children }) {

    const [custId, setCustId] = useState(() =>
        localStorage.getItem("custId") || null
    )

    const [custName, setCustName] = useState(() =>
        localStorage.getItem("custName") || null
    )

    const [isAdmin, setIsAdmin] = useState(() =>
        localStorage.getItem("isAdmin") === "true"
    )

    const [isLogin, setIsLogin] = useState(() =>
        Boolean(localStorage.getItem("custId")) ||
        localStorage.getItem("isAdmin") === "true"
    )

    const login = (customerId, customerName, access, refresh) => {
        setCustId(customerId)
        setCustName(customerName)
        setIsAdmin(false)
        setIsLogin(true)

        localStorage.setItem("custId", customerId)
        localStorage.setItem("custName", customerName)
        localStorage.setItem("access", access)
        localStorage.setItem("refresh", refresh)
        localStorage.removeItem("isAdmin")
    }

    const adminLogin = () => {
        setCustId(null)
        setCustName(null)
        setIsAdmin(true)
        setIsLogin(true)

        localStorage.removeItem("custId")
        localStorage.removeItem("custName")
        localStorage.setItem("isAdmin", "true")
    }

    const logout = () => {
        setCustId(null)
        setCustName(null)
        setIsAdmin(false)
        setIsLogin(false)

        localStorage.removeItem("custId")
        localStorage.removeItem("custName")
        localStorage.removeItem("isAdmin")
        localStorage.removeItem("access")
        localStorage.removeItem("refresh")
        
    }

    return (
        <AuthContext.Provider value={{
            custId,
            setCustId,
            custName,
            setCustName,
            isLogin,
            setIsLogin,
            isAdmin,
            login,
            adminLogin,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    )
}
