import logo from '../assets/Hero/BERNARDO.png'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Works', href: '/works' },
   { name: 'About', href: '/About' },
   { name: 'Services', href: '/services' },
  // { name: 'Contact Me', href: '/contact' },
 

]


export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();





const renderNavItem = (item, variant = 'desktop') => {
  const isActive = location.pathname === item.href;
  const isContact = item.name === 'Contact Me';

  const baseClass =
    variant === 'desktop'
      ? isContact
        ? 'btn rounded-md bg-[#000000] px-6 py-2 text-white text-sm font-medium hover:bg-[#CF0F49]'
        : `text-md font-medium ${isActive ? 'mel-tertiary' : 'text-gray-900'} hover:text-red-500`
      : isContact
      ? 'btn block text-lg font-medium text-white bg-[#000000] px-6 py-3 rounded-md hover:bg-[#CF0F49]'
      : 'block text-lg font-medium text-gray-900 hover:text-red-600';

  return (
    <Link
      key={item.name}
      to={item.href}
      className={`${baseClass} transition`}
      onClick={variant === 'mobile' ? () => setMobileMenuOpen(false) : undefined}
    >
      {item.name}
    </Link>
  );
};







  return (
   <header className="bg-white shadow-md fixed top-0 left-0 w-full z-50 ibm p-4">
  <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8 relative" aria-label="Global">
    {/* Logo (left) */}
    <div className="flex lg:flex-1">
      <Link to="/" className="flex items-center gap-2">
        <img src={logo} alt="BERNARDO" className="h-2 w-auto" />
      </Link>
    </div>

    {/* Center Nav (desktop only) */}
    <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-x-8">
      {navigation
        
        .map((item) => renderNavItem(item, 'desktop'))}
    </div>

    {/* Right - Contact Me Button */}
    <div className="hidden lg:flex lg:flex-1 justify-end">
      {renderNavItem('desktop')}
    </div>

    {/* Mobile menu toggle */}
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setMobileMenuOpen(true)}
        className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
      >
        <Bars3Icon className="h-6 w-6" aria-hidden="true" />
      </button>
    </div>
  </nav>

  {/* Mobile Drawer Menu */}
  {mobileMenuOpen && (
    <div className="lg:hidden fixed inset-0 bg-white z-50 p-6">
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className="text-xl font-bold"
          onClick={() => setMobileMenuOpen(false)}
        >
          <img src={logo} alt="BERNARDO" className="h-2 w-auto" />
        </Link>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="p-2 rounded-md text-gray-700"
        >
          <XMarkIcon className="h-6 w-6" />
        </button>
      </div>

      <div className="mt-6 space-y-4">
        {navigation.map((item) => renderNavItem(item, 'mobile'))}
      </div>
    </div>
  )}
</header>

  );
}
