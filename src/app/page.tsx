'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import MainTemp from './components/MainTemp';
import AirConditions from './components/AirConditions';
import useWeather from './hooks/useApi';
import LoadingSpinner from './components/Loading';

export default function Home() {
  const { data, isLoading, error, fetchData } = useWeather();
  const router = useRouter();

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchData(position.coords.latitude, position.coords.longitude);
        },
        (geoError) => {
          console.error(geoError.message);
          // router.push('/cities'); 
        }
      );
    } else {
      // router.push('/cities');
    }
  }, [fetchData, router]);

  if (isLoading) {
    return (
      <main className="flex justify-center items-center w-full h-screen">
        <LoadingSpinner />
      </main>
    );
  }

  if (error || !data) {
    return (
      <main className="flex flex-col justify-center items-center w-full h-screen gap-4">
        <p className="text-red-400">{error || 'Məlumat tapılmadı.'}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-sky-500 text-white rounded-md hover:bg-sky-600"
        >
          Yenidən Cəhd Et
        </button>
      </main>
    );
  }

  return (
    <main className="w-full max-w-4xl px-4">
      <MainTemp
        cityName={data.name}
        description={data.weather[0].description}
        temp={data.main.temp}
        icon={data.weather[0].icon}
      />
      <AirConditions
        feelsLike={data.main.feels_like}
        windSpeed={data.wind.speed}
        humidity={data.main.humidity}
        sunset={data.sys.sunset}
      />
    </main>
  );
}