export interface Address {
  line1: string;
  line2?: string;

  city: string;
  district?: string;

  state: string;

  country: string;

  postalCode: string;
}