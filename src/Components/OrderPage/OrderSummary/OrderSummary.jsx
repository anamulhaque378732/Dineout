import OrderFilter from "./OrderFilter";
import OrderPending from "./OrderPending";
import OrderReport from "./OrderReport";


const OrderSummary = ({ addFood, totalOrder, handleDeliver, delivered, pending, handleDelete, handleFilter }) => {
    console.log(addFood);

    return (

        <>
            <div>
                <OrderPending
                    totalOrder={totalOrder}
                    delivered={delivered}
                    pending={pending}

                ></OrderPending>
            </div>

            <div className="">

                <div>
                    <OrderFilter
                        handleFilter={handleFilter}
                    ></OrderFilter>



                    <OrderReport
                        addFood={addFood}
                        handleDelete={handleDelete}
                        handleDeliver={handleDeliver}
                    ></OrderReport>

                </div>
            </div>
        </>
    );
};

export default OrderSummary;