import { GitHubBanner, Refine } from "@refinedev/core";
import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";

import routerProvider, {
  DocumentTitleHandler,
  NavigateToResource,
  UnsavedChangesNotifier,
} from "@refinedev/react-router";
import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import "./App.css";
import { ErrorComponent } from "./components/refine-ui/layout/error-component";
import { Layout } from "./components/refine-ui/layout/layout";
import { Toaster } from "./components/refine-ui/notification/toaster";
import { useNotificationProvider } from "./components/refine-ui/notification/use-notification-provider";
import { ThemeProvider } from "./components/refine-ui/theme/theme-provider";
import {
  BlogPostCreate,
  BlogPostEdit,
  BlogPostList,
  BlogPostShow,
} from "./pages/blog-posts";
import {
  CategoryCreate,
  CategoryEdit,
  CategoryList,
  CategoryShow,
} from "./pages/categories";
import { dataProvider } from "./providers/data";

export const resources =
  [
    {
      name: "blog_posts",
      dataProviderName: "remote-gw",
      list: "/remote-gateway/blog-posts",
      create: "/remote-gateway/blog-posts/create",
      edit: "/remote-gateway/blog-posts/edit/:id",
      show: "/remote-gateway/blog-posts/show/:id",
      meta: {
        dataProviderName: "remote-gw",
        canDelete: true,
        parent: "remote-gateway",
      },
    },
    {
      name: "categories",
      dataProviderName: "remote-gw",
      list: "/remote-gateway/categories",
      create: "/remote-gateway/categories/create",
      edit: "/remote-gateway/categories/edit/:id",
      show: "/remote-gateway/categories/show/:id",
      meta: {
        dataProviderName: "remote-gw",
        parent: "remote-gateway",
        canDelete: true,
      },
    },
  ]

export const useRoutes = () =>
  [
    <Route path="/remote-gateway">
      <Route index element={<BlogPostList />} />
      <Route path="blog-posts">
        <Route index element={<BlogPostList />} />
        <Route path="create" element={<BlogPostCreate />} />
        <Route path="edit/:id" element={<BlogPostEdit />} />
        <Route path="show/:id" element={<BlogPostShow />} />
      </Route>
      <Route path="categories">
        <Route index element={<CategoryList />} />
        <Route path="create" element={<CategoryCreate />} />
        <Route path="edit/:id" element={<CategoryEdit />} />
        <Route path="show/:id" element={<CategoryShow />} />
      </Route>
    </Route>,

  ]



function App() {
  const routes = useRoutes();
  return (
    <BrowserRouter>
      <GitHubBanner />
      <RefineKbarProvider>
        <ThemeProvider>
          <DevtoolsProvider>
            <Refine
              dataProvider={{
                'remote-gw': dataProvider,
                default: dataProvider,
              }}
              notificationProvider={useNotificationProvider()}
              routerProvider={routerProvider}
              resources={resources}
              options={{
                syncWithLocation: true,
                warnWhenUnsavedChanges: true,
              }}
            >
              <Routes>
                <Route
                  element={
                    <Layout>
                      <Outlet />
                    </Layout>
                  }
                >
                  <Route
                    index
                    element={<NavigateToResource resource="blog_posts" />}
                  />
                  <Route path="*" element={<ErrorComponent />} />
                  {routes}
                </Route>
              </Routes>

              <Toaster />
              <RefineKbar />
              <UnsavedChangesNotifier />
              <DocumentTitleHandler />
            </Refine>
            <DevtoolsPanel />
          </DevtoolsProvider>
        </ThemeProvider>
      </RefineKbarProvider>
    </BrowserRouter>
  );
}

export default App;
