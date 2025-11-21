import { useEffect, useState } from 'react';
import type { Region } from 'react-native-maps';
import { FarmlandPin, fetchFarmlandPinsByBBox } from '../api/wagriFarmland';

export function useFarmlandPins(region: Region) {
  const [pins, setPins] = useState<FarmlandPin[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let timeoutId: NodeJS.Timeout;

    const run = () => {
      setLoading(true);
      setError(null);

      const minLatitude = region.latitude - region.latitudeDelta / 2;
      const maxLatitude = region.latitude + region.latitudeDelta / 2;
      const minLongitude = region.longitude - region.longitudeDelta / 2;
      const maxLongitude = region.longitude + region.longitudeDelta / 2;

      fetchFarmlandPinsByBBox({
        minLatitude,
        maxLatitude,
        minLongitude,
        maxLongitude,
      })
        .then((data) => {
          if (!cancelled) {
            setPins(data);
          }
        })
        .catch((e) => {
          if (!cancelled) {
            console.error(e);
            setError(e.message ?? 'Unknown error');
          }
        })
        .finally(() => {
          if (!cancelled) {
            setLoading(false);
          }
        });
    };

    // debounce a bit so it doesn’t fire on every tiny move
    timeoutId = setTimeout(run, 400);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [region]);

  return { pins, loading, error };
}
