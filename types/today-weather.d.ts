export interface UnitData {
  UnitType: number;
  Value: number;
  Unit: string;
}

export interface UnitDataWithPhrase extends UnitData {
  Phrase: string;
}

export interface Measurement {
  Metric: UnitData;
  Imperial: UnitData;
}

export interface PhraseMeasurement {
  Metric: {
    Phrase: string,
    UnitType: number,
    Value: number,
    Unit: string
  };
  Imperial: UnitDataWithPhrase;
}

export interface TemperatureRange {
  Minimum: Measurement;
  Maximum: Measurement;
}

export interface WindDirection {
  Degrees: number;
  Localized: string;
  English: string;
}

export interface Wind {
  Direction: WindDirection;
  Speed: Measurement;
}

export interface WindGust {
  Speed: Measurement;
}

export interface PressureTendency {
  localizedText: string;
  code: string;
}

export interface PrecipitationSummary {
  Precipitation: Measurement;
  PastHour: Measurement;
  Past3Hours: Measurement;
  Past6Hours: Measurement;
  Past9Hours: Measurement;
  Past12Hours: Measurement;
  Past18Hours: Measurement;
  Past24Hours: Measurement;
}

export interface TemperatureSummary {
  Past6HourRange: TemperatureRange;
  Past12HourRange: TemperatureRange;
  Past24HourRange: TemperatureRange;
}

export interface WeatherObservation {
  LocalObservationDateTime: string;
  EpochTime: number;
  WeatherText: string;
  WeatherIcon: number;
  HasPrecipitation: boolean;
  PrecipitationType: string | null;
  IsDayTime: boolean;
  Temperature: Measurement;
  RealFeelTemperature: PhraseMeasurement;
  RealFeelTemperatureShade: PhraseMeasurement;
  RelativeHumidity: number;
  IndoorRelativeHumidity: unknown;
  DewPoint: Measurement;
  Wind: Wind;
  WindGust: WindGust;
  UVIndex: unknown;
  UVIndexFloat: unknown;
Doctype: unknown;
  Visibility: Measurement;
  ObstructionsToVisibility: unknown;
  CloudCover: unknown;
  Ceiling: Measurement;
  Pressure: Measurement;
  PressureTendency: PressureTendency;
  Past24HourTemperatureDeparture: Measurement;
  WindChillTemperature: Measurement;
  WetBulbTemperature: Measurement;
  WetBulbGlobeTemperature: Measurement;
  Precip1hr: Measurement;
  PrecipitationSummary: PrecipitationSummary;
  TemperatureSummary: TemperatureSummary;
  MobileLink: string;
  Link: string;
  ApparentTemperature: Measurement;
}

export type WeatherNow = WeatherObservation[];