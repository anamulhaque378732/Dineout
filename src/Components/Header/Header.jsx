import logo from "../../assets/logo.svg";
import user_icon from "../../assets/user-icon.svg";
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
          <img src={user_icon} className="h-10" />
        </div>
      </nav>
    </div>
  );
};

export default Header;
