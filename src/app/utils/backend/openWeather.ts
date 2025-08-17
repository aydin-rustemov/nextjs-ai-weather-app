import axios from "axios";

interface GetWeatherDataProps {
  lat: number;
  lon: number;
}

export const getWeatherData = async ({ lat, lon }: GetWeatherDataProps) => {
  try {
    const getApiData = await axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric&lang=az`)
    console.log(getApiData.data);
    
    // const stringData = JSON.stringify(getApiData.data)

    return getApiData.data;
  } catch (error) {
    throw error; 
  }
};