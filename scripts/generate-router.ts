/**
 * Router Generator Script
 * Uses zarrcore-js routerMapper to generate React Router routes
 */

import { reactRouterWriter, routerMapper } from "zarrcore-js/router";


routerMapper({
    pages: { dir: "./pages" },
    output: { dir: "./router" },
    importBase: "../pages",
    writer: reactRouterWriter()
});

console.log("✔ zarrcore router generated");

