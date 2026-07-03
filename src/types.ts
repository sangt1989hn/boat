export interface MultiLang {
  vi: string;
  en: string;
}

export type BoatType = 'dock' | 'resort' | 'restaurant' | 'farming' | 'developer';

export interface Boat {
  id: string;
  type: BoatType;
  ph: number; // Index to matching background image/SVG (0 to 3)
  loc: MultiLang;
  name: string;
  tag: MultiLang;
  cap: number; // Passenger capacity
  len: string; // Length (e.g., "18 m")
  cabin: string; // Layout of cabins or lounge sections
  speed: string; // Top speed
  price: number; // Pricing in million VND
  unit: MultiLang; // pricing unit (e.g., "/ 4 giờ" or "/ hour")
  desc: MultiLang; // Description details
}

export interface AddonOption {
  id: string;
  price: number; // in million VND
  vi: string;
  en: string;
}

export interface BookingState {
  step: number;
  boatId: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  pkgIndex: number;
  selectedAddons: string[];
  name: string;
  phone: string;
  email: string;
  notes: string;
}

export type ThemePreset = 'midnight' | 'ocean' | 'slate' | 'noir';
export type HeroPreset = 'bleed' | 'split' | 'center';
export type FontPreset = 'cormorant' | 'marcellus';
export type ActiveView = 'home' | 'fleet' | 'detail' | 'booking';
