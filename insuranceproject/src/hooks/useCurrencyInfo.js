
import { useEffect,useState } from "react";

function useCurrencyInfo(currency)
{
    let [data,setData] = useState({});
    useEffect(()=>{
         fetch(`https://api.fastforex.io/fetch-all?from=${currency}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer d814353d6e-50f3242170-t538zg", // example header
                "X-API-Key": "d814353d6e-50f3242170-t538zg" // if required
            }
        }).then((response)=>{
            return response.json()
        }).then((response)=>{
            console.log(response);
            setData(response["results"]);

        })
    },[currency])

    console.log(data);

    return data;
}

export default useCurrencyInfo;

