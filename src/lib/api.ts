import { Festival, FestivalResponse } from '@/types/festival';

export async function getFestivals(): Promise<Festival[]> {
  const API_KEY = process.env.NEXT_PUBLIC_API_KEY;
  if (!API_KEY) return [];

  const url = `https://apis.data.go.kr/6260000/FestivalService/getFestivalKr?serviceKey=${API_KEY}&pageNo=1&numOfRows=100&resultType=json`;
  
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    const data: FestivalResponse = await res.json();
    return data.getFestivalKr?.item || [];
  } catch (error) {
    console.error('getFestivals Error:', error);
    return [];
  }
}

export async function getFestivalById(id: number): Promise<Festival | undefined> {
  const festivals = await getFestivals();
  return festivals.find(f => f.UC_SEQ === id);
}
