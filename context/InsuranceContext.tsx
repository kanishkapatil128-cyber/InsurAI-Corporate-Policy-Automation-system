import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UserFormData, Gender } from '../types';

interface InsuranceContextType {
  formData: UserFormData;
  updateFormData: (data: Partial<UserFormData>) => void;
  resetForm: () => void;
}

const initialData: UserFormData = {
  city: '',
  pincode: '',
  age: 25,
  gender: Gender.MALE,
  familyMembers: 'Self',
  mobile: '',
  conditions: [],
};

const InsuranceContext = createContext<InsuranceContextType | undefined>(undefined);

export const InsuranceProvider = ({ children }: { children?: ReactNode }) => {
  const [formData, setFormData] = useState<UserFormData>(initialData);

  const updateFormData = (data: Partial<UserFormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const resetForm = () => {
    setFormData(initialData);
  };

  return (
    <InsuranceContext.Provider value={{ formData, updateFormData, resetForm }}>
      {children}
    </InsuranceContext.Provider>
  );
};

export const useInsurance = () => {
  const context = useContext(InsuranceContext);
  if (!context) {
    throw new Error("useInsurance must be used within an InsuranceProvider");
  }
  return context;
};