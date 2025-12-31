export interface PaymentPlan {
  id: string;
  name: string;
  price: number;
  currency: string;
  description: string;
  features: string[];
}

export interface PaymentStatus {
  hasPaidCommitment: boolean;
  commitmentDate?: Date;
  certificatesPurchased: string[];
}

export interface Certificate {
  skillId: string;
  skillTitle: string;
  completedDate: Date;
  certificateId: string;
  isPaid: boolean;
}

export const PAYMENT_PLANS: PaymentPlan[] = [
  {
    id: 'commitment',
    name: 'Platform Access',
    price: 2000,
    currency: 'NGN',
    description: 'One-time commitment fee to access all courses',
    features: [
      'Access to 20+ digital skills courses',
      'AI-powered learning assistant',
      'Progress tracking',
      'Interactive video lessons',
      'Community access'
    ]
  },
  {
    id: 'certificate',
    name: 'Course Certificate',
    price: 5000,
    currency: 'NGN',
    description: 'Professional certificate for completed course',
    features: [
      'Official completion certificate',
      'Verifiable credentials',
      'LinkedIn integration',
      'PDF download',
      'Lifetime validity'
    ]
  }
];