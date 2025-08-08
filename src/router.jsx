import { createBrowserRouter } from "react-router-dom";
import Mainlayouts from "./layouts/Mainlayouts";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Publications from "./pages/Publications";
import Awards from "./pages/Awards";



const router=createBrowserRouter([
  {
    path:"/",
    element: <Mainlayouts></Mainlayouts>,
    errorElement: <h3 className="text-4xl font-bold">Route nai re pagla</h3>,
    children:[
      {
        path:'/',
        element:<Home></Home>
      },
      {
        path:"/work",
        element:<Work></Work>
      },
      {
        path:"/publications",
        element:<Publications></Publications>
      },
      {
        path:"/awards",
        element:<Awards></Awards>
      }


    ]
  }
]);

export default router;
