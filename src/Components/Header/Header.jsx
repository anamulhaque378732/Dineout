import logo from "../../assets/logo.svg";

const Header = () => {
  return (
    <div className="">
      <nav className="bg-navbg rounded-full   px-8 py-3 flex justify-between items-center">
        <div className="flex items-center ">
          <div className="text-primary mr-2">
            <img src={logo} />
          </div>
          <h1 className="text-2xl font-bold">
            <span className="text-primary text-amber-600">Dine</span>Out
          </h1>
        </div>
        <div className="flex items-center">
          <button className="btn  bg-amber-500 px-2 py-1 rounded-xl">
            Login
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Header;
