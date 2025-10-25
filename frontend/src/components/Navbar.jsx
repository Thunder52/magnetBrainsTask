
const Navbar = ({ cartCount, onCartClick }) => {
  return (
    <nav className="flex justify-between items-center p-4">
      <h1 className="text-xl font-bold">Ceramic Shop</h1>
      <button onClick={onCartClick} className="relative">
        🛒 Cart
        <span className="absolute -top-2 -right-3 bg-red-500 rounded-full px-2 text-sm">
          {cartCount}
        </span>
      </button>
    </nav>
  );
};

export default Navbar;