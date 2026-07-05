/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PricingPlan {
  id: string;
  title: string;
  console: "PS5" | "PS4";
  type: "SOLO" | "DUEL";
  rates: {
    duration: string;
    price: number;
  }[];
  isPopular?: boolean;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  description: string;
  category: "ambience" | "setup" | "menu" | "storefront";
}

export interface BookingFormData {
  name: string;
  phone: string;
  date: string;
  time: string;
  console: "PS5 SOLO" | "PS5 DUEL" | "PS4 SOLO" | "PS4 DUEL" | "STEERING WHEEL RACING";
  players: number;
  duration: string;
  paymentMethod: "CASH AT STORE" | "ONLINE ADVANCE";
}

export interface Tournament {
  id: string;
  title: string;
  gameName: string;
  date: string;
  prizePool: string;
  entryFee: string;
  maxSlots: number;
  filledSlots: number;
  status: "UPCOMING" | "REGISTRATION CLOSED" | "LIVE";
}
