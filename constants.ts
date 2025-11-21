import { InsurancePlan } from './types';

export const MOCK_PLANS: InsurancePlan[] = [
  {
    id: 'plan_1',
    name: 'HealthShield Gold',
    provider: 'MediSure Prime',
    sumInsured: 500000,
    premium: 650,
    features: ['No Room Rent Limit', 'Free Annual Checkup', 'Restoration Benefit'],
    cashlessHospitals: 8500,
    claimSettlementRatio: 98.4,
    isPopular: true,
  },
  {
    id: 'plan_2',
    name: 'LifeCare Premium',
    provider: 'Global Health',
    sumInsured: 1000000,
    premium: 920,
    features: ['Maternity Cover', 'OPD Cover', 'Global Coverage'],
    cashlessHospitals: 11000,
    claimSettlementRatio: 99.1,
  },
  {
    id: 'plan_3',
    name: 'SafeGuard Plus',
    provider: 'Trust Shield',
    sumInsured: 300000,
    premium: 450,
    features: ['Ayush Treatment', 'Pre-Post Hospitalization'],
    cashlessHospitals: 6000,
    claimSettlementRatio: 96.5,
  },
  {
    id: 'plan_4',
    name: 'Senior Citizen Red',
    provider: 'MediSure Prime',
    sumInsured: 500000,
    premium: 1200,
    features: ['Critical Illness', 'Home Care', 'Dialysis Support'],
    cashlessHospitals: 8200,
    claimSettlementRatio: 98.4,
  }
];

export const MEDICAL_CONDITIONS = [
  "Diabetes",
  "Hypertension (BP)",
  "Heart Disease",
  "Thyroid",
  "Asthma",
  "None of the above"
];

export const MOCK_CLAIMS = [
  { id: 'CLM-2023-001', policyNumber: 'MS-887654', patientName: 'Rahul Sharma', hospital: 'Apollo Hospital', amount: 45000, status: 'Approved', date: '2023-10-15' },
  { id: 'CLM-2023-002', policyNumber: 'MS-887654', patientName: 'Priya Sharma', hospital: 'Fortis Health', amount: 12000, status: 'Processing', date: '2023-11-02' },
  { id: 'CLM-2023-003', policyNumber: 'MS-887654', patientName: 'Rahul Sharma', hospital: 'Max Healthcare', amount: 5000, status: 'Rejected', date: '2023-09-10' },
];