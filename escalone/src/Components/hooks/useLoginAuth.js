import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ApiHelpers } from '../utils/ApiHelpers';

export const useLoginAuth=()=>{
	const [loading, setLoading] = useState(false)
	const url = import.meta.env.VITE_API_URL
	const navigate = useNavigate()

	const handleSubmit=async(e, email, password)=>{
		e.preventDefault()
		setLoading(true)

		try{
			const response = await fetch(`${url}/api/iniciar-sesion`,{
				method:"POST",
				headers:{
					"Content-Type":"application/json",
					Accept: "application/json"
				},
				credentials: 'include',
				body:JSON.stringify({email, password})
			})

			if(response.ok){
				const loginData = await response.json()				
				sessionStorage.setItem("usuario", JSON.stringify(loginData.user))
				toast.success(loginData.message, {
					onClose: () => navigate("/")
				});
				return
			}
			const respuesta  = await ApiHelpers(response)
			toast.error(respuesta)

		}catch(error){
			console.log(error)
			if(error instanceof TypeError)
			{
				toast.error("El servidor no esta disponible. Porfavor intente más tarde")
				return
			}
		}finally{
			setLoading(false)
		}
	}

	return { handleSubmit, loading }
}