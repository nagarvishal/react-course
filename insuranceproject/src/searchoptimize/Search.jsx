import { useCallback } from "react";
import { useEffect } from "react";
import { useState } from "react";

import usersData from "./searchlist";



function Search(){

    let [search,setSearch] = useState("");
    let [filteredData,setFilteredData] = useState([]);


    const searchFunc = useCallback(()=>{
        let filterdata = []
        for(let i=0;i<usersData.length;i++){
            if(usersData[i]["name"].includes(search) || usersData[i]["role"].includes(search) || usersData[i]["location"].includes(search)){
                filterdata.push(usersData[i]);
            }
        }
        setFilteredData(filterdata);
        console.log(usersData);

    },[search,setFilteredData])


    useEffect(()=>{
        searchFunc();
    },[search])

    return (
    <>
        <div className="m-2 p-2">

            <input type="text" placeholder="search" value={search} onChange={(e)=>setSearch(e.target.value)}/>
            <div>{
                filteredData.map((value)=>{
                    return (<li className="p-2 m-3 border-1">{value.name} - {value.role} - {value.location}</li>)
                })
            }</div>

        </div>
    </>
    )
}

export default Search;