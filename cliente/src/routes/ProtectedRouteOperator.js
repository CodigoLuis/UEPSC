import React, { useContext, useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import operatorAuthenticationContext from '../contexts/operatorAuthentication/operatorAuthenticationContext';

const ProtectedRouteOperator = ({ user, children }) => {

      const OperatorAuthenticationContext = useContext(operatorAuthenticationContext);
      const { authenticatedAttendant, type, authenticated } = OperatorAuthenticationContext;


      useEffect(() => {
            authenticatedAttendant();
      }, []);

      if (authenticated === true && type === user) {

            return children ? children : <Outlet />;

      } else {

            if (user === "no_operator") {

                  if (authenticated === true ) {

                        return <Navigate to="/uepsc/operador/admin" replace />;

                  } else {

                        return children ? children : <Outlet />;
                  }

            } else {

                  return <Navigate to="/" replace />;
            }

      }

};

export default ProtectedRouteOperator;