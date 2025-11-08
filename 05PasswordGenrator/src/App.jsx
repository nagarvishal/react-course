import { useState , useCallback, useEffect, useRef} from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed , setCharAllowed] = useState(false);
  const [password , setPassword] = useState("");

  // useRef hook
  const passwordRef = useRef(null);


  const copyPasswordToClipBoard = useCallback(()=>{

    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,100);
    window.navigator.clipboard.writeText(password);
  },[password,passwordRef])

  const passwordGenerator = useCallback(()=>{
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if(numberAllowed){
      str = str + "1234567890";
    }
    if(charAllowed){
      str = str + "!@#$%^&*(){}[]:;<>,.?/";
    }
    for(let i=1;i<=length;i++){
      let index = Math.floor(Math.random()*(str.length));
      pass = pass+ str[index];
    }
    
    setPassword(pass);

  },[length, numberAllowed, charAllowed, setPassword]);

  useEffect(()=>{
    passwordGenerator();
  },[length,numberAllowed,charAllowed,passwordGenerator])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg my-8 px-4 text-orange-500 bg-gray-700'>
        <h1 className='text-white text-center my-3'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input 
          type="text"
          value={password}
          className='outline-none w-full py-1 px-3 my-4 bg-white'
          placeholder='password'
          readOnly
          ref={passwordRef}
           />
           <button 
           className='border-2'
           onClick={copyPasswordToClipBoard}
           >Copy</button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className='flex items-center gap-x-1'>
            <input 
            type="range" 
            name=""
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e)=>setLength(e.target.value)}
             />
             <label htmlFor="">Length:{length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input 
            type="checkbox" 
            defaultChecked={numberAllowed}
            id="numberInput"
            onChange={()=>{
              setNumberAllowed((prev)=>!prev);
            }}
            />
            <label htmlFor="">Numbers</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input 
            type="checkbox"
            defaultChecked={charAllowed}
            id="charInput"
            onChange={()=>{
              setCharAllowed((prev)=>!prev);
            }}
             />
             <label htmlFor="">Charactor</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
