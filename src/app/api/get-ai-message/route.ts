import { NextResponse } from 'next/server';
import { getWeatherData } from '@/app/utils/backend/openWeather';
import { geminiApi } from '@/app/utils/backend/geminiApi';

export async function POST(req: Request) {
  try {
    const { lat,lon } = await req.json();
    console.log(lat,lon);
    

    if (!lat || !lon) {
      return NextResponse.json({ error: 'Lat və lon dəyərləri yoxdur' }, { status: 400 });
    }
    const data = await getWeatherData({lat,lon})
    
    const response = await geminiApi(JSON.stringify(data))
    console.log(response);
    
    return NextResponse.json({ data: response});

  } catch (error) {
    return NextResponse.json({ error: error}, { status: 500 });
  }
}