// src/data/mockFarmlandPins.ts

export type MockFarmlandPin = {
    CityCode: string;
    Latitude: number;
    Longitude: number;
    Address: string;
    LandCategoryCode: string;
    LandCategory: string;
    Area: number | null;
    AgriculturalVibrationMethodClassificationCode: string;
    AgriculturalVibrationMethodClassification: string;
    CityPlanningActClassificationCode: string;
    CityPlanningActClassification: string;
    IntentionOwnerAgriculturalLandCode: string;
    IntentionOwnerAgriculturalLand: string;
    FarmerNumber: string;
    RightClassificationCode: string;
    RightClassification: string;
    StartDuration: string;
    EndDuration: string;
    FarmlandIntermediaryManagementStatusCode: string;
    FarmlandIntermediaryManagementStatus: string;
    IsIdleAgriculturalLandCode: string;
    IsIdleAgriculturalLand: string;
    DescriptiveStudyData: string;
    OwnerAssuranceStatusCode: string;
    OwnerAssuranceStatus: string;
    OwnerAssurancePublicNoticeDate: string;
    IntentionOwnerIdleAgriculturalLandCode: string;
    IntentionOwnerIdleAgriculturalLand: string;
    UseIntentionSurveyData: string;
    FarmlandIntermediaryManagementInstitutionRecommendedDate: string;
    FarmlandIntermediaryManagementInstitutionArbitrationDate: string;
    MeasuresDate: string;
    MayorOfTheMunicipalityMeasuresPublicNoticeDate: string;
    JurisdictionAgricultureCommitteeName: string;
  };
  
  export const MOCK_FARMLAND_PINS: MockFarmlandPin[] = [
    {
      CityCode: "432041",
      Latitude: 32.983342657,
      Longitude: 130.445027811,
      Address: "熊本県荒尾市宮内字折口445",
      LandCategoryCode: "1",
      LandCategory: "田",
      Area: 568,
      AgriculturalVibrationMethodClassificationCode: "1",
      AgriculturalVibrationMethodClassification: "農業振興地域内・農用地区域内",
      CityPlanningActClassificationCode: "2",
      CityPlanningActClassification: "市街化調整区域",
      IntentionOwnerAgriculturalLandCode: "0",
      IntentionOwnerAgriculturalLand: "農地に関する意向の表明なし",
      FarmerNumber: "a1edea92d2a6d806dc7176f39d8091f9",
      RightClassificationCode: "0",
      RightClassification: "賃借権等の設定がない",
      StartDuration: "",
      EndDuration: "",
      FarmlandIntermediaryManagementStatusCode: "0",
      FarmlandIntermediaryManagementStatus: "農地中間管理権が設定されていない",
      IsIdleAgriculturalLandCode: "3",
      IsIdleAgriculturalLand: "遊休農地ではない",
      DescriptiveStudyData: "20161003",
      OwnerAssuranceStatusCode: "2",
      OwnerAssuranceStatus: "調査中",
      OwnerAssurancePublicNoticeDate: "",
      IntentionOwnerIdleAgriculturalLandCode: "6",
      IntentionOwnerIdleAgriculturalLand: "調査対象外",
      UseIntentionSurveyData: "20150309",
      FarmlandIntermediaryManagementInstitutionRecommendedDate: "",
      FarmlandIntermediaryManagementInstitutionArbitrationDate: "",
      MeasuresDate: "",
      MayorOfTheMunicipalityMeasuresPublicNoticeDate: "",
      JurisdictionAgricultureCommitteeName: "荒尾市農業委員会"
    },
    {
      CityCode: "132001",
      Latitude: 35.7150,
      Longitude: 139.7740,
      Address: "東京都千代田区丸の内1-1-1",
      LandCategoryCode: "2",
      LandCategory: "畑",
      Area: 120,
      AgriculturalVibrationMethodClassificationCode: "0",
      AgriculturalVibrationMethodClassification: "調査中",
      CityPlanningActClassificationCode: "1",
      CityPlanningActClassification: "市街化区域",
      IntentionOwnerAgriculturalLandCode: "1",
      IntentionOwnerAgriculturalLand: "農地転用を希望",
      FarmerNumber: "b2fedea92d2a6d806dc7176f39d8000a1",
      RightClassificationCode: "1",
      RightClassification: "所有権あり",
      StartDuration: "2023-04-01",
      EndDuration: "2028-03-31",
      FarmlandIntermediaryManagementStatusCode: "1",
      FarmlandIntermediaryManagementStatus: "農地中間管理権が設定されている",
      IsIdleAgriculturalLandCode: "1",
      IsIdleAgriculturalLand: "遊休農地",
      DescriptiveStudyData: "20240115",
      OwnerAssuranceStatusCode: "1",
      OwnerAssuranceStatus: "所在確認済み",
      OwnerAssurancePublicNoticeDate: "20240201",
      IntentionOwnerIdleAgriculturalLandCode: "3",
      IntentionOwnerIdleAgriculturalLand: "売却希望",
      UseIntentionSurveyData: "20240210",
      FarmlandIntermediaryManagementInstitutionRecommendedDate: "20240315",
      FarmlandIntermediaryManagementInstitutionArbitrationDate: "",
      MeasuresDate: "",
      MayorOfTheMunicipalityMeasuresPublicNoticeDate: "",
      JurisdictionAgricultureCommitteeName: "千代田区農業委員会"
    },
    {
      CityCode: "131045",  // example: Tokyo-23-ward code
      Latitude: 35.715,     // around Ueno, Tokyo
      Longitude: 139.774,
      Address: "東京都台東区上野公園3-1",
      LandCategoryCode: "1",
      LandCategory: "田",
      Area: 300,
      AgriculturalVibrationMethodClassificationCode: "1",
      AgriculturalVibrationMethodClassification: "農業振興地域内・農用地区域内",
      CityPlanningActClassificationCode: "1",
      CityPlanningActClassification: "市街化区域",
      IntentionOwnerAgriculturalLandCode: "0",
      IntentionOwnerAgriculturalLand: "農地に関する意向の表明なし",
      FarmerNumber: "c3edea92d2a6d806dc7176f39d8011b2",
      RightClassificationCode: "0",
      RightClassification: "賃借権等の設定がない",
      StartDuration: "",
      EndDuration: "",
      FarmlandIntermediaryManagementStatusCode: "0",
      FarmlandIntermediaryManagementStatus: "農地中間管理権が設定されていない",
      IsIdleAgriculturalLandCode: "3",
      IsIdleAgriculturalLand: "遊休農地ではない",
      DescriptiveStudyData: "20240401",
      OwnerAssuranceStatusCode: "2",
      OwnerAssuranceStatus: "調査中",
      OwnerAssurancePublicNoticeDate: "",
      IntentionOwnerIdleAgriculturalLandCode: "6",
      IntentionOwnerIdleAgriculturalLand: "調査対象外",
      UseIntentionSurveyData: "20240415",
      FarmlandIntermediaryManagementInstitutionRecommendedDate: "",
      FarmlandIntermediaryManagementInstitutionArbitrationDate: "",
      MeasuresDate: "",
      MayorOfTheMunicipalityMeasuresPublicNoticeDate: "",
      JurisdictionAgricultureCommitteeName: "台東区農業委員会"
    },
    {
      CityCode: "131018",  // another ward
      Latitude: 35.6586,   // around Shibuya
      Longitude: 139.7017,
      Address: "東京都渋谷区宇田川町21-1",
      LandCategoryCode: "2",
      LandCategory: "畑",
      Area: 180,
      AgriculturalVibrationMethodClassificationCode: "0",
      AgriculturalVibrationMethodClassification: "調査中",
      CityPlanningActClassificationCode: "1",
      CityPlanningActClassification: "市街化区域",
      IntentionOwnerAgriculturalLandCode: "1",
      IntentionOwnerAgriculturalLand: "農地転用を希望",
      FarmerNumber: "d4edea92d2a6d806dc7176f39d8022c3",
      RightClassificationCode: "1",
      RightClassification: "所有権あり",
      StartDuration: "2022-10-01",
      EndDuration: "2027-09-30",
      FarmlandIntermediaryManagementStatusCode: "1",
      FarmlandIntermediaryManagementStatus: "農地中間管理権が設定されている",
      IsIdleAgriculturalLandCode: "1",
      IsIdleAgriculturalLand: "遊休農地",
      DescriptiveStudyData: "20240305",
      OwnerAssuranceStatusCode: "1",
      OwnerAssuranceStatus: "所在確認済み",
      OwnerAssurancePublicNoticeDate: "20240320",
      IntentionOwnerIdleAgriculturalLandCode: "3",
      IntentionOwnerIdleAgriculturalLand: "売却希望",
      UseIntentionSurveyData: "20240330",
      FarmlandIntermediaryManagementInstitutionRecommendedDate: "20240410",
      FarmlandIntermediaryManagementInstitutionArbitrationDate: "",
      MeasuresDate: "",
      MayorOfTheMunicipalityMeasuresPublicNoticeDate: "",
      JurisdictionAgricultureCommitteeName: "渋谷区農業委員会"
    },
    {
      CityCode: "14100",   // example: Kanagawa Prefecture (Yokohama)
      Latitude: 35.4475,
      Longitude: 139.6423,
      Address: "神奈川県横浜市西区みなとみらい2-2-1",
      LandCategoryCode: "1",
      LandCategory: "田",
      Area: 420,
      AgriculturalVibrationMethodClassificationCode: "1",
      AgriculturalVibrationMethodClassification: "農業振興地域内・農用地区域内",
      CityPlanningActClassificationCode: "2",
      CityPlanningActClassification: "市街化調整区域",
      IntentionOwnerAgriculturalLandCode: "0",
      IntentionOwnerAgriculturalLand: "農地に関する意向の表明なし",
      FarmerNumber: "e5edea92d2a6d806dc7176f39d8033d4",
      RightClassificationCode: "0",
      RightClassification: "賃借権等の設定がない",
      StartDuration: "",
      EndDuration: "",
      FarmlandIntermediaryManagementStatusCode: "0",
      FarmlandIntermediaryManagementStatus: "農地中間管理権が設定されていない",
      IsIdleAgriculturalLandCode: "3",
      IsIdleAgriculturalLand: "遊休農地ではない",
      DescriptiveStudyData: "20240420",
      OwnerAssuranceStatusCode: "2",
      OwnerAssuranceStatus: "調査中",
      OwnerAssurancePublicNoticeDate: "",
      IntentionOwnerIdleAgriculturalLandCode: "6",
      IntentionOwnerIdleAgriculturalLand: "調査対象外",
      UseIntentionSurveyData: "20240505",
      FarmlandIntermediaryManagementInstitutionRecommendedDate: "",
      FarmlandIntermediaryManagementInstitutionArbitrationDate: "",
      MeasuresDate: "",
      MayorOfTheMunicipalityMeasuresPublicNoticeDate: "",
      JurisdictionAgricultureCommitteeName: "横浜市農業委員会"
    },
    {
      CityCode: "11201",   // Saitama Prefecture (example)
      Latitude: 35.8569,
      Longitude: 139.6489,
      Address: "埼玉県さいたま市大宮区桜木町1-7-5",
      LandCategoryCode: "2",
      LandCategory: "畑",
      Area: 250,
      AgriculturalVibrationMethodClassificationCode: "0",
      AgriculturalVibrationMethodClassification: "調査中",
      CityPlanningActClassificationCode: "1",
      CityPlanningActClassification: "市街化区域",
      IntentionOwnerAgriculturalLandCode: "1",
      IntentionOwnerAgriculturalLand: "農地転用を希望",
      FarmerNumber: "f6edea92d2a6d806dc7176f39d8044e5",
      RightClassificationCode: "1",
      RightClassification: "所有権あり",
      StartDuration: "2021-05-01",
      EndDuration: "2026-04-30",
      FarmlandIntermediaryManagementStatusCode: "1",
      FarmlandIntermediaryManagementStatus: "農地中間管理権が設定されている",
      IsIdleAgriculturalLandCode: "1",
      IsIdleAgriculturalLand: "遊休農地",
      DescriptiveStudyData: "20240430",
      OwnerAssuranceStatusCode: "1",
      OwnerAssuranceStatus: "所在確認済み",
      OwnerAssurancePublicNoticeDate: "20240510",
      IntentionOwnerIdleAgriculturalLandCode: "3",
      IntentionOwnerIdleAgriculturalLand: "売却希望",
      UseIntentionSurveyData: "20240520",
      FarmlandIntermediaryManagementInstitutionRecommendedDate: "20240525",
      FarmlandIntermediaryManagementInstitutionArbitrationDate: "",
      MeasuresDate: "",
      MayorOfTheMunicipalityMeasuresPublicNoticeDate: "",
      JurisdictionAgricultureCommitteeName: "さいたま市農業委員会"
    }    
  ];
  