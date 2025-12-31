import React, { createContext, useContext, useState, ReactNode } from 'react';
import { PaymentStatus, Certificate } from '../types/payment';

interface PaymentContextType {
  paymentStatus: PaymentStatus;
  certificates: Certificate[];
  updatePaymentStatus: (status: Partial<PaymentStatus>) => void;
  addCertificate: (certificate: Certificate) => void;
  canAccessCourses: () => boolean;
  canGetCertificate: (skillId: string) => boolean;
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

export const usePayment = (): PaymentContextType => {
  const context = useContext(PaymentContext);
  if (!context) {
    throw new Error('usePayment must be used within a PaymentProvider');
  }
  return context;
};

interface PaymentProviderProps {
  children: ReactNode;
}

export const PaymentProvider: React.FC<PaymentProviderProps> = ({ children }) => {
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>({
    hasPaidCommitment: false,
    certificatesPurchased: []
  });

  const [certificates, setCertificates] = useState<Certificate[]>([]);

  const updatePaymentStatus = (status: Partial<PaymentStatus>) => {
    setPaymentStatus(prev => ({
      ...prev,
      ...status
    }));
  };

  const addCertificate = (certificate: Certificate) => {
    setCertificates(prev => [...prev, certificate]);
    setPaymentStatus(prev => ({
      ...prev,
      certificatesPurchased: [...prev.certificatesPurchased, certificate.skillId]
    }));
  };

  const canAccessCourses = () => {
    return paymentStatus.hasPaidCommitment;
  };

  const canGetCertificate = (skillId: string) => {
    return paymentStatus.hasPaidCommitment && !paymentStatus.certificatesPurchased.includes(skillId);
  };

  return (
    <PaymentContext.Provider value={{
      paymentStatus,
      certificates,
      updatePaymentStatus,
      addCertificate,
      canAccessCourses,
      canGetCertificate
    }}>
      {children}
    </PaymentContext.Provider>
  );
};