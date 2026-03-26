import React, { useState } from 'react';

function IssueReport({ onIssueReported }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    category: 'traffic',
    severity: 'medium',
    images: []
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const categories = [
    { value: 'accident', label: '🚗 Accident', color: 'red' },
    { value: 'construction', label: '🚧 Construction', color: 'orange' },
    { value: 'traffic', label: '🚦 Traffic Jam', color: 'yellow' },
    { value: 'weather', label: '🌧 Weather Issue', color: 'blue' },
    { value: 'roadblock', label: '🚫 Road Block', color: 'purple' },
    { value: 'potholes', label: '🕳 Potholes', color: 'gray' },
    { value: 'other', label: '⚠️ Other', color: 'indigo' }
  ];

  const severities = [
    { value: 'low', label: '🟢 Low', color: 'green' },
    { value: 'medium', label: '🟡 Medium', color: 'yellow' },
    { value: 'high', label: '🟠 High', color: 'orange' },
    { value: 'critical', label: '🔴 Critical', color: 'red' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.description.trim() || !formData.location.trim()) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const issueData = {
        ...formData,
        reportedBy: 'Current User', // This would come from user context
        coordinates: { lat: 0, lng: 0 } // This would come from GPS/location
      };

      const response = await fetch('http://localhost:3000/api/issues/report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(issueData)
      });

      if (response.ok) {
        const result = await response.json();
        setSuccess(true);
        setFormData({
          title: '',
          description: '',
          location: '',
          category: 'traffic',
          severity: 'medium',
          images: []
        });
        
        if (onIssueReported) {
          onIssueReported(result.data);
        }
      } else {
        throw new Error('Failed to submit issue');
      }
    } catch (err) {
      console.error('Error submitting issue:', err);
      setError('Failed to submit issue. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const imageUrls = files.map(file => URL.createObjectURL(file));
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...imageUrls]
    }));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">🚨 Report Road Issue</h2>
      
      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4">
          <div className="flex items-center">
            <span className="mr-2">✅</span>
            <span>Issue reported successfully! We'll look into it.</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Issue Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Brief description of the issue"
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Location <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g., Mumbai-Pune Highway, Near Bandra Station"
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {categories.map(cat => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, category: cat.value }))}
                className={`p-3 rounded-lg border-2 transition-all ${
                  formData.category === cat.value
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                disabled={loading}
              >
                <div className="text-center">
                  <div className="text-lg mb-1">{cat.label.split(' ')[0]}</div>
                  <div className="text-xs">{cat.label.split(' ')[1]}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Severity Level
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {severities.map(sev => (
              <button
                key={sev.value}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, severity: sev.value }))}
                className={`p-3 rounded-lg border-2 transition-all ${
                  formData.severity === sev.value
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                disabled={loading}
              >
                <div className="text-center">
                  <div className="text-lg mb-1">{sev.label.split(' ')[0]}</div>
                  <div className="text-xs">{sev.label.split(' ')[1]}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Provide detailed information about the issue..."
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Upload Images (Optional)
          </label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageUpload}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            disabled={loading}
          />
          {formData.images.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {formData.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Upload ${index + 1}`}
                  className="h-16 w-16 object-cover rounded border border-gray-300"
                />
              ))}
            </div>
          )}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            <div className="flex items-center">
              <span className="mr-2">⚠️</span>
              <span>{error}</span>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 disabled:opacity-50 transition-colors"
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Submitting Report...
            </span>
          ) : (
            '🚨 Submit Issue Report'
          )}
        </button>
      </form>
    </div>
  );
}

export default IssueReport;
