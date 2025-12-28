import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Home from './ui/Home';
import Error from './ui/Error.jsx';
import Menu, { loader as menuLoader } from './features/menu/Menu';
import Cart from './features/cart/Cart';
import CreateOrder, {
  action as createOrderAction,
} from './features/order/CreateOrder';
import Order, { loader as orderLoader } from './features/order/Order.jsx';
import { action as updateOrderAction } from './features/order/UpdateOrder.jsx';
import AppLayout from './ui/AppLayout';

const router = createBrowserRouter([
  {
    element: <AppLayout></AppLayout>,
    errorElement: <Error></Error>,
    children: [
      { path: '/', element: <Home></Home> },
      {
        path: '/menu',
        element: <Menu></Menu>,
        loader: menuLoader,
        // we put error here bc menu is the only el that loads the data
        errorElement: <Error></Error>,
      },
      { path: '/cart', element: <Cart></Cart> },
      {
        path: '/order/new',
        element: <CreateOrder></CreateOrder>,
        action: createOrderAction,
      },
      {
        path: '/order/:orderId',
        element: <Order></Order>,
        loader: orderLoader,
        errorElement: <Error></Error>,
        action: updateOrderAction,
      },
    ],
  },
]);

function App() {
  return (
    <RouterProvider router={router} future={{ v7_startTransition: true }} />
  );
}

export default App;
