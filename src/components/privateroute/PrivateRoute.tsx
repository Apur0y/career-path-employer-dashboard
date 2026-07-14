"use client"
import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useGetCurrentUserQuery } from "../../redux/features/auth/auth";
import SpiningLoading from "../shared/SpiningLoader";

interface PrivateRouteProps {
  children: ReactNode;
  allowedRoles?: string[];
}

const PrivateRoute = ({ children, allowedRoles }: PrivateRouteProps) => {
  const location = useLocation();
  const { data, isLoading, isFetching } = useGetCurrentUserQuery({});
  
  // Debugging logs
  console.log('API response:', data);
  const user = data?.data;
  console.log('User object:', user);
  
  if (isLoading || isFetching) {
    return <div><SpiningLoading/></div>;
  }

  if (!user) {
    console.log('No user - redirecting to login');
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  if (allowedRoles) {
    console.log('Checking roles - User role:', user.role, 'Allowed:', allowedRoles);
    if (!allowedRoles.includes(user.role)) {
      console.log('Role check failed - redirecting to unauthorized');
      return <Navigate to="/unauthorized" replace />;
    }
  }

  console.log('Access granted');
  return children;
};

export default PrivateRoute;