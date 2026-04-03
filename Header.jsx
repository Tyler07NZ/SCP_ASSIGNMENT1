import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <h1 className="logo">SCP Foundation</h1>
      <nav>
        <Link to="/">Database</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}

export default Header;