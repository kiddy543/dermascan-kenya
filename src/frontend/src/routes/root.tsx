import { Layout } from "@/components/Layout";
import { Outlet, createRootRoute } from "@tanstack/react-router";

export const rootRoute = createRootRoute({
  component: function RootLayout() {
    return (
      <Layout>
        <Outlet />
      </Layout>
    );
  },
});
