import React from 'react';
import { WiHumidity, WiStrongWind } from 'react-icons/wi';
import { BsSunset, BsThermometerHalf } from 'react-icons/bs';

interface AirConditionsProps {
  feelsLike: number;
  windSpeed: number;
  humidity: number;
  sunset: number;
}

const AirConditions: React.FC<AirConditionsProps> = ({ feelsLike, windSpeed, humidity, sunset }) => {
  const sunsetTime = new Date(sunset * 1000).toLocaleTimeString('az-AZ', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const conditions = [
    {
      name: 'Real Hissiyyat',
      value: `${Math.round(feelsLike)}°`,
      icon: <BsThermometerHalf size={24} />,
    },
    {
      name: 'Külək',
      value: `${windSpeed.toFixed(1)} m/s`,
      icon: <WiStrongWind size={24} />,
    },
    {
      name: 'Nəmişlik',
      value: `${humidity}%`,
      icon: <WiHumidity size={24} />,
    },
    {
      name: 'Gün batır',
      value: sunsetTime,
      icon: <BsSunset size={24} />,
    },
  ];

  return (
    <div className="p-6 bg-white/10 rounded-lg backdrop-blur-sm mt-8 w-2xl">
      <h2 className="font-bold uppercase text-gray-300 mb-4 tracking-wider">Hava Şəraiti</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {conditions.map((item) => (
          <div key={item.name} className="flex items-center gap-3 p-3 bg-black/10 rounded-md">
            <div className="text-sky-300">{item.icon}</div>
            <div>
              <p className="text-sm text-gray-400">{item.name}</p>
              <p className="text-lg font-semibold text-white">{item.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AirConditions;