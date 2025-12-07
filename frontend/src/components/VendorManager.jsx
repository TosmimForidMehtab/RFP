import { useState, useEffect } from 'react';
import { Plus, Mail, Building2, Check, X } from 'lucide-react';
import { rfpApi } from '../services/api';

const VendorManager = ({ rfpId, onVendorsSelected }) => {
  const [vendors, setVendors] = useState([]);
  const [selectedVendors, setSelectedVendors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [showNewVendorForm, setShowNewVendorForm] = useState(false);
  const [newVendor, setNewVendor] = useState({ name: '', email: '', contactInfo: '' });

  useEffect(() => {
    loadVendors();
  }, []);

  const loadVendors = async () => {
    setIsLoading(true);
    try {
      const response = await rfpApi.getAllVendors();
      setVendors(response.data.data || []);
    } catch (error) {
      console.error('Error loading vendors:', error);
      setVendors([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateVendor = async (e) => {
    e.preventDefault();
    try {
      await rfpApi.createVendor(newVendor);
      await loadVendors();
      setNewVendor({ name: '', email: '', contactInfo: '' });
      setShowNewVendorForm(false);
    } catch (error) {
      console.error('Error creating vendor:', error);
    }
  };

  const handleSendRfp = async () => {
    if (!rfpId || selectedVendors.length === 0) return;

    setIsSending(true);
    try {
      await rfpApi.addVendorsToRfp(rfpId, selectedVendors);
      if (onVendorsSelected) {
        onVendorsSelected(selectedVendors.length);
      }
      alert(`RFP sent to ${selectedVendors.length} vendor(s)`);
      setSelectedVendors([]);
    } catch (error) {
      console.error('Error sending RFP:', error);
      alert('Failed to send RFP');
    } finally {
      setIsSending(false);
    }
  };

  const toggleVendorSelection = (vendorId) => {
    setSelectedVendors(prev =>
      prev.includes(vendorId)
        ? prev.filter(id => id !== vendorId)
        : [...prev, vendorId]
    );
  };

  return (
    <div className="card">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800">Vendor Management</h3>
        <button
          onClick={() => setShowNewVendorForm(true)}
          className="btn-primary flex items-center space-x-2 w-full sm:w-auto justify-center"
        >
          <Plus className="w-4 h-4" />
          <span>Add Vendor</span>
        </button>
      </div>

      {/* New Vendor Form */}
      {showNewVendorForm && (
        <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-medium text-gray-700">Add New Vendor</h4>
            <button
              onClick={() => setShowNewVendorForm(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <form onSubmit={handleCreateVendor} className="space-y-3">
            <input
              type="text"
              placeholder="Vendor Name"
              value={newVendor.name}
              onChange={(e) => setNewVendor({ ...newVendor, name: e.target.value })}
              className="input-field"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              value={newVendor.email}
              onChange={(e) => setNewVendor({ ...newVendor, email: e.target.value })}
              className="input-field"
              required
            />
            <textarea
              placeholder="Contact Information (optional)"
              value={newVendor.contactInfo}
              onChange={(e) => setNewVendor({ ...newVendor, contactInfo: e.target.value })}
              className="input-field"
              rows={2}
            />
            <div className="flex space-x-2">
              <button type="submit" className="btn-primary flex-1">
                Create Vendor
              </button>
              <button
                type="button"
                onClick={() => setShowNewVendorForm(false)}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Vendor Selection */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-700 mb-3 text-sm sm:text-base">Select Vendors for RFP</h4>
        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          </div>
        ) : vendors.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Building2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p className="text-sm sm:text-base">No vendors found. Add your first vendor!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {vendors.map((vendor) => (
              <div
                key={vendor._id}
                className={`p-3 sm:p-4 border rounded-lg cursor-pointer transition-all ${
                  selectedVendors.includes(vendor._id)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => toggleVendorSelection(vendor._id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <div className={`w-10 h-10 flex-shrink-0 rounded-full flex items-center justify-center ${
                      selectedVendors.includes(vendor._id)
                        ? 'bg-blue-100 text-blue-600'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h5 className="font-medium text-gray-800 text-sm sm:text-base truncate">{vendor.name}</h5>
                      <p className="text-xs sm:text-sm text-gray-600 truncate">{vendor.email}</p>
                    </div>
                  </div>
                  <div className={`w-6 h-6 flex-shrink-0 rounded-full border flex items-center justify-center ml-2 ${
                    selectedVendors.includes(vendor._id)
                      ? 'bg-blue-600 border-blue-600'
                      : 'border-gray-300'
                  }`}>
                    {selectedVendors.includes(vendor._id) && (
                      <Check className="w-4 h-4 text-white" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Send RFP Button */}
      <div className="pt-4 border-t">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm text-gray-600">
              {selectedVendors.length > 0} vendor(s) selected
            </p>
            {rfpId && (
              <p className="text-xs text-gray-500 font-mono truncate max-w-[200px] sm:max-w-none">RFP ID: {rfpId}</p>
            )}
          </div>
          <button
            onClick={handleSendRfp}
            disabled={selectedVendors.length === 0 || !rfpId || isSending}
            className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto justify-center text-sm sm:text-base"
          >
            {isSending ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Sending...</span>
              </>
            ) : (
              <>
                <Mail className="w-4 h-4" />
                <span className="hidden sm:inline">Send RFP to Selected Vendors</span>
                <span className="sm:hidden">Send RFP</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VendorManager;