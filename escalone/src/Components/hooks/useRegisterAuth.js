import { useState, useEffect } from "react"
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ApiHelpers } from '../utils/ApiHelpers';

export const useRegisterAuth=()=>{
	const [loading, setLoading] = useState(false)
	const url = import.meta.env.VITE_API_URL
	const navigate = useNavigate();

	const handleSubmitRegister = async(e, nickname, mail, clave)=>{
		e.preventDefault()
		setLoading(true)

		try{
			const registerRes = await fetch(`${url}/api/register`,{
				method:"POST",
				headers:{
					"Content-Type":"application/json",
					Accept: "application/json"
				},				
				body: JSON.stringify({nombre_usuario:nickname, email:mail, password:clave})
			})

			if(registerRes.ok){
				const registerData = await registerRes.json()
				toast.success(registerData.message,{
					onClose: ()=> navigate("/auth/iniciar-sesion"),
				})
				return
			}
			const respuesta = await ApiHelpers(registerRes)
			toast.error(respuesta)
		}catch(error){
			console.log(error)
			toast.error("Tuvimos problemas con el servidor, intente más tarde")
		}finally{
			setLoading(false)
		}
	}

	return {handleSubmitRegister, loading}
}