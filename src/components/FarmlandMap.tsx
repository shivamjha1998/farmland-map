// src/components/FarmlandMap.tsx
import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import MapView, {
  Marker,
  Polygon,
  PROVIDER_DEFAULT,
  Region,
  UrlTile,
} from 'react-native-maps';
import type { FarmlandPin, FieldPolygon } from '../api/wagriFarmland';

type Props = {
  region: Region;
  onRegionChangeComplete: (r: Region) => void;
  pins: FarmlandPin[];
  polygons: FieldPolygon[];
  loadingPins?: boolean;
  loadingPolygons?: boolean;
  onPressPin?: (pin: FarmlandPin) => void;
};

export const FarmlandMap: React.FC<Props> = ({
  region,
  onRegionChangeComplete,
  pins,
  polygons,
  loadingPins,
  loadingPolygons,
  onPressPin,
}) => {
  const mapRef = useRef<MapView>(null);
  const [currentRegion, setCurrentRegion] = useState<Region>(region);

  const handleRegionChangeComplete = (r: Region) => {
    setCurrentRegion(r);
    onRegionChangeComplete(r);
  };

  const zoomIn = () => {
    const newRegion: Region = {
      ...currentRegion,
      latitudeDelta: currentRegion.latitudeDelta / 2,
      longitudeDelta: currentRegion.longitudeDelta / 2,
    };
    mapRef.current?.animateToRegion(newRegion, 300);
    setCurrentRegion(newRegion);
  };

  const zoomOut = () => {
    const newRegion: Region = {
      ...currentRegion,
      latitudeDelta: currentRegion.latitudeDelta * 2,
      longitudeDelta: currentRegion.longitudeDelta * 2,
    };
    mapRef.current?.animateToRegion(newRegion, 300);
    setCurrentRegion(newRegion);
  };

  const isLoading = loadingPins || loadingPolygons;

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        provider={PROVIDER_DEFAULT}
        region={currentRegion}
        onRegionChangeComplete={handleRegionChangeComplete}
      >
        <UrlTile
          urlTemplate="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maximumZ={19}
        />

        {pins.map((pin) => (
          <Marker
            key={`${pin.CityCode}-${pin.Latitude}-${pin.Longitude}`}
            coordinate={{
              latitude: pin.Latitude,
              longitude: pin.Longitude,
            }}
            title={pin.LandCategory}
            description={`${pin.Address} / 面積: ${pin.Area ?? '―'}㎡`}
            onPress={() => onPressPin?.(pin)}
          />
        ))}

        {polygons.map((poly) => (
          <Polygon
            key={poly.FieldId}
            coordinates={poly.coordinates}
            tappable
            strokeColor="#FF0000"
            fillColor="rgba(255,0,0,0.3)"
            strokeWidth={2}
          />
        ))}
      </MapView>

      {isLoading && (
        <View style={styles.loader}>
          <ActivityIndicator />
        </View>
      )}

      {/* Zoom Buttons */}
      <View style={styles.zoomContainer}>
        <TouchableOpacity style={styles.zoomButton} onPress={zoomIn}>
          <Text style={styles.zoomButtonText}>＋</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.zoomButton} onPress={zoomOut}>
          <Text style={styles.zoomButtonText}>－</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  loader: {
    position: 'absolute',
    top: 16,
    right: 16,
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  zoomContainer: {
    position: 'absolute',
    bottom: 40,
    right: 16,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  zoomButton: {
    width: 40,
    height: 40,
    marginBottom: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2, // for Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 2,
  },
  zoomButtonText: {
    fontSize: 28,
    color: '#333',
  },
});
