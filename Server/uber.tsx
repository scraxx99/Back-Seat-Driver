


export async function getPrice(){
    try{
        const response = await fetch("");
        
        if(!response.ok) {
            throw new Error(`Https Error Status: ${response.status}`)
        } 

        const data = await response.json;
        return data;
        }

    catch(error){
        console.error("Failed to fetch data:", error);
    }

}