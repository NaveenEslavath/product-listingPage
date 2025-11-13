import { useNavigate } from "react-router-dom";

const SideComp = ({ setProducts }) => {
  const navigate = useNavigate();
  return (
    <div className="w-64 h-full bg-white-800 text-violet-800 flex flex-col">
      
      <button onClick={() => navigate("/")}> &lt; </button>
      <nav className="p-4 space-y-2 text-black">
        <button
          onClick={() => setProducts("electronics")}
          className="block py-2 px-4 w-45 rounded border border-violet-800 hover:bg-violet-800 hover:text-white font-bold"
        >
          Electronics
        </button>
        <button
          onClick={() => setProducts("clothings")}
          className="block py-2 px-4 w-45 rounded border border-violet-800 hover:bg-violet-800 hover:text-white font-bold"
        >
          Clothing
        </button>
        <button
          onClick={() => setProducts("jewelery")}
          className="block py-2 px-4 w-45 rounded border border-violet-800 hover:bg-violet-800 hover:text-white font-bold"
        >
          Jewelery
        </button>
      </nav>
    </div>
  );
};

export default SideComp;