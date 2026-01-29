import { createRootRoute, Link, Outlet } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <div className="min-h-screen bg-base text-text">
      <nav className="flex items-center gap-4 border-b border-surface1 px-4 py-3">
        <Link
          to="/"
          className="font-semibold text-mauve hover:text-lavender transition-colors"
        >
          Overcooked Tracker
        </Link>
        <Link
          to="/games"
          className="text-subtext1 hover:text-text transition-colors"
          activeProps={{ className: 'text-text font-medium' }}
        >
          All Games
        </Link>
      </nav>
      <main className="p-4">
        <Outlet />
      </main>
      <TanStackRouterDevtools />
    </div>
  );
}
