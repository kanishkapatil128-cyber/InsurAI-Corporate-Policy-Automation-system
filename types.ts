export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
  OTHER = 'Other'
}

export interface UserFormData {
  // Step 1
  city: string;
  pincode: string;
  age: number;
  gender: Gender;
  familyMembers: string; // e.g., "Self, Spouse"
  mobile: string;
  email?: string;
  
  // Step 2
  conditions: string[];
  
  // Step 3 (Selected Plan)
  selectedPlanId?: string;

  // Step 4 (Proposal)
  fullName?: string;
  addressLine1?: string;
  addressLine2?: string;
  nomineeName?: string;
  nomineeRelation?: string;
}

export interface InsurancePlan {
  id: string;
  name: string;
  provider: string;
  sumInsured: number; // In Lakhs
  premium: number; // Monthly
  features: string[];
  cashlessHospitals: number;
  claimSettlementRatio: number;
  isPopular?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface User {
  name: string;
  email: string;
}

export interface Claim {
  id: string;
  policyNumber: string;
  patientName: string;
  hospital: string;
  amount: number;
  status: 'Submitted' | 'Processing' | 'Approved' | 'Rejected';
  date: string;
}