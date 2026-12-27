import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

import menuList from 'utils/constants/menu';

const Navbar = () => {
  const { pathname } = useRouter();
  const [isOpen, setIsOpen] = React.useState(false);
  const close = () => setIsOpen(false);

  return (
    <header
      className='absolute inset-x-0 top-0 z-50'
      onKeyDown={(e) => e.key === 'Escape' && close()}
    >
      <nav
        aria-label='Main'
        className='mx-auto flex max-w-[100rem] items-center justify-between px-5 py-5 md:px-10 md:py-7'
      >
        <Link href='/' onClick={close} className='display text-2xl'>
          KEERATI
          <span className='dot' />
        </Link>

        <ul className='hidden gap-7 md:flex'>
          {menuList.map(({ href, name }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? 'page' : undefined}
                className='py-2 decoration-sun decoration-2 underline-offset-8 hover:underline aria-[current=page]:font-semibold aria-[current=page]:underline'
              >
                {name}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type='button'
          aria-expanded={isOpen}
          aria-controls='mobile-menu'
          onClick={() => setIsOpen(!isOpen)}
          className='-mr-3 cursor-pointer p-3 font-semibold md:hidden'
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>
      </nav>

      <ul
        id='mobile-menu'
        hidden={!isOpen}
        className='border-y border-line bg-sky px-5 py-4 md:hidden'
      >
        {menuList.map(({ href, name }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={close}
              aria-current={pathname === href ? 'page' : undefined}
              className='display block py-3 text-3xl aria-[current=page]:text-deep'
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </header>
  );
};

export default Navbar;
