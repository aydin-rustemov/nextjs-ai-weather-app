import React from 'react';
import Image from 'next/image';

interface MainTempProps {
  cityName: string;
  description: string;
  temp: number;
  icon: string;
}

const MainTemp: React.FC<MainTempProps> = ({ cityName, description, temp, icon }) => {
  return (
    <div className="flex justify-between items-center text-white">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl md:text-5xl font-bold tracking-wide">{cityName}</h1>
        <p className="text-lg capitalize">{description}</p>
        <span className="text-6xl md:text-7xl font-light mt-6">{Math.round(temp)}&deg;</span>
      </div>
      <div>
        <Image
          src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
          width={160}
          height={160}
          alt={description}
          priority 
        />
      </div>
    </div>
  );
};

export default MainTemp;