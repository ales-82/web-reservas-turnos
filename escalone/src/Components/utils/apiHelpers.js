
export const ApiHelpers = async (response) => {    
    let data = null
    let respuesta = null       
    //console.log(await response.json())
    //return
    try {
        data = await response.json()                      
        console.log(data)
        if (response.status === 422) {            
             respuesta = Object.values(data.errors)[0][0]
             
            return respuesta
        }  
        if ([400, 401, 403, 500].includes(response.status)) {
            return data.error || "Ocurrió un error inesperado";
        }           
    } catch (error) {        
        //console.log(error)
        return error
    }
}