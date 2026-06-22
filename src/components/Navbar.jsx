import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#0f172a",
        padding: "15px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2 style={{ color: "#60a5fa" }}>
        📚 Digital Library
      </h2>

      <div>
        <Link to="/">
          <button style={{ marginRight: "10px" }}>
            Home
          </button>
        </Link>

        <Link to="/login">
          <button style={{ marginRight: "10px" }}>
            Login
          </button>
        </Link>

        <Link to="/register">
          <button>Register</button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;