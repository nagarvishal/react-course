import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React from 'react';


// const reactElement = {
//     type : 'a',
//     props : {
//         href : "https://google.com",
//         target : "_blank"
//     },
//     children : "click me to visit google"
// }

// const anotherElement = (
//     <a href="https://google.com" target="_blank">Visit Google</a>
// )

const hello = "hello world"
const reactElement = React.createElement(
    'a',
    {
        href : "http://google.com",
        target : "_block"
    },
    "Click Me To Visit Google",
    hello
)

createRoot(document.getElementById('root')).render(
  
    <App />

    // anotherElement

    // reactElement
  
)
