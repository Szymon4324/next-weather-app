import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city");

  if (!city) {
    return NextResponse.json({ error: "Nie podano miasta" }, { status: 400 });
  }

  const apiKey = process.env.OPENWEATHER_API_KEY;

  try {
    const currentRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=pl&appid=${apiKey}`,
    );
    const currentData = await currentRes.json();

    if (currentData.cod !== 200 && currentData.cod !== "200") {
      return NextResponse.json(
        { error: currentData.message },
        { status: Number(currentData.cod) },
      );
    }

    const forecastRes = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&lang=pl&appid=${apiKey}`,
    );
    const forecastData = await forecastRes.json();

    return NextResponse.json({ current: currentData, forecast: forecastData });
  } catch (error) {
    return NextResponse.json(
      { error: "Błąd podczas pobierania danych" },
      { status: 500 },
    );
  }
}
