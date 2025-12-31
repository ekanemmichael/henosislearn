import React, { useState } from 'react';
import { X, CreditCard, Shield, Award, CheckCircle } from 'lucide-react';
import { PaymentPlan } from '../types/payment';
import { usePayment } from '../context/PaymentContext';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: PaymentPlan;
  skillTitle?: string;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, plan, skillTitle }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank' | 'ussd'>('card');
  const { updatePaymentStatus, addCertificate } = usePayment();

  if (!isOpen) return null;

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      if (plan.id === 'commitment') {
        updatePaymentStatus({
          hasPaidCommitment: true,
          commitmentDate: new Date()
        });
      } else if (plan.id === 'certificate' && skillTitle) {
        addCertificate({
          skillId: skillTitle.toLowerCase().replace(/\s+/g, '-'),
          skillTitle,
          completedDate: new Date(),
          certificateId: `CERT-${Date.now()}`,
          isPaid: true
        });
      }
      
      setIsProcessing(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-purple-900/30 rounded-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">{plan.name}</h2>
            <p className="text-purple-100 text-sm">{plan.description}</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Price */}
          <div className="text-center mb-6">
            <div className="text-3xl font-bold text-white mb-2">
              ₦{plan.price.toLocaleString()}
            </div>
            {skillTitle && (
              <p className="text-gray-400">Certificate for {skillTitle}</p>
            )}
          </div>

          {/* Features */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-3">What you get:</h3>
            <div className="space-y-2">
              {plan.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-3">Payment Method:</h3>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-lg border text-center transition-colors ${
                  paymentMethod === 'card'
                    ? 'border-purple-500 bg-purple-500/20 text-purple-300'
                    : 'border-gray-600 text-gray-400 hover:border-gray-500'
                }`}
              >
                <CreditCard className="w-5 h-5 mx-auto mb-1" />
                <div className="text-xs">Card</div>
              </button>
              <button
                onClick={() => setPaymentMethod('bank')}
                className={`p-3 rounded-lg border text-center transition-colors ${
                  paymentMethod === 'bank'
                    ? 'border-purple-500 bg-purple-500/20 text-purple-300'
                    : 'border-gray-600 text-gray-400 hover:border-gray-500'
                }`}
              >
                <Shield className="w-5 h-5 mx-auto mb-1" />
                <div className="text-xs">Bank</div>
              </button>
              <button
                onClick={() => setPaymentMethod('ussd')}
                className={`p-3 rounded-lg border text-center transition-colors ${
                  paymentMethod === 'ussd'
                    ? 'border-purple-500 bg-purple-500/20 text-purple-300'
                    : 'border-gray-600 text-gray-400 hover:border-gray-500'
                }`}
              >
                <Award className="w-5 h-5 mx-auto mb-1" />
                <div className="text-xs">USSD</div>
              </button>
            </div>
          </div>

          {/* Payment Button */}
          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Processing Payment...
              </>
            ) : (
              <>
                <CreditCard className="w-5 h-5" />
                Pay ₦{plan.price.toLocaleString()}
              </>
            )}
          </button>

          {/* Security Note */}
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-400">
              🔒 Secure payment powered by Paystack
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default PaymentModal;