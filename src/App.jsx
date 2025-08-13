import "./App.css";
import Header from "./Components/Header/Header";
import OrderPage from "./Components/OrderPage/OrderPage";

function App() {
  return (
    <div className="bg-gray-400 pb-5">
      <div className="color-[#FF602C]  mx-auto w-4/5 rounded-2xl  text-white bg-[#1D1D1D] font-inter">
        {" "}
        <Header></Header>
      </div>
      <div className="w-4/5 mx-auto">
        <OrderPage></OrderPage>
      </div>
    </div>
  );
}

export default App;
