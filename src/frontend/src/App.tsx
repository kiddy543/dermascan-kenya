import { aboutRoute } from "@/routes/about";
import { indexRoute } from "@/routes/index";
import { resultsRoute } from "@/routes/results";
import { rootRoute } from "@/routes/root";
import { RouterProvider, createRouter } from "@tanstack/react-router";

const routeTree = rootRoute.addChildren([indexRoute, resultsRoute, aboutRoute]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
