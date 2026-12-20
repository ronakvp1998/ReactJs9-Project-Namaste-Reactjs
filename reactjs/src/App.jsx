import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
// import About from "./components/About";
import Contact from "./components/Contact";
import Cart from "./components/Cart";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import RestaurantMenu from "./components/RestaurantMenu";
import Error from "./components/Error.jsx"
// import Grocery from "./components/Grocery.jsx";
import { lazy,Suspense } from "react";

const Grocery = lazy( () => import("./components/Grocery.jsx"));
const About = lazy(() => import("./components/About.jsx"));

const App = () => {
    return(
        <div className="app">
            <Header/>
            <Outlet/>
        </div>
    )
};

const appRouter = createBrowserRouter([
    {
        path:"/",
        element: <App/>,
        errorElement: <Error/>,
        children: [
            {
                path:"/",
                element: <Suspense fallback={<h1>Loading...</h1>}><Body/></Suspense>,
                errorElement: <Error/>,
            },
            {
                path:"/about",
                element:<About/>,
                errorElement:<Error/>,
            },
            {
                path: "/contact",
                element: <Contact/>,
                errorElement:<Error/>,
            },
            {
                path: "/cart",
                element: <Cart/>,
                errorElement:<Error/>,
            },
            {
                path: "/grocery",
                element: <Suspense fallback={<h1>Loading...</h1>}><Grocery/></Suspense>,
                errorElement:<Error/>,
            },
            {
                path:"/restaurant/:resId",
                element: <RestaurantMenu />,
                errorElement: <Error/>
            }
        ]
    }
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);