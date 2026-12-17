import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const useLogout = () => {
    const navigate = useNavigate();
    const url = import.meta.env.VITE_API_URL
    
    const logout = async () => {

        const res = await fetch(`${url}/api/logout`,{
            method:'POST',
            credentials:'include',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            }
        });

        const data = await res.json();

        sessionStorage.removeItem('usuario');
        //sessionStorage.removeItem('token');
        toast.info(data.message, {
            onClose: () => navigate("/"),
        });
        /*toast.info("¡Hasta luego! Sesión finalizada.", {
            onClose: () => navigate("/"),
        });*/
    };

    return { logout };
};