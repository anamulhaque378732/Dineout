import OrderFilter from "./OrderFilter";
import OrderPending from "./OrderPending";
import OrderReport from "./OrderReport";


const OrderSummary = () => {
    return (

        <>
            <div>
                <OrderPending></OrderPending>
            </div>

            <div className="">

                <div>
                    <OrderFilter></OrderFilter>
                    <OrderReport></OrderReport>
                </div>
            </div>
        </>
    );
};

export default OrderSummary;