import {
  FaBell,
  FaUserCircle,
  FaSearch,
} from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">

      <div>
        <h2>
          SmartFlow Dashboard
        </h2>
      </div>

      <div className="search-box">
        <FaSearch />

        <input
          type="text"
          placeholder="Search..."
        />
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <FaBell size={22} />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <FaUserCircle size={40} />

          <div>
            <h4>Yash</h4>
            <p>
              Frontend Developer
            </p>
          </div>
        </div>
      </div>

    </nav>
  );
}

export default Navbar;