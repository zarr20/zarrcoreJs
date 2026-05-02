/**
 * Router Configuration
 * Uses zarrcore-js generated routes
 */

import { createBrowserRouter, RouterProvider, RouteObject } from "react-router-dom";
import { Suspense } from "react";
import generatedRoutes from "./router";

// Loading component
const PageLoader = () => <div className="page-loader">Loading...</div>;

// Wrap lazy component with Suspense wrapper
const wrapWithSuspense = (LazyComponent: React.LazyExoticComponent<any>) => {
    return function WrappedComponent() {
        return (
            <Suspense fallback={<PageLoader />}>
                <LazyComponent />
            </Suspense>
        );
    };
};

// Transform generated routes
const routes: RouteObject[] = generatedRoutes.map((route: any) => ({
    path: route.path,
    Component: wrapWithSuspense(route.component),
}));

const router = createBrowserRouter(routes);

export function AppRouter() {
    return <RouterProvider router={router} />;
}

export default AppRouter;
