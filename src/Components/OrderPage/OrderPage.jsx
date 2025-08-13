import { useState } from 'react';
import chicken from "../../assets/chicken.svg";
import hamburger from "../../assets/hamburger.svg";
import pizza from "../../assets/pizza.svg";
import submarine from "../../assets/submarine.svg";




import OrderPlace from "./OrderPlace/OrderPlace";
import OrderSummary from "./OrderSummary/OrderSummary";



const foodsDefault = [
    {
        id: 1,
        logo: chicken,
        name: 'Chicken',
        price: 250,

    },
    {
        id: 5,
        logo: hamburger,
        name: 'Hamburger',
        price: 300,

    },
    {
        id: 2,
        logo: pizza,
        name: 'Pizza',
        price: 120,

    },
    {
        id: 4,
        logo: submarine,
        name: 'Submarine',
        price: 180,

    },
];
const OrderPage = () => {
    const [foods, setFoods] = useState(foodsDefault)


    return (
        <div className="grid gap-10 mt-10 grid-cols-3">
            <div className="bg-gray-700 p-10 rounded-2xl z-10 opacity-70" >
                <OrderPlace foods={foods} ></OrderPlace>
            </div>
            <div className="col-span-2">
                <OrderSummary></OrderSummary>
            </div>
        </div>
    );
};

export default OrderPage;