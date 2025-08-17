import { NextResponse } from 'next/server';
import { getWeatherData } from '@/app/utils/backend/openWeather';

export async function POST(req: Request) {
  try {
    const { lat, lon } = await req.json();

    if (typeof lat !== 'number' || typeof lon !== 'number') {
      return NextResponse.json({ error: 'Yanlış və ya əskik koordinatlar' }, { status: 400 });
    }

    const data = await getWeatherData({ lat, lon });
    return NextResponse.json({ data });

  } catch (error) {
    console.error('[GET_WEATHER_API_ERROR]', error);
    return NextResponse.json({ error: 'Serverdə daxili xəta baş verdi' }, { status: 500 });
  }
}