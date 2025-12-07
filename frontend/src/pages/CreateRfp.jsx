import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import RfpChat from '../components/RfpChat';
import VendorManager from '../components/VendorManager';

const CreateRfp = () => {
  const navigate = useNavigate();
  const [activeRfpId, setActiveRfpId] = useState(null);
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/')}
              className="mr-3 sm:mr-4 p-2 hover:bg-gray-100 rounded-lg"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <div>
              <h1 className="text-lg sm:text-2xl font-bold text-gray-900">Create New RFP</h1>
              <p className="text-xs sm:text-base text-gray-600">Step {step} of 2: {step === 1 ? 'Describe Requirements' : 'Select Vendors'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between mb-2">
            <div className={`text-xs sm:text-sm font-medium ${step >= 1 ? 'text-blue-600' : 'text-gray-500'}`}>
              <span className="hidden sm:inline">Describe Requirements</span>
              <span className="sm:hidden">Requirements</span>
            </div>
            <div className={`text-xs sm:text-sm font-medium ${step >= 2 ? 'text-blue-600' : 'text-gray-500'}`}>
              <span className="hidden sm:inline">Select Vendors</span>
              <span className="sm:hidden">Vendors</span>
            </div>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 transition-all duration-300"
              style={{ width: step === 1 ? '50%' : '100%' }}
            ></div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12">
        {step === 1 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="lg:col-span-2">
              <RfpChat onRfpCreated={(id) => {
                setActiveRfpId(id);
                setStep(2);
              }} />
            </div>
            <div className="lg:col-span-1">
              <div className="card">
                <h3 className="font-semibold text-gray-800 mb-3 text-sm sm:text-base">Tips for Best Results</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-600">
                  <li className="flex items-start">
                    <span className="inline-block w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                    Be specific about quantities and specifications
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                    Include budget constraints
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                    Mention delivery timelines
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                    Specify required terms (warranty, payment, etc.)
                  </li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="card mb-4 sm:mb-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800">RFP Created Successfully!</h3>
                  <p className="text-sm sm:text-base text-gray-600">Now select vendors to send this RFP to</p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs sm:text-sm text-gray-500">RFP ID</p>
                  <p className="font-mono text-sm sm:text-base text-gray-800 truncate max-w-[200px]">{activeRfpId}</p>
                </div>
              </div>
            </div>

            <VendorManager 
              rfpId={activeRfpId}
              onVendorsSelected={(count) => {
                alert(`RFP sent to ${count} vendor(s)!`);
                navigate('/');
              }}
            />
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between gap-3 mt-6 sm:mt-8">
          {step === 2 && (
            <button
              onClick={() => setStep(1)}
              className="btn-secondary w-full sm:w-auto"
            >
              Back to Requirements
            </button>
          )}
          <div className={step === 2 ? '' : 'ml-auto w-full sm:w-auto'}>
            <button
              onClick={() => navigate('/')}
              className="btn-secondary w-full sm:w-auto"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateRfp;