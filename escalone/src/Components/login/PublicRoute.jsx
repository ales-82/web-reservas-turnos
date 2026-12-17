import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";

const PublicRoute = ({children})=>{
    const url = import.meta.env.VITE_API_URL
    const [usuario, setUsuario] = useState(undefined);
    
    useEffect(()=>{
        fetch(`${url}/api/authme`,{ credentials: 'include'})
            .then(res => res.ok ? res.json() : null)
            .then(data => {
                console.log(data)
                setUsuario(data)
            })
            .catch(error => console.log(error))            

    },[]);
    console.log(usuario)
    if(usuario === undefined) return <div className="d-flex justify-content-center my-5 flex-grow-1"><div className="spinner-border text-primary"></div></div>

    
    //return

    if(usuario){
        return <Navigate to="/" replace />        
    }

    return children;
    
}   

export default PublicRoute;