import "../App.css"; // The "../" moves up one folder into "src"

import { useEffect, useState } from "react";

function CurrencyConverter(){
    const [amount, setamount] = useState(10);
    const [from, setFrom] = useState('usd');
    const [to, setTo] = useState('pkr');
    const [Currencies, setcurrencies] = useState([]);
    const [result, setResult] = useState("");
    const [rates, setRates] = useState({});

    // load rates jab b currecny from wali change ho
    useEffect(()=>{
        async function fetchrates(){
            const response = await fetch(
                `https://currency-api.pages.dev/v1/currencies/${from}.json`
            );
            const data = await response.json();
            setRates(data[from]);
            setcurrencies(Object.keys(data[from]));
        }
        fetchrates();
    },[from]);

    function convertCurrency(){
        if(!rates[to]) return;
        setResult((amount*rates[to]).toFixed(2));
    }
    

    return(
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
            
            <h2 className="text-2xl font-bold text-center text-emerald-600 mb-6">
            Currency Converter
            </h2>

            <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600 mb-1">Amount</label>
            <input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e)=> setamount(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
            </div>

            <div className="flex gap-4 mb-6">
            <div className="flex-1">
                <label className="block text-sm font-medium text-gray-600 mb-1">From</label>
                <select value={from} onChange={(e)=> setFrom(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-400">
                {Currencies.map((currency)=>(
                    <option key={currency} value={currency}>
                        {currency.toUpperCase()}
                    </option>
                ))}
                </select>
            </div>

            <div className="flex-1">
                <label className="block text-sm font-medium text-gray-600 mb-1">To</label>
                <select value={to} onChange={(e)=> setTo(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-400">
                    {Currencies.map(currency=>(
                    <option key={currency} value={currency}>
                        {currency.toUpperCase()}
                    </option>
                    ))}
                </select>
            </div>
            </div>

            <button onClick={convertCurrency} className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2.5 rounded-lg transition-colors">
            Convert
            </button>

            <div className="mt-5 bg-indigo-50 border border-indigo-200 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-500">Result</p>
            <h3 className="text-2xl font-bold text-indigo-600">
                {result}
            </h3>
            </div>

        </div>
        </div>
    )
}
export default CurrencyConverter;

















