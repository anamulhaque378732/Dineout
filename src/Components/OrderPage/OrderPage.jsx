import { useState } from 'react';
import chicken from "../../assets/chicken.svg";
import hamburger from "../../assets/hamburger.svg";
import pizza from "../../assets/pizza.svg";
import submarine from "../../assets/submarine.svg";
import OrderPlace from "./OrderPlace/OrderPlace";
import OrderSummary from "./OrderSummary/OrderSummary";



const foodsDefault = [
    {
        id: 10,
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
    const [foods, setFoods] = useState(foodsDefault);

    const [placeOrder, setPlaceOrder] = useState(0);

    const [item, setItem] = useState(0);

    //const [toggle, setToggle] = useState(true);
    const [addFood, setAddFood] = useState([]);

    // set item
    const handleOrder = (food, name) => {
        setPlaceOrder(placeOrder + food.price);
        setItem(item + 1);
        const obj = {
            id: crypto.randomUUID(),
            CustomerName: name,
            item: item + 1,
            price: food.price,
            status: "Pending"
        };
        setAddFood([...addFood, obj])
    };

    // delete item
    const handleDelete = (id) => {
        setAddFood(addFood.filter((order) => order.id !== id))
    };

    // deliver item
    const handleDeliver = (id) => {
        setAddFood(
            addFood.map((order) => order.id === id ? { ...order, status: "Delivered" } : order
            )
        )
    };

    //  filter food
    const handleFilter = (option) => {
        console.log(option)
        if (option === "All") {
            setAddFood(addFood)
        } else {
            const filtered = addFood.filter((order) => order.status === option)
            setAddFood(filtered)
        }
    };
    // order Summary
    const totalOrder = addFood.length;
    const pending = addFood.filter((order) => order.status === "Pending").length
    const delivered = addFood.filter((order) => order.status === "Delivered").length

    return (
        <div className="grid gap-10 mt-10 grid-cols-3">
            <div className="bg-gray-700 p-10 rounded-2xl z-10 opacity-70" >
                <OrderPlace handleOrder={handleOrder}

                    foods={foods}
                    placeOrder={placeOrder}

                ></OrderPlace>
            </div>
            <div className="col-span-2">

                <OrderSummary

                    totalOrder={totalOrder}
                    addFood={addFood}
                    handleDeliver={handleDeliver}
                    delivered={delivered}
                    pending={pending}
                    handleDelete={handleDelete}
                    handleFilter={handleFilter}
                ></OrderSummary>

            </div>
        </div>
    );
};

export default OrderPage;