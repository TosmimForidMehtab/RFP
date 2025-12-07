import { useState, useEffect } from 'react';
import { Calendar, Users, FileText, ChevronRight, Clock, CheckCircle, Send, BarChart3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { rfpApi } from '../services/api';
import { format } from 'date-fns';

const RfpList = ({ onSelectRfp }) => {
  const navigate = useNavigate();
  const [rfps, setRfps] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadRfps();
  }, []);

  const loadRfps = async () => {
    setIsLoading(true);
    try {
      const response = await rfpApi.getAllRfps();
      setRfps(response.data.data || []);
    } catch (error) {
      console.error('Error loading RFPs:', error);
      setRfps([]);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'sent': return 'bg-blue-100 text-blue-800';
      case 'in_review': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'draft': return <FileText className="w-4 h-4" />;
      case 'sent': return <Clock className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="card">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-20 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800">Your RFPs</h3>
        <button
          onClick={loadRfps}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          Refresh
        </button>
      </div>

      {rfps.length === 0 ? (
        <div className="text-center py-8">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">No RFPs created yet</p>
          <p className="text-sm text-gray-500 mt-1">Create your first RFP using the chat interface</p>
        </div>
      ) : (
        <div className="space-y-3 sm:space-y-4">
          {rfps.map((rfp) => (
            <div
              key={rfp._id}
              className="p-3 sm:p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-all group"
            >
              <div className="flex items-start justify-between gap-3">
                <div 
                  className="flex-1 min-w-0 cursor-pointer"
                  onClick={() => onSelectRfp && onSelectRfp(rfp)}
                >
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className={`inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(rfp.status || 'draft')}`}>
                      {getStatusIcon(rfp.status || 'draft')}
                      <span className="ml-1.5 capitalize">{rfp.status || 'draft'}</span>
                    </span>
                    <span className="text-xs text-gray-500 font-mono hidden sm:inline">
                      ID: {rfp._id.substring(0, 8)}...
                    </span>
                  </div>
                  
                  <h4 className="font-medium text-sm sm:text-base text-gray-900 truncate group-hover:text-blue-700">
                    {rfp.title || 'Untitled RFP'}
                  </h4>
                  
                  {rfp.originalText && (
                    <p className="text-xs sm:text-sm text-gray-600 mt-1 line-clamp-2">
                      {rfp.originalText.length > 150
                        ? `${rfp.originalText.substring(0, 150)}...`
                        : rfp.originalText}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-2 sm:mt-3 text-xs sm:text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-1.5" />
                      <span className="hidden sm:inline">{format(new Date(rfp.createdAt), 'MMM d, yyyy')}</span>
                      <span className="sm:hidden">{format(new Date(rfp.createdAt), 'MMM d')}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-1.5" />
                      {rfp.vendors?.length || 0} vendors
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/submit-proposal/${rfp._id}`);
                    }}
                    className="btn-primary px-2 sm:px-3 py-2 text-xs sm:text-sm flex items-center justify-center space-x-1 whitespace-nowrap"
                    title="Submit Proposal"
                  >
                    <Send className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden lg:inline">Submit</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/compare/${rfp._id}`);
                    }}
                    className="btn-secondary px-2 sm:px-3 py-2 text-xs sm:text-sm flex items-center justify-center space-x-1 whitespace-nowrap"
                    title="Compare Proposals"
                  >
                    <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden lg:inline">Compare</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RfpList;