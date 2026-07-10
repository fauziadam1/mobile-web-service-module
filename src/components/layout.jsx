import { NavLink, useLocation, useNavigate } from "react-router";

const item = [
  {
    title: "Home",
    path: "/",
  },
  {
    title: "Discover",
    path: "/discover",
  },
  {
    title: "Bookmark",
    path: "/bookmark",
  },
  {
    title: "Settings",
    path: "/settings",
  },
];

export function Layout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <>
      <section className="wrapper">
        <header>
          {location.pathname.includes("/post") && (
            <button onClick={() => navigate(-1)}>back</button>
          )}
          <h1>
            {(location.pathname === "/" && "Home") ||
              (location.pathname === "/discover" && "Discover") ||
              (location.pathname === "/bookmark" && "Bookmark") ||
              (location.pathname.includes("/post") && "Detail Post") ||
              (location.pathname === "/settings" && "Settings")}
          </h1>
        </header>
        <main>{children}</main>
        <nav className="navigation">
          {item.map((Item) => (
            <NavLink className="btn-nav" key={Item.title} to={Item.path}>
              <h1>{Item.title}</h1>
            </NavLink>
          ))}
        </nav>
      </section>
    </>
  );
}
