import { Link } from 'react-router-dom';

function Button({ children, disabled, to, type, onClick }) {
  const base =
    'inline-block text-sm font-semibold uppercase transition-colors duration-300 bg-yellow-400 rounded-full tracking-wise text-stone-800 hover:bg-yellow-300 focus:bg-yellow-300 focus:outline-none focus:ring focus:ring-yellow-300 focus:ring-offset-2 disabled:cursor-not-allowed ';

  const styes = {
    primary: base + ' md:px-6 md:py-4 px-4 py-3',
    small: base + ' py-2 px-4 md:px-5 md:py-2.5 text-xs',
    round: base + ' py-1 px-2.5 md:px-3.5 md:py-2 text-sm',
    secondary:
      'inline-block text-sm font-semibold uppercase transition-colors duration-300 border-2 border-stone-300 rounded-full tracking-wise text-stone-500 hover:bg-stone-300 hover:text-stone-800 focus:bg-stone-300 focus:text-stone-800 focus:outline-none focus:ring focus:ring-stone-200 focus:ring-offset-2 disabled:cursor-not-allowed md:px-6 md:py-3.5 px-4 py-2.5',
  };

  if (to)
    return (
      <Link to={to} className={styes[type]}>
        {children}
      </Link>
    );

  if (onClick)
    return (
      <button onClick={onClick} disabled={disabled} className={styes[type]}>
        {children}
      </button>
    );

  return (
    <button disabled={disabled} className={styes[type]}>
      {children}
    </button>
  );
}

export default Button;
