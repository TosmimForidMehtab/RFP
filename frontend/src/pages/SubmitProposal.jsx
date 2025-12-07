import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, FileText, Building2, CheckCircle } from 'lucide-react';
import { rfpApi } from '../services/api';

const SubmitProposal = () => {
  const { rfpId } = useParams();
  const navigate = useNavigate();
  const [rfpDetails, setRfpDetails] = useState(null);
  const [vendors, setVendors] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState('');
  const [proposalText, setProposalText] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    loadData();
  }, [rfpId]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [rfpsResponse, vendorsResponse] = await Promise.all([
        rfpApi.getAllRfps(),
        rfpApi.getAllVendors()
      ]);
      
      const rfp = rfpsResponse.data.data?.find(r => r._id === rfpId);
      setRfpDetails(rfp);
      setVendors(vendorsResponse.data.data || []);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedVendor || !proposalText.trim()) return;

    setIsSubmitting(true);
    try {
      await rfpApi.submitProposal(rfpId, selectedVendor, proposalText);
      setSubmitted(true);
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (error) {
      console.error('Error submitting proposal:', error);
      alert('Failed to submit proposal. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading RFP details...</p>
        </div>
      </div>
    );
  }

  if (!rfpDetails) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="card max-w-md text-center">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-800 mb-2">RFP Not Found</h2>
          <p className="text-gray-600 mb-4">The requested RFP could not be found.</p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="card max-w-md text-center">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Proposal Submitted!</h2>
          <p className="text-gray-600">Your proposal has been successfully submitted.</p>
          <p className="text-sm text-gray-500 mt-2">Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/')}
              className="mr-3 sm:mr-4 p-2 hover:bg-gray-100 rounded-lg"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <div>
              <h1 className="text-lg sm:text-2xl font-bold text-gray-900">Submit Proposal</h1>
              <p className="text-xs sm:text-sm text-gray-600">Respond to RFP request</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* RFP Details */}
        <div className="card mb-6">
          <div className="flex items-start space-x-3 mb-4">
            <div className="bg-blue-100 p-2 rounded-lg">
              <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-base sm:text-lg font-semibold text-gray-800">
                {rfpDetails.title || 'RFP Details'}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-mono">ID: {rfpId}</p>
            </div>
          </div>
          
          {rfpDetails.originalText && (
            <div className="mt-4 p-3 sm:p-4 bg-gray-50 rounded-lg">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Requirements:</h3>
              <p className="text-sm text-gray-600 whitespace-pre-wrap">{rfpDetails.originalText}</p>
            </div>
          )}

          {rfpDetails.structuredData && (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {rfpDetails.structuredData.budget && (
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-xs font-medium text-blue-800">Budget</p>
                  <p className="text-sm font-semibold text-gray-800">{rfpDetails.structuredData.budget}</p>
                </div>
              )}
              {rfpDetails.structuredData.timeline && (
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="text-xs font-medium text-purple-800">Timeline</p>
                  <p className="text-sm font-semibold text-gray-800">{rfpDetails.structuredData.timeline}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Proposal Form */}
        <form onSubmit={handleSubmit} className="card">
          <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">Your Proposal</h3>

          {/* Vendor Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Your Company *
            </label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={selectedVendor}
                onChange={(e) => setSelectedVendor(e.target.value)}
                className="input-field pl-10 appearance-none"
                required
              >
                <option value="">Choose a vendor...</option>
                {vendors.map((vendor) => (
                  <option key={vendor._id} value={vendor._id}>
                    {vendor.name} ({vendor.email})
                  </option>
                ))}
              </select>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Don't see your company? Contact the administrator to be added.
            </p>
          </div>

          {/* Proposal Text */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Proposal Details *
            </label>
            <textarea
              value={proposalText}
              onChange={(e) => setProposalText(e.target.value)}
              placeholder="Enter your proposal details including:&#10;- Pricing breakdown&#10;- Product/service specifications&#10;- Delivery timeline&#10;- Terms and conditions&#10;- Any additional information"
              className="input-field min-h-[300px] sm:min-h-[400px] resize-y text-sm sm:text-base"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Provide comprehensive details about your offer. The AI will analyze your proposal.
            </p>
          </div>

          {/* Tips */}
          <div className="mb-6 p-3 sm:p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <h4 className="text-sm font-medium text-amber-800 mb-2">💡 Tips for a Strong Proposal</h4>
            <ul className="space-y-1 text-xs sm:text-sm text-amber-700">
              <li>• Be specific about pricing and include itemized costs</li>
              <li>• Clearly state delivery timelines and milestones</li>
              <li>• Highlight your competitive advantages</li>
              <li>• Include warranty, support, and payment terms</li>
              <li>• Address all requirements mentioned in the RFP</li>
            </ul>
          </div>

          {/* Submit Button */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              disabled={isSubmitting || !selectedVendor || !proposalText.trim()}
              className="btn-primary flex items-center justify-center space-x-2 flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit Proposal</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="btn-secondary flex-1 sm:flex-initial"
              disabled={isSubmitting}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubmitProposal;
