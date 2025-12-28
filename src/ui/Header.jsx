import { Link } from 'react-router-dom';
import SearhcOrder from '../features/order/SearchOrder.jsx';
import Username from '../features/user/Username.jsx';

function Header() {
  return (
    <header className="flex items-center justify-between border-b border-stone-200 bg-yellow-500 px-4 py-3 uppercase sm:px-6">
      <Link to="/" className="tracking-widest">
        Fast React pizza Co.
      </Link>

      <SearhcOrder></SearhcOrder>
      <Username></Username>
    </header>
  );
}

export default Header;
