import { useState, useCallback } from 'react';
import axios, { AxiosError } from 'axios';
import { WeatherData } from '@/app/types/weather';

interface UseWeatherReturn {
  data: WeatherData | null;
  isLoading: boolean;
  error: string | null;
  fetchData: (lat: number, lon: number) => void;
}

const useWeather = (): UseWeatherReturn => {
  const [data, setData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async (lat: number, lon: number) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.post<{ data: WeatherData }>('/api/get-weather', { lat, lon });
      setData(response.data.data);
    } catch (err) {
      const axiosError = err as AxiosError;
      console.error('Weather data fetch error:', axiosError.message);
      setError('Hava məlumatı alına bilmədi. Zəhmət olmasa, yenidən cəhd edin.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { data, isLoading, error, fetchData };
};

export default useWeather;