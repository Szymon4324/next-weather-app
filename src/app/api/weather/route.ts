import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city");
  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");

  if (!city && (!lat || !lon)) {
    return NextResponse.json(
      { error: "Nie podano miasta ani współrzędnych" },
      { status: 400 },
    );
  }

  const apiKey = process.env.OPENWEATHER_API_KEY;

  let currentWeatherUrl = "";
  let forecastUrl = "";

  if (lat && lon) {
    currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=pl&appid=${apiKey}`;
    forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&lang=pl&appid=${apiKey}`;
  } else {
    currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=pl&appid=${apiKey}`;
    forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&lang=pl&appid=${apiKey}`;
  }

  try {
    const currentRes = await fetch(currentWeatherUrl);
    const currentData = await currentRes.json();

    if (currentData.cod !== 200 && currentData.cod !== "200") {
      return NextResponse.json(
        { error: currentData.message },
        { status: Number(currentData.cod) },
      );
    }

    const forecastRes = await fetch(forecastUrl);
    const forecastData = await forecastRes.json();

    return NextResponse.json({ current: currentData, forecast: forecastData });
  } catch (error) {
    return NextResponse.json(
      { error: "Błąd podczas pobierania danych" },
      { status: 500 },
    );
  }
}
