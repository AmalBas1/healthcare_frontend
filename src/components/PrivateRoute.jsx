import { Navigate } from 'react-router-dom';

function PrivateRoute({ children, allowedRoles }) {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem("role");
    
if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(userRole)) {
        return <Navigate to="/403" replace />;
    }

    return children;
}

export default PrivateRoute;