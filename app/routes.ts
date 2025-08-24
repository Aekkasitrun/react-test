import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    route(
        "/", // path
        "components/AppLayout.tsx", // file
        [ // This is the array for children routes
            index("routes/Product.tsx"),
            route("cart", "routes/Cart.tsx")
        ]
    )
] satisfies RouteConfig;