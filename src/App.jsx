import { useState, useEffect } from "react";
import useCurrencyinfo from "./hooks/useCurrencyinfo";
import "./App.css";
import { InputBox } from "./components";

function App() {
  const [ammount, setammount] = useState(1);
  const [from, setfrom] = useState("USD");
  const [too, setoo] = useState("INR");
  const [convertedammount, setconvertedammount] = useState();

  const convertcurrency = useCurrencyinfo(from);
  const options = Object.keys(convertcurrency);

  const swap = () => {
    setfrom(too);
    setoo(from);
    setconvertedammount(ammount);
    setammount(convertedammount);
  };

  const convert = () => {
    setconvertedammount(ammount * convertcurrency[too]);
    console.log(convertcurrency.too);
  };

  useEffect(() => {
    convert();
  }, [from, too, ammount, swap]);

  return (
    <>
      <div
        className="w-full h-screen flex flex-wrap justify-center items-center bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 bg-cover bg-no-repeat"
        id="bgimage"
      >
        <div className="w-full">
          {/* Title Card */}
          <div className="w-full max-w-md mx-auto border border-gray-200 rounded-3xl p-6 backdrop-blur-lg bg-white/20 shadow-xl my-4">
            <h1 className="font-extrabold text-white font-mono text-3xl text-center drop-shadow-lg">
              Currency Converter
              <a className="block font-bold text-sm text-indigo-100 mt-1">
                <i>By Nisha</i>
              </a>
            </h1>
          </div>

          {/* Main Card */}
          <div className="w-full max-w-md mx-auto border border-gray-200 rounded-2xl p-6 backdrop-blur-lg bg-white/20 shadow-lg">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                convert();
              }}
            >
              {/* From Currency */}
              <div className="w-full mb-2">
                <InputBox
                  lable="From"
                  ammount={ammount}
                  oncurrencyChange={(currency) => setfrom(currency)}
                  selectCurrency={from}
                  currencyOptions={options}
                  onammountChange={(ammount) => setammount(ammount)}
                  currencyDisable
                />
              </div>

              {/* Swap Button */}
              <div className="relative w-full h-0.5 my-4">
                <button
                  type="button"
                  className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-indigo-200 text-white font-semibold bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-1 rounded-full shadow-md hover:from-purple-600 hover:to-pink-500 transition-all duration-300"
                  onClick={swap}
                >
                  ⇅ Swap
                </button>
              </div>

              {/* To Currency */}
              <div className="w-full mt-2 mb-4">
                <InputBox
                  lable="To"
                  ammount={convertedammount}
                  oncurrencyChange={(currency) => setoo(currency)}
                  currencyOptions={options}
                  selectCurrency={too}
                />
              </div>

              {/* Convert Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-purple-600 hover:to-pink-500 text-white font-bold px-4 py-3 rounded-xl shadow-lg transition-all duration-300"
              >
                Convert {from.toUpperCase()} → {too.toUpperCase()}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
