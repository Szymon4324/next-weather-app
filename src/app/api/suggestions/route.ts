import { NextResponse } from "next/server";

interface LocationData {
  name: string;
  country: string;
  state?: string;
  lat: number;
  lon: number;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city");
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!city) {
    return NextResponse.json(
      { error: "Brak miasta do wyszukania" },
      { status: 400 },
    );
  }

  if (!apiKey) {
    return NextResponse.json({ error: "Brak klucza API " }, { status: 500 });
  }
  try {
    const res = await fetch(
      `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=10&appid=${apiKey}`,
    );
    const data: LocationData[] = await res.json();

    const uniqueData = data.filter(
      (value, index, self) =>
        index ===
        self.findIndex(
          (t) =>
            t.name === value.name &&
            t.country === value.country &&
            t.state === value.state,
        ),
    );

    return NextResponse.json(uniqueData.slice(0, 10));
  } catch (error) {
    return NextResponse.json(
      { error: "Błąd podczas pobierania podpowiedzi" },
      { status: 500 },
    );
  }
}
