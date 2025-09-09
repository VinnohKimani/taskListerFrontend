import { Navigate } from "react-router-dom"

const ProtectedRoutes = ({ children, allowedRole }) => {
    const token = localStorage.getItem("token")
    const user = JSON.parse(localStorage.getItem("user") || "{}")

    if (!token) {
        return <Navigate to="/login"/>
    }
    if (allowedRole && !allowedRole.includes(user.role)) {
         <Navigate to="/tasks"/>
    }
    return children
}
export default ProtectedRoutes;