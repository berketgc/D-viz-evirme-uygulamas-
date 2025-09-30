import axios from "axios";
import { useEffect, useState } from "react";
import bg from "./assets/dövizbg.jpg";


const Döviz = () => {

    const [rates, setrates] = useState({});
    const [amount, setAmount] = useState("");
    const [from, setfrom] = useState("USD");
    const [to, setto] = useState("TRY")
     const [result, setResult] = useState(null);

 useEffect(() => {
    async function getData() {
        try {
            const APIkey =  import.meta.env.VITE_APP_EXCHANGE_API_KEY;
            const url = `https://v6.exchangerate-api.com/v6/${APIkey}/latest/USD`;

            const response = await axios.get(url);
            setrates(response.data.conversion_rates);
            
        } catch (error) {
             console.error("Hata:", error);
        }
    }
   
        getData();
   
 }, [])
 
      const convert = () => {
    if (!rates[from] || !rates[to] || amount === "" || isNaN(amount)) return;
  const converted = ((amount / rates[from]) * rates[to]).toFixed(2);
  setResult(converted);
  };


  return (
    <div className='flex justify-center items-center  h-screen   bg-no-repeat bg-center bg-contain  bg-[#59AC77]  '  style={{
    backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${bg})`
  }}>
       <div className=' border-2 border-black bg-[#59AC77] flex gap-6 p-8 m-6'>
       <input value={amount} onChange={(e)=>setAmount(e.target.value)} className='w-[80px]  bg-gray-100' type="number" />
        <select value={from} onChange={(e)=>setfrom(e.target.value)} name="" id="">
            <option value="USD">USD</option>
            <option value="TRY">TRY</option>
            <option value="EUR">EURO</option>
        </select>
        <button onClick={convert} className=' bg-[#FCB53B] text-2xl  text-white rounded-2xl p-2 hover:scale-110 '>Çevir</button>
        <select value={to} onChange={(e)=>setto(e.target.value)}  name="" id="">
            <option value="USD">USD</option>
            <option value="TRY">TRY</option>
            <option value="EUR">EURO</option>
        </select>
     <input value={result || ""} readOnly className='w-[80px]  bg-gray-100' type="number" />
       </div>

    </div>
  )
}

export default Döviz