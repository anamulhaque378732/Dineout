
import { useState } from 'react';
import CreateOrder from "./CreateOrder";


const OrderPlace = ({ foods, handleOrder, placeOrder }) => {

    const [name, setName] = useState("")

    const handleName = e => {
        setName(e.target.value)

        console.log(name);

    };

    return (
        <>
            <div>
                <CreateOrder></CreateOrder>
            </div>

            <div className="mb-4">

                <label className="block text-xl font-medium mb-2">Customer Name :</label>
                <input type="text" name="name" onChange={handleName} required
                    className="w-full border bg-gray-500 bg-opacity-50 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300" />


            </div>
            <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Choose Items</label>
                <div className="items-container">
                    {
                        foods && foods.map((food) => (
                            <div key={food.id}
                                className="bg-gray-700 bg-opacity-30 rounded-md p-3 mb-3 flex justify-between items-center hover:bg-opacity-40 transition-all duration-300">
                                <div className="flex items-center">
                                    <div className="w-12 h-12   flex items-center justify-center mr-3">
                                        <img src={food.logo} alt="Hamburger" className="w-10 h-10" />
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-white">{food.name}</h3>
                                        <p className="text-xl  text-gray-400"> {food.price} </p>
                                    </div>
                                </div>
                                <button onClick={() => handleOrder(food, name)}
                                    className="w-8 h-8 text-red-800 text-2xl font-medium text-center bg-gray-800 hover:bg-primary rounded-full flex items-center justify-center transition-colors duration-300">
                                    +
                                </button>

                            </div>



















                        ))



                    }


                    <div />



                </div>
                <button className="w-full btn bg-red-600 hover:bg-opacity-90 text-white font-medium py-3 rounded-full transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1">
                    Place Order: {placeOrder}</button>

            </div >

        </>

    )
};

export default OrderPlace;