import { useContext } from "react"
import { Navigate, Outlet } from "react-router-dom"
import { AuthContext } from "./AuthContext"

function PrivateRoute() {

    const { isAdmin } = useContext(AuthContext)

    return isAdmin ? <Outlet /> : <Navigate to="/admin" replace />
}

export default PrivateRoute
