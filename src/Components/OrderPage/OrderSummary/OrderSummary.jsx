import OrderFilter from "./OrderFilter";
import OrderPending from "./OrderPending";
import OrderReport from "./OrderReport";


const OrderSummary = ({ addFood, totalOrder }) => {
    return (

        <>
            <div>
                <OrderPending
                    totalOrder={totalOrder}
                ></OrderPending>
            </div>

            <div className="">

                <div>
                    <OrderFilter></OrderFilter>

                    <OrderReport
                        addFood={addFood}


                    ></OrderReport>
                </div>
            </div>
        </>
    );
};

export default OrderSummary;