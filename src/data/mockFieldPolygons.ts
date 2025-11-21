export type MockFieldPolygon = {
    FieldId: string;
    coordinates: { latitude: number; longitude: number }[];
  };
  
  export const MOCK_FIELD_POLYGONS: MockFieldPolygon[] = [
    {
      FieldId: "FIELD-001",
      coordinates: [
        { latitude: 32.983342657, longitude: 130.445027811 },
        { latitude: 32.983442657, longitude: 130.444927811 },
        { latitude: 32.983442657, longitude: 130.445127811 },
        { latitude: 32.983242657, longitude: 130.445127811 },
        { latitude: 32.983242657, longitude: 130.444927811 },
      ],
    },
    {
      FieldId: "FIELD-002",  // for the Ueno pin
      coordinates: [
        { latitude: 35.7150,   longitude: 139.7740 },
        { latitude: 35.7153,   longitude: 139.7742 },
        { latitude: 35.7151,   longitude: 139.7744 },
        { latitude: 35.7148,   longitude: 139.7743 },
        { latitude: 35.7150,   longitude: 139.7740 },
      ],
    },
    {
      FieldId: "FIELD-003",  // for the Shibuya pin
      coordinates: [
        { latitude: 35.6586,   longitude: 139.7017 },
        { latitude: 35.6589,   longitude: 139.7019 },
        { latitude: 35.6587,   longitude: 139.7021 },
        { latitude: 35.6584,   longitude: 139.7020 },
        { latitude: 35.6586,   longitude: 139.7017 },
      ],
    },
    {
      FieldId: "FIELD-004",  // for Yokohama pin
      coordinates: [
        { latitude: 35.4475,   longitude: 139.6423 },
        { latitude: 35.4478,   longitude: 139.6426 },
        { latitude: 35.4476,   longitude: 139.6428 },
        { latitude: 35.4473,   longitude: 139.6427 },
        { latitude: 35.4475,   longitude: 139.6423 },
      ],
    },
    {
      FieldId: "FIELD-005",  // for Saitama pin
      coordinates: [
        { latitude: 35.8569,   longitude: 139.6489 },
        { latitude: 35.8572,   longitude: 139.6492 },
        { latitude: 35.8570,   longitude: 139.6494 },
        { latitude: 35.8567,   longitude: 139.6493 },
        { latitude: 35.8569,   longitude: 139.6489 },
      ],
    }
  ];