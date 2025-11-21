import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { Region } from 'react-native-maps';
import {
  FarmlandPin,
  FieldPolygon,
  fetchFieldPolygonsByDistance,
} from '../api/wagriFarmland';
import { FarmlandMap } from '../components/FarmlandMap';
import { useFarmlandPins } from '../hooks/useFarmlandPins';

const INITIAL_REGION: Region = {
  latitude: 35.681236,
  longitude: 139.767125,
  latitudeDelta: 0.1,
  longitudeDelta: 0.1,
};

const POLYGON_DISTANCE_METERS = 80;

const FarmlandMapScreen: React.FC = () => {
  const [region, setRegion] = useState<Region>(INITIAL_REGION);
  const { pins, loading: loadingPins, error: pinsError } = useFarmlandPins(region);
  const [polygons, setPolygons] = useState<FieldPolygon[]>([]);
  const [loadingPolygons, setLoadingPolygons] = useState(false);
  const [polygonError, setPolygonError] = useState<string | null>(null);

  const handleRegionChangeComplete = useCallback((r: Region) => {
    setRegion(r);
  }, []);

  const handlePressPin = useCallback(async (pin: FarmlandPin) => {
    try {
      setLoadingPolygons(true);
      setPolygonError(null);

      const polys = await fetchFieldPolygonsByDistance({
        latitude: pin.Latitude,
        longitude: pin.Longitude,
        distance: POLYGON_DISTANCE_METERS,
        compressed: false,
      });

      setPolygons(polys);
    } catch (e: any) {
      console.error(e);
      setPolygonError(e?.message ?? 'Polygon fetch failed');
    } finally {
      setLoadingPolygons(false);
    }
  }, []);

  return (
    <View style={styles.container}>
      <FarmlandMap
        region={region}
        onRegionChangeComplete={handleRegionChangeComplete}
        pins={pins}
        polygons={polygons}
        loadingPins={loadingPins}
        loadingPolygons={loadingPolygons}
        onPressPin={handlePressPin}
      />
      {(pinsError || polygonError) && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>
            {pinsError || polygonError}
          </Text>
        </View>
      )}
    </View>
  );
};

export default FarmlandMapScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  errorBox: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255,0,0,0.2)',
  },
  errorText: {
    color: '#fff',
    fontSize: 12,
  },
});
