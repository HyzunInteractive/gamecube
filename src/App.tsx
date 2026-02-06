import './App.css';
// React-Router-Dom
import {
  createBrowserRouter as Router,
  RouterProvider
} from "react-router-dom";
// Pages
import { RootPage } from './pages'; 


const router = Router([
  {
    path: "/",
    element: <RootPage/>
  }
]);

function App() {

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
