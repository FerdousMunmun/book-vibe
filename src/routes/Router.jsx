import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Books from "../pages/Books/Books";
import Homepage from "../pages/components/Homepage";
import ErrorPage from "../pages/ErrorPage/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout/>,
    children:[
      {

        index: true,
        element:<Homepage/>

    },
   {
    path: "/books",
    element: <Books/>,
  },


  ],
  errorElement:<ErrorPage/>
  },

 
]);