

const OrderReport = ({ addFood, handleDeliver, handleDelete }) => {




    return (
        <div className="bg-gray-700 text-white rounded-lg p-4">
            <div className="reports-container">
                <table className="min-w-full">
                    <thead>
                        <tr className="text-left text-sm">
                            <th className="pb-3 font-medium">ID</th>
                            <th className="pb-3 font-medium">Customer Name</th>
                            <th className="pb-3 font-medium">Items</th>
                            <th className="pb-3 font-medium">Amount</th>
                            <th className="pb-3 font-medium">Status</th>
                            <th className="pb-3 font-medium">Action</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {
                            addFood.map(order => (
                                <tr key={order.id} className="border-t border-gray-700">

                                    <td className="py-3"> {order.id.slice(0, 5)} </td>
                                    <td className="py-3"> {order.CustomerName} </td>
                                    <td className="py-3"> {order.item}  </td>
                                    <td className="py-3"> {order.price} </td>
                                    <td className="py-3"><span className={`p-2 font-bold ${order.status === "Pending"
                                        ? "text-red-400"
                                        : "text-green-400"
                                        }`}>{order.status}</span></td>
                                    <td className="py-3">
                                        <button onClick={() => handleDelete(order.id)}
                                            className="bg-gray-800 hover:bg-red-600 text-xs px-3 py-1 rounded-full mr-1 transition-colors duration-300">Delete</button>
                                        <button onClick={() => handleDeliver(order.id)}
                                            className={order.status === "Pending" ? "bg-gray-800 hover:bg-green-600 text-xs px-3 py-1 rounded-full transition-colors duration-300" : "hidden"} > DELIVER </button>
                                    </td>
                                </tr>
                            ))
                        }
















                    </tbody>
                </table>
            </div>
        </div >
    );
};

export default OrderReport;