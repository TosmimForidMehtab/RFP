import { useState, useEffect } from 'react';
import { Trophy, Star, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react';
import { rfpApi } from '../services/api';

const ProposalComparison = ({ rfpId }) => {
  const [comparison, setComparison] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const loadComparison = async () => {
    if (!rfpId) return;

    setIsLoading(true);
    setError('');

    try {
      const response = await rfpApi.compareProposals(rfpId);
      setComparison(response.data);
    } catch (err) {
      setError('Failed to load proposal comparison');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (rfpId) {
      loadComparison();
    }
  }, [rfpId]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (isLoading) {
    return (
      <div className="card text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Analyzing proposals...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <div className="text-center py-8">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
          <p className="text-gray-700">{error}</p>
          <button
            onClick={loadComparison}
            className="btn-primary mt-4"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!comparison) {
    return (
      <div className="card">
        <div className="text-center py-8">
          <Trophy className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-gray-700 mb-2">No Comparison Available</h3>
          <p className="text-gray-600">Submit proposals to see AI-powered comparison</p>
        </div>
      </div>
    );
  }

  const { proposals, winner } = comparison;

  return (
    <div className="space-y-6">
      {/* Winner Banner */}
      {winner && (
        <div className="card bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="bg-green-100 p-2 sm:p-3 rounded-full flex-shrink-0">
                <Trophy className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-800">Recommended Vendor</h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Based on AI analysis of {proposals.length} proposal(s)
                </p>
              </div>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs sm:text-sm text-gray-600">AI Score</p>
              <p className={`text-xl sm:text-2xl font-bold ${getScoreColor(winner.score)}`}>
                {winner.score.toFixed(1)}%
              </p>
            </div>
          </div>
          
          <div className="mt-4 p-3 sm:p-4 bg-white rounded-lg border">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h4 className="font-bold text-base sm:text-lg text-gray-800 truncate">{winner.vendor.name}</h4>
                <p className="text-sm sm:text-base text-gray-600 truncate">{winner.vendor.email}</p>
              </div>
              <div className="text-left sm:text-right">
                <div className="flex items-center space-x-2 text-green-600">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="font-semibold text-sm sm:text-base">AI Recommended</span>
                </div>
                {winner.totalPrice && (
                  <p className="text-base sm:text-lg font-bold mt-1">
                    {formatCurrency(winner.totalPrice)}
                  </p>
                )}
              </div>
            </div>
            
            {/* AI Reasoning */}
            {winner.aiReasoning && (
              <div className="mt-3 pt-3 border-t">
                <p className="text-sm font-medium text-gray-700 mb-1">Why this vendor?</p>
                <p className="text-sm text-gray-600">{winner.aiReasoning}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* All Proposals Comparison */}
      <div className="card">
        <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">
          Proposal Comparison ({proposals.length} total)
        </h3>
        
        <div className="overflow-x-auto -mx-6 sm:mx-0">
          <div className="inline-block min-w-full align-middle">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vendor
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Score
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                    Status
                  </th>
                </tr>
              </thead>
            <tbody className="divide-y divide-gray-200">
              {proposals.map((proposal) => (
                <tr 
                  key={proposal._id}
                  className={`hover:bg-gray-50 ${
                    proposal._id === winner?._id ? 'bg-green-50' : ''
                  }`}
                >
                  <td className="px-3 sm:px-4 py-3 sm:py-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${
                          proposal._id === winner._id
                            ? 'bg-green-100 text-green-600'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          <span className="font-semibold text-xs sm:text-sm">
                            {proposal.vendor.name.charAt(0)}
                          </span>
                        </div>
                      </div>
                      <div className="ml-2 sm:ml-4 min-w-0">
                        <div className="text-xs sm:text-sm font-medium text-gray-900 truncate">
                          {proposal.vendor.name}
                        </div>
                        <div className="text-xs text-gray-500 truncate hidden sm:block">
                          {proposal.vendor.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 sm:px-4 py-3 sm:py-4">
                    {proposal.price ? (
                      <div className="text-xs sm:text-sm font-semibold text-gray-900 whitespace-nowrap">
                        {formatCurrency(proposal.price)}
                      </div>
                    ) : (
                      <span className="text-xs sm:text-sm text-gray-500">N/A</span>
                    )}
                  </td>
                  <td className="px-3 sm:px-4 py-3 sm:py-4">
                    <div className="flex items-center">
                      <Star className={`w-3 h-3 sm:w-4 sm:h-4 mr-1 ${
                        proposal.score >= 85 ? 'text-yellow-500' :
                        proposal.score >= 70 ? 'text-yellow-400' : 'text-gray-300'
                      }`} />
                      <span className={`text-xs sm:text-sm font-bold ${getScoreColor(proposal.score)}`}>
                        {proposal.score.toFixed(1)}%
                      </span>
                    </div>
                  </td>
                  <td className="px-3 sm:px-4 py-3 sm:py-4 hidden sm:table-cell">
                    <span className={`inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      proposal.aiStatus === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {proposal.aiStatus === 'completed' ? 'Analyzed' : 'Processing'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>

        {/* AI Insights */}
        <div className="mt-6 pt-6 border-t">
          <h4 className="font-medium text-gray-700 mb-3 flex items-center text-sm sm:text-base">
            <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            AI Insights
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <div className="p-3 bg-blue-50 rounded-lg">
              <p className="text-xs sm:text-sm font-medium text-blue-800">Price Range</p>
              <p className="text-sm sm:text-lg font-bold text-gray-800 break-words">
                {(() => {
                  const prices = proposals.map(p => p.price).filter(p => p);
                  if (prices.length === 0) return 'N/A';
                  const min = Math.min(...prices);
                  const max = Math.max(...prices);
                  return `${formatCurrency(min)} - ${formatCurrency(max)}`;
                })()}
              </p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <p className="text-xs sm:text-sm font-medium text-purple-800">Average Score</p>
              <p className="text-sm sm:text-lg font-bold text-gray-800">
                {proposals.length > 0
                  ? `${(proposals.reduce((sum, p) => sum + p.score, 0) / proposals.length).toFixed(1)}%`
                  : 'N/A'
                }
              </p>
            </div>
            <div className="p-3 bg-amber-50 rounded-lg">
              <p className="text-xs sm:text-sm font-medium text-amber-800">Response Rate</p>
              <p className="text-sm sm:text-lg font-bold text-gray-800">
                {proposals.length} / {proposals.length} (100%)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProposalComparison;