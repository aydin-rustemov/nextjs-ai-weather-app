'use client';

import React, { useEffect, useState } from 'react';
import axios, { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import LoadingSpinner from './Loading'; 

const AIText: React.FC = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [aiMessage, setAiMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAiMessage = async (lat: number, lon: number) => {
      try {
        const { data } = await axios.post<{ data: string }>('/api/get-ai-message', { lat, lon });
        setAiMessage(data.data);
      } catch (err) {
        const axiosError = err as AxiosError;
        console.error('AI message fetch error:', axiosError.message);
        setError('Süni intellekt məsləhəti alına bilmədi.');
      } finally {
        setIsLoading(false);
      }
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchAiMessage(position.coords.latitude, position.coords.longitude);
        },
        (geoError) => {
          console.error('Geolocation error:', geoError.message);
          // router.push('/cities');
        }
      );
    } else {
      router.push('/cities');
    }
  }, [router]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center w-full h-full p-5 bg-white/10 rounded-lg">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-5 bg-red-500/20 text-red-300 rounded-lg text-center">
        {error}
      </div>
    );
  }

  return (
    <aside className="p-6 bg-white/10 rounded-lg backdrop-blur-sm max-w-sm">
      <h3 className="text-lg font-semibold text-sky-300 mb-3">Günün Məsləhəti 🤖</h3>
      <p className="text-gray-300 leading-relaxed text-justify">{aiMessage}</p>
    </aside>
  );
};

export default AIText;