import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { User, Mail, Phone, ArrowRight } from 'lucide-react';
import { updateCandidateInfo, setStage } from '../../store/slices/interviewSlice';
import resumeParser from '../../services/resumeParser';

const InfoCollection = () => {
  const dispatch = useDispatch();
  const { currentCandidate } = useSelector(state => state.interview);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  
  const [errors, setErrors] = useState({});
  const [missingFields, setMissingFields] = useState([]);

  useEffect(() => {
    if (currentCandidate) {
      setFormData({
        name: currentCandidate.name || '',
        email: currentCandidate.email || '',
        phone: currentCandidate.phone || ''
      });
      
      // Determine which fields are missing
      const missing = [];
      if (!currentCandidate.name || currentCandidate.name.trim().length === 0) {
        missing.push('name');
      }
      if (!currentCandidate.email || !resumeParser.isValidEmail(currentCandidate.email)) {
        missing.push('email');
      }
      if (!currentCandidate.phone || currentCandidate.phone.length < 10) {
        missing.push('phone');
      }
      
      setMissingFields(missing);
    }
  }, [currentCandidate]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!resumeParser.isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (formData.phone.replace(/[^\d]/g, '').length < 10) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Update candidate info
    dispatch(updateCandidateInfo({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: resumeParser.formatPhone(formData.phone.trim())
    }));

    // Proceed to interview
    dispatch(setStage('interview'));
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <User className="w-16 h-16 text-primary-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Complete Your Information
        </h2>
        <p className="text-lg text-gray-600">
          We need to collect some missing information before starting your interview.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center">
                <User className="w-4 h-4 mr-2" />
                Full Name
                {missingFields.includes('name') && (
                  <span className="text-red-500 ml-1">*</span>
                )}
              </div>
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter your full name"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                Email Address
                {missingFields.includes('email') && (
                  <span className="text-red-500 ml-1">*</span>
                )}
              </div>
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter your email address"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Phone Field */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                Phone Number
                {missingFields.includes('phone') && (
                  <span className="text-red-500 ml-1">*</span>
                )}
              </div>
            </label>
            <input
              type="tel"
              id="phone"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                errors.phone ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter your phone number"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full flex items-center justify-center px-4 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors"
            >
              Start Interview
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </form>

        {/* Info Note */}
        {missingFields.length > 0 && (
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-800 text-sm">
              <strong>Missing Information:</strong> We couldn't extract the following from your resume: {missingFields.join(', ')}. 
              Please fill in the required fields to continue.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InfoCollection;
