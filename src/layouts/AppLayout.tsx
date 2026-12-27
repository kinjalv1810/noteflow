import { NavLink, Outlet } from "react-router";

const navItems = [
  { to: "/", label: "Notes" },
  { to: "/notebooks", label: "Notebooks" },
  { to: "/reminders", label: "Reminders" },
];

function AppLayout() {
  return (
    <div className="flex min-h-screen w-full bg-background text-text">
      <aside className="w-60 border-r flex flex-col gap-2 py-4 px-3 bg-surface border-border">
        <div className="text-xl font-bold px-3">NoteFlow</div>
        {navItems.map((navItem) => (
          <NavLink
            key={navItem.to}
            to={navItem.to}
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 ${
                isActive
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-muted hover:bg-background"
              }`
            }
          >
            {navItem.label}
          </NavLink>
        ))}
      </aside>
      <main className="p-2 flex-1">
        <Outlet />
      </main>
    </div>
  );
}
export default AppLayout;
