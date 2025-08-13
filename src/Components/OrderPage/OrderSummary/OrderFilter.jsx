import { CiFilter } from "react-icons/ci";

const OrderFilter = () => {
    return (
        <div className=" flex gap-4 mt-4 mb-4 justify-between items-center">
            <div>
                <h2 className="text-xl font-bold mb-4">Order Reports</h2>
            </div>
            <div className="flex">
                <CiFilter className="text-3xl"></CiFilter>
                <select className="appearance-none text-white px-2 bg-zinc-900 accent-orange-600 border-none outline-none rounded-sm">
                    <option>All</option>
                    <option>Pending</option>
                    <option>Delivered</option>
                </select>
            </div>

        </div>
    );
};

export default OrderFilter;