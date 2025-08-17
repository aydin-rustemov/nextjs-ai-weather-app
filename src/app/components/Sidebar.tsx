import Link from 'next/link';
import React from 'react';
import { TiWeatherCloudy } from 'react-icons/ti';
import { MdOutlineLocationCity } from 'react-icons/md';
import Image from 'next/image';

const Sidebar = () => {
  const links = [
    {
      name: 'Hava',
      href: '/',
      icon: <TiWeatherCloudy size={28} />,
    },
    {
      name: 'Şəhərlər',
      href: '/cities', 
      icon: <MdOutlineLocationCity size={28} />,
    },
  ];

  return (
    <aside className="text-gray-300 flex flex-col bg-white/10 rounded-lg items-center gap-y-6 py-6 px-4 backdrop-blur-sm">
      <Link href="/">
        <Image
          src="https://openweathermap.org/img/wn/04d@2x.png"
          width={60}
          height={60}
          alt="Weather App Logo"
        />
      </Link>

      <nav className="flex flex-col gap-y-6">
        {links.map((link) => (
          <Link
            href={link.href}
            key={link.name}
            className="flex flex-col items-center gap-1 text-center p-2 rounded-md hover:bg-white/10 transition-colors duration-200"
            title={link.name}
          >
            {link.icon}
            <span className="text-xs">{link.name}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;