import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";

const URL_API = import.meta.env.VITE_API_URL

const ProtectedRoute = ({ children }) => {

    const [usuario, setUsuario] = useState(undefined);

    useEffect(()=>{
        fetch(`${URL_API}/api/authme`, { credentials: 'include'})
            .then(res => res.ok ? res.json() : null)
            .then(data => setUsuario(data))

    },[]);

    if(usuario === undefined) return <div className="d-flex justify-content-center my-5 flex-grow-1"><div className="spinner-border text-primary"></div></div>;

     if (!usuario) {        
        return <Navigate to="/auth/iniciar-sesion" replace />;
    }

    /*const usuario = JSON.parse(sessionStorage.getItem("usuario"));
    //console.log(usuario)   
    if (!usuario) {
        //alert("se cumplio el !usuario")
        //return
        return <Navigate to="/auth/iniciar-sesion" replace />;
    }*/

    return children;
};

export default ProtectedRoute;