const Navbar = () => (
  <nav style={{
    padding: "16px 64px",
    borderBottom: "1px solid #e2bfb4",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "#fff",
    position: "sticky",
    top: 0,
    zIndex: 100,
  }}>
    <span style={{ fontWeight: 500, fontSize: "18px", color: "#a83300" }}>AutoNest</span>
    <span style={{ fontSize: "13px", color: "#6B7280" }}>New bikes. Real price.</span>
  </nav>
);
export default Navbar;
