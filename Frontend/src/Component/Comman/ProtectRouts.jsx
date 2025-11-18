import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

export const ProtectRouts = ({ children, role }) => {
    const { user } = useSelector((state) => state.auth);

    // Check if user exists and, if role is provided, if it matches
    if (!user || (role && user.role !== role)) {
        return <Navigate to="/login" replace />;
    }

    return children;
}
