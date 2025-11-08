import { useState } from "react";
import InputBox from "./components/InputBox";
import useCurrencyInfo from "../hooks/useCurrencyInfo";


function Currency(){

       const [amount,setAmount] = useState(0);
       const [from, setFrom] = useState("USD");
       const [to , setTo] = useState("INR");
       const [convertedAmount, setConvertedAmount] = useState(0);

       const currencyInfo = useCurrencyInfo(from);
       const options =  Object.keys(currencyInfo);

       const swap = ()=>{
            setFrom(to);
            setTo(from);
            setConvertedAmount(amount);
            setAmount(convertedAmount);
       }

       const convert = ()=>{
        setConvertedAmount(amount * currencyInfo[to]);
       }

       const BackgroundImage = "https://plus.unsplash.com/premium_photo-1701554945304-adc9e661c0d3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2064"
       return (
        <div
            className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
            style={{
                backgroundImage: `url('${BackgroundImage}')`,
            }}
        >
            <div className="w-full">
                <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            convert()
                        }}
                    >
                        <div className="w-full mb-1">
                            <InputBox
                                label="From"
                                amount={amount}
                                onAmountChange={(value)=>{setAmount(value)}}
                                onCurrencyChange={(value)=>{setFrom(value);setAmount(0);setConvertedAmount(0);}}
                                currencyOptions={options}
                                selectCurrency={from}
                                amountDisable={false}
                                currencyDisbale={false}
                            />
                        </div>
                        <div className="relative w-full h-0.5">
                            <button
                                type="button"
                                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                                onClick={swap}
                            >
                                swap
                            </button>
                        </div>
                        <div className="w-full mt-1 mb-4">
                            <InputBox
                                label="To"
                                amount={convertedAmount}
                                onCurrencyChange={(value)=>{setTo(value);setAmount(0);setConvertedAmount(0);}}
                                currencyOptions={options}
                                selectCurrency={to}
                                amountDisable={false}
                                currencyDisbale={false}
                                
                            />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
                            Convert {from.toUpperCase() } to {to.toUpperCase()}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Currency;
