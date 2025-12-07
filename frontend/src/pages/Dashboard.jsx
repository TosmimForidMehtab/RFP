import { useState } from 'react';
import RfpChat from '../components/RfpChat';
import VendorManager from '../components/VendorManager';
import RfpList from '../components/RfpList';

const Dashboard = () => {
  const [activeRfpId, setActiveRfpId] = useState(null);
  const [activeTab, setActiveTab] = useState('create');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">RFP Management System</h1>
              <p className="text-sm sm:text-base text-gray-600">AI-powered procurement workflow</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">

        {/* Navigation Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex flex-wrap gap-2 sm:gap-0 sm:space-x-8">
              {['create', 'rfps', 'vendors'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-2 px-2 sm:px-1 border-b-2 font-medium text-xs sm:text-sm whitespace-nowrap ${
                    activeTab === tab
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab === 'create' && 'Create RFP'}
                  {tab === 'rfps' && 'My RFPs'}
                  {tab === 'vendors' && 'Vendors'}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {activeTab === 'create' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RfpChat onRfpCreated={setActiveRfpId} />
              </div>
              <div>
                <VendorManager rfpId={activeRfpId} />
              </div>
            </div>
          )}

          {activeTab === 'vendors' && (
            <div className="grid grid-cols-1 gap-6">
              <VendorManager rfpId={activeRfpId} />
            </div>
          )}

          {activeTab === 'rfps' && (
            <div className="grid grid-cols-1 gap-6">
              <RfpList onSelectRfp={(rfp) => {
                setActiveRfpId(rfp._id);
                setActiveTab('create');
              }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;