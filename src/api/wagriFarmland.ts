// src/api/wagriFarmland.ts

import { USE_MOCK, WAGRI_BASE_URL } from '../config/wagriConfig';
import { MOCK_FARMLAND_PINS, MockFarmlandPin } from '../data/mockFarmlandPins';
import { MOCK_FIELD_POLYGONS } from '../data/mockFieldPolygons';
import { getWagriToken } from './wagriToken';

export type FarmlandPin = {
  CityCode: string;
  Latitude: number;
  Longitude: number;
  Address: string;
  LandCategory: string;
  Area: number | null;
};

export type FieldPolygon = {
  FieldId: string;
  coordinates: { latitude: number; longitude: number }[];
};

export async function fetchFarmlandPinsByBBox(params: {
  minLatitude: number;
  maxLatitude: number;
  minLongitude: number;
  maxLongitude: number;
}): Promise<FarmlandPin[]> {
  if (USE_MOCK) {
    return MOCK_FARMLAND_PINS.map((pin: MockFarmlandPin) => ({
      CityCode: pin.CityCode,
      Latitude: pin.Latitude,
      Longitude: pin.Longitude,
      Address: pin.Address,
      LandCategory: pin.LandCategory,
      Area: pin.Area,
    }));
  }

  const token = await getWagriToken();

  const url = `${WAGRI_BASE_URL}/basic/farmland/AgriculturalLand/SearchByLongitudeLatitude` +
    `?minLatitude=${params.minLatitude}` +
    `&maxLatitude=${params.maxLatitude}` +
    `&minLongitude=${params.minLongitude}` +
    `&maxLongitude=${params.maxLongitude}`;

  const res = await fetch(url, {
    headers: {
      'X-Authorization': token,
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch farmland pins: ${res.status} ${text}`);
  }

  const data = (await res.json()) as FarmlandPin[];
  return data;
}

export async function fetchFieldPolygonsByDistance(params: {
  latitude: number;
  longitude: number;
  distance: number;
  compressed?: boolean;
}): Promise<FieldPolygon[]> {
  if (USE_MOCK) {
    return MOCK_FIELD_POLYGONS;
  }

  const token = await getWagriToken();
  const cmp = params.compressed ? 1 : 0;

  const url =
    `${WAGRI_BASE_URL}/basic/farmland/FieldPolygonID3/GetDistance` +
    `?lat=${params.latitude}` +
    `&lng=${params.longitude}` +
    `&Distance=${params.distance}` +
    `&cmp=${cmp}`;

  const res = await fetch(url, {
    headers: {
      'X-Authorization': token,
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch field polygons: ${res.status} ${text}`);
  }

  const raw = (await res.json()) as any[];
  const polygons: FieldPolygon[] = raw
    .map(item => {
      const coordsRaw: any[] = item.coordinates ?? item.Coordinates ?? [];
      const coordsMapped = coordsRaw
        .map((pt: any) => {
          if (pt.Latitude != null && pt.Longitude != null) {
            return { latitude: pt.Latitude, longitude: pt.Longitude };
          }
          if (Array.isArray(pt) && pt.length >= 2) {
            return { latitude: pt[1], longitude: pt[0] };
          }
          return null;
        })
        .filter((c): c is {latitude: number; longitude: number} => c !== null);

      if (coordsMapped.length < 3) {
        return null;
      }

      return {
        FieldId: item.FieldId ?? item.Id ?? '',
        coordinates: coordsMapped,
      };
    })
    .filter((poly): poly is FieldPolygon => poly !== null);

  return polygons;
}
