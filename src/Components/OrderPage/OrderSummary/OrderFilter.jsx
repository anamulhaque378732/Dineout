import { CiFilter } from "react-icons/ci";

const OrderFilter = ({ handleFilter }) => {
    return (
        <div className=" flex gap-4 mt-4 mb-4 justify-between items-center">
            <div>
                <h2 className="text-xl font-bold mb-4">Order Reports</h2>
            </div>
            <div className="flex">
                <CiFilter className="text-3xl"></CiFilter>

                <select
                    onChange={(e) => handleFilter(e.target.value)}>
                    <option value="All">All</option>
                    <option value="Pending" >Pending</option>
                    <option value="Delivered" >Delivered</option>
                </select>

            </div>

        </div>
    );
};

export default OrderFilter;