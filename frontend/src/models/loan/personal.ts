export interface Address {
  line1: string;
  line2?: string;

  city: string;
  district: string;
  state: string;
  country: string;

  postalCode: string;
}

export interface ContactInfo {
  email: string;
  mobile: string;
  alternateMobile?: string;
}

export interface IdentityInfo {
  pan: string;
  aadhaar: string;
}

export interface PersonalInfo {
  firstName: string;
  middleName?: string;
  lastName: string;

  dateOfBirth: string;

  gender: string;

  contact: ContactInfo;

  identity: IdentityInfo;

  address: Address;
}