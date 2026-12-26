import React, { useContext, useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AuthContext from '../contexts/autenticacion/authContext';

const ProtectedRoute = ({ user, children }) => {

  const authContext = useContext(AuthContext);
  const { authenticated, type, authenticatedUser } = authContext;

  useEffect(() => {
    // Solo se valida la sesión guardada al arrancar la aplicación (estado null).
    if (authenticated === null) {
      authenticatedUser();
    }
  }, [authenticated]);

  if (!!sessionStorage.getItem('token')) {
    sessionStorage.removeItem('token');
  }

  // Mientras se valida la sesión no se redirige: al recargar (F5) se conserva la ruta.
  if (authenticated === null) {
    return <div className="text-center p-5">Cargando…</div>;
  }

  if (authenticated === true) {

    if (user === "docente_st" && type === "docente_st") {

      return children ? children : <Outlet />;
    }

    if (user === "admin_st" && type === "admin_st") {

      return children ? children : <Outlet />;
    }

    if (user === "admin_sc" && type === "admin_sc") {

      return children ? children : <Outlet />;
    }

    if (user === "admin" && type === "admin") {

      return children ? children : <Outlet />;

    } else {

      if (type === "docente_st") {

        return <Navigate to="/teacher_st/home" replace />;
      }

      if (type === "admin_st") {

        return <Navigate to="/admin_st/home" replace />;
      }

      if (type === "admin_sc") {

        return <Navigate to="/admin_sc/home" replace />;
      }

      if (type === "admin") {

        return <Navigate to="/admin/home" replace />;
      }

    }

  } else {

    if (user !== "no_auth") {

      return <Navigate to="/" replace />;
    } else {

      return children ? children : <Outlet />;
    }

  }

};

export default ProtectedRoute;
