import { createBrowserRouter , RouterProvider } from 'react-router-dom';

import { Provider } from 'react-redux';
import store from './Store';
import MainContainer from './MainContainer';
import ProductsInfo from './ProductsInfo';
import Cartcomponent from './Cartcomponent';

const router = createBrowserRouter([
  {
    path:"/",
    element:<MainContainer/>
  },
  {
    path:"/ProductsInfo/:category",
    element:<ProductsInfo/>
  },
  {
    path:"/Cartcomponent",
    element: <Cartcomponent/>
  }
])



function App() {



  
  
  return (
    <Provider store={store}>
    <RouterProvider router={router}/>
    </Provider>
  )
}

export default App
