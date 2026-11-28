const Navbar = () => {
  return (
    <>
      <div className="bg-blue-100 p-5 flex flex-justify3">
        Logo
      </div>
      <div>
        <Link to="/">Home</Link>
        <Link to="/About">About</Link>
        <Link to="/Contact">Contact</Link>
      </div>
    </>
  );
};

export default Navbar;