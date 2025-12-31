import React, { useState } from 'react';
import { Lock, Star, Users, BookOpen, Award } from 'lucide-react';
import { usePayment } from '../context/PaymentContext';
import { PAYMENT_PLANS } from '../types/payment';
import PaymentModal from './PaymentModal';

const PaymentGate: React.FC = () => {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const { canAccessCourses } = usePayment();

  if (canAccessCourses()) {
    return null;
  }

  const commitmentPlan = PAYMENT_PLANS.find(plan => plan.id === 'commitment')!;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black flex items-center justify-center p-4">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      </div>

      <div className="relative w-full max-w-4xl">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <img 
              src="/henosis-removebg-preview.png" 
              alt="Henosis Learn" 
              className="w-24 h-24 object-contain drop-shadow-2xl"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-yellow-400 bg-clip-text text-transparent">
              Unlock Your Potential
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of learners building successful digital careers. Pay once, learn forever.
          </p>
        </div>

        {/* Payment Card */}
        <div className="bg-gray-800/50 backdrop-blur-md border border-purple-900/30 rounded-2xl p-8 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left Side - Benefits */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Lock className="w-8 h-8 text-yellow-400" />
                <h2 className="text-2xl font-bold text-white">Platform Access</h2>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-6 h-6 text-purple-400" />
                  <span className="text-gray-300">20+ Professional Skills Courses</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-6 h-6 text-yellow-400" />
                  <span className="text-gray-300">AI-Powered Learning Assistant</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-6 h-6 text-green-400" />
                  <span className="text-gray-300">Community Access & Support</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="w-6 h-6 text-purple-400" />
                  <span className="text-gray-300">Progress Tracking & Certificates</span>
                </div>
              </div>

              <div className="bg-gray-700/30 p-4 rounded-lg">
                <p className="text-sm text-gray-400 mb-2">💡 One-time payment includes:</p>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Lifetime access to all current courses</li>
                  <li>• Future course updates at no extra cost</li>
                  <li>• Priority customer support</li>
                  <li>• Mobile app access (coming soon)</li>
                </ul>
              </div>
            </div>

            {/* Right Side - Pricing */}
            <div className="text-center">
              <div className="bg-gradient-to-r from-purple-600 to-purple-800 p-8 rounded-2xl">
                <h3 className="text-lg font-semibold text-purple-100 mb-2">Commitment Fee</h3>
                <div className="text-5xl font-bold text-white mb-2">
                  ₦{commitmentPlan.price.toLocaleString()}
                </div>
                <p className="text-purple-100 mb-6">One-time payment</p>
                
                <button
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">10K+</div>
              <div className="text-sm text-gray-400">Active Learners</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">20+</div>
              <div className="text-sm text-gray-400">Skills Available</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">95%</div>
              <div className="text-sm text-gray-400">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">4.9★</div>
              <div className="text-sm text-gray-400">Average Rating</div>
            </div>
          </div>
        </div>
      </div>

      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        plan={commitmentPlan}
      />
    </div>
  );
};

export default PaymentGate;