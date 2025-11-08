import './bgcolor.css';
import { useState, useEffect } from 'react'

function Bgcolorchange()
{
    let [color,changeColor] = useState("pink");

    function changebgColor(element){

        changeColor((prevColor)=>{
            return element.target.textContent;
        })

    }
    return (
        <>
            {/* <div 
            className='w-full h-screen duration-200'
            style={{backgroundColor:color}}
            >
                <div className='fixed flex flex-wrap justify-center bottom-14 inset-x-0 px-2'>
                    <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-xl">
                        <button className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:'red'}} 
                                onClick={()=>{changeColor("red")}}
                        >Red</button>

                         <button className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:'green'}}
                                 onClick={()=>{changeColor("green")}}
                         >Green</button>

                          <button className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:'red'}}
                                onClick={()=>{changeColor("red")}}
                          >Red</button>

                           <button className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:'blue'}}
                                onClick={()=>{changeColor("blue")}}

                           >Blue</button>

                            <button className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:'red'}}>Red</button>

                             <button className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:'red'}}>Red</button>

                              <button className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:'red'}}>Red</button>

                               <button className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:'red'}}>Red</button>

                                <button className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:'red'}}>Red</button>

                                 <button className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:'red'}}>Red</button>
                    </div>
                </div>
            </div> */}
            <div className="container mx-auto h-4 bg-amber-400" >

            </div>
            <br />
            <div class="md:container md:mx-auto h-4 bg-amber-400">

            </div>
        </>
    )
}

export default Bgcolorchange;