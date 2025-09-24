import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Users, BookOpen, Upload, CheckCircle, FileText, Camera, AlertCircle } from 'lucide-react';

const AdmissionForm = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    // Step 1: Personal Details
    fullName: '',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
    aadhaarNumber: '',
    category: '',
    religion: '',
    nationality: 'Indian',
    
    // Step 2: Parent Details
    fatherName: '',
    fatherPhone: '',
    fatherOccupation: '',
    motherName: '',
    motherPhone: '',
    parentEmail: '',
    guardianName: '',
    address: '',
    pincode: '',
    district: '',
    state: 'Karnataka',
    
    // Step 3: Academic Details
    classApplying: '',
    streamChoice: '',
    previousSchool: '',
    sslcPercentage: '',
    sslcBoard: '',
    sslcYearOfPassing: '',
    secondLanguage: '',
    
    // Step 4: Documents & Additional
    medicalInfo: '',
    transportRequired: false,
    hostelRequired: false,
    documents: {
      photo: null,
      sslcCertificate: null,
      transferCertificate: null,
      casteCertificate: null,
      incomeCertificate: null
    }
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Auto-save form data to localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('admissionFormData');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setFormData(prev => ({ ...prev, ...parsed }));
      } catch (error) {
        console.error('Error loading saved form data:', error);
      }
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      localStorage.setItem('admissionFormData', JSON.stringify(formData));
    }
  }, [formData, isOpen]);

  const validateField = (name, value) => {
    switch (name) {
      case 'fullName':
        if (!value.trim()) return 'Full name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        break;
      case 'aadhaarNumber':
        if (!value.trim()) return 'Aadhaar number is required';
        if (!/^\d{12}$/.test(value.replace(/\s/g, ''))) return 'Please enter a valid 12-digit Aadhaar number';
        break;
      case 'fatherPhone':
      case 'motherPhone':
        if (!value.trim()) return 'Phone number is required';
        if (!/^[6-9]\d{9}$/.test(value)) return 'Please enter a valid 10-digit mobile number';
        break;
      case 'parentEmail':
        if (!value.trim()) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
        break;
      case 'pincode':
        if (value && !/^\d{6}$/.test(value)) return 'Please enter a valid 6-digit pincode';
        break;
      case 'sslcPercentage':
        if (!value.trim()) return 'SSLC percentage is required';
        const percentage = parseFloat(value);
        if (isNaN(percentage) || percentage < 0 || percentage > 100) return 'Please enter a valid percentage (0-100)';
        break;
      default:
        return '';
    }
    return '';
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));
    
    setTouched(prev => ({ ...prev, [name]: true }));
    
    // Real-time validation
    const error = validateField(name, newValue);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleFileUpload = (e, documentType) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, [documentType]: 'File size must be less than 5MB' }));
        return;
      }
      
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
      if (!allowedTypes.includes(file.type)) {
        setErrors(prev => ({ ...prev, [documentType]: 'Only JPEG, PNG, and PDF files are allowed' }));
        return;
      }

      setFormData(prev => ({
        ...prev,
        documents: {
          ...prev.documents,
          [documentType]: file
        }
      }));
      
      setErrors(prev => ({ ...prev, [documentType]: '' }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 1) {
      // Required fields validation
      ['fullName', 'dateOfBirth', 'gender', 'aadhaarNumber', 'category'].forEach(field => {
        if (!formData[field] || !formData[field].toString().trim()) {
          newErrors[field] = `${field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1')} is required`;
        } else {
          const fieldError = validateField(field, formData[field]);
          if (fieldError) newErrors[field] = fieldError;
        }
      });
    }
    
    if (step === 2) {
      ['fatherName', 'fatherPhone', 'parentEmail', 'address', 'pincode', 'district'].forEach(field => {
        if (!formData[field] || !formData[field].toString().trim()) {
          newErrors[field] = `${field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1')} is required`;
        } else {
          const fieldError = validateField(field, formData[field]);
          if (fieldError) newErrors[field] = fieldError;
        }
      });
    }
    
    if (step === 3) {
      ['classApplying', 'streamChoice', 'previousSchool', 'sslcPercentage', 'sslcBoard', 'sslcYearOfPassing'].forEach(field => {
        if (!formData[field] || !formData[field].toString().trim()) {
          newErrors[field] = `${field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1')} is required`;
        } else {
          const fieldError = validateField(field, formData[field]);
          if (fieldError) newErrors[field] = fieldError;
        }
      });
    }

    if (step === 4) {
      // Check for required documents
      if (!formData.documents.photo) {
        newErrors.photo = 'Student photo is required';
      }
      if (!formData.documents.sslcCertificate) {
        newErrors.sslcCertificate = 'SSLC certificate is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 4));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(currentStep)) return;

    setIsSubmitting(true);
    
    try {
      // Simulate form submission with progress
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear saved form data on successful submission
      localStorage.removeItem('admissionFormData');
      
      setShowSuccess(true);
      
      setTimeout(() => {
        setShowSuccess(false);
        onClose();
        setCurrentStep(1);
        setFormData({
          fullName: '', dateOfBirth: '', gender: '', bloodGroup: '', aadhaarNumber: '', category: '', religion: '', nationality: 'Indian',
          fatherName: '', fatherPhone: '', fatherOccupation: '', motherName: '', motherPhone: '', parentEmail: '', guardianName: '', address: '', pincode: '', district: '', state: 'Karnataka',
          classApplying: '', streamChoice: '', previousSchool: '', sslcPercentage: '', sslcBoard: '', sslcYearOfPassing: '', secondLanguage: '',
          medicalInfo: '', transportRequired: false, hostelRequired: false, documents: {
            photo: null, sslcCertificate: null, transferCertificate: null, casteCertificate: null, incomeCertificate: null
          }
        });
        setTouched({});
        setErrors({});
      }, 3000);
    } catch (error) {
      console.error('Submission error:', error);
      setErrors({ submit: 'Failed to submit application. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    { number: 1, title: 'Personal', icon: User, description: 'Basic Information' },
    { number: 2, title: 'Family', icon: Users, description: 'Parent Details' },
    { number: 3, title: 'Academic', icon: BookOpen, description: 'Education History' },
    { number: 4, title: 'Documents', icon: FileText, description: 'Upload Documents' }
  ];

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="form-step">
            <h3><User size={20} /> Personal Details</h3>
            <div className="form-grid">
              <div className="form-group full-width">
                <label>Full Name (as per SSLC) *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className={errors.fullName ? 'error' : ''}
                  placeholder="Enter your full name as mentioned in SSLC certificate"
                />
                {errors.fullName && <span className="error-message"><AlertCircle size={16} /> {errors.fullName}</span>}
              </div>
              
              <div className="form-group">
                <label>Date of Birth *</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                  className={errors.dateOfBirth ? 'error' : ''}
                  max={new Date(Date.now() - 15 * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                />
                {errors.dateOfBirth && <span className="error-message"><AlertCircle size={16} /> {errors.dateOfBirth}</span>}
              </div>
              
              <div className="form-group">
                <label>Gender *</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  className={errors.gender ? 'error' : ''}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                {errors.gender && <span className="error-message"><AlertCircle size={16} /> {errors.gender}</span>}
              </div>
              
              <div className="form-group">
                <label>Blood Group</label>
                <select
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleInputChange}
                >
                  <option value="">Select Blood Group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className={errors.category ? 'error' : ''}
                >
                  <option value="">Select Category</option>
                  <option value="General">General</option>
                  <option value="2A">2A</option>
                  <option value="2B">2B</option>
                  <option value="3A">3A</option>
                  <option value="3B">3B</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                  <option value="Category-1">Category-1</option>
                </select>
                {errors.category && <span className="error-message"><AlertCircle size={16} /> {errors.category}</span>}
              </div>
              
              <div className="form-group">
                <label>Religion</label>
                <select
                  name="religion"
                  value={formData.religion}
                  onChange={handleInputChange}
                >
                  <option value="">Select Religion</option>
                  <option value="Hindu">Hindu</option>
                  <option value="Muslim">Muslim</option>
                  <option value="Christian">Christian</option>
                  <option value="Sikh">Sikh</option>
                  <option value="Buddhist">Buddhist</option>
                  <option value="Jain">Jain</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              <div className="form-group full-width">
                <label>Aadhaar Number *</label>
                <input
                  type="text"
                  name="aadhaarNumber"
                  value={formData.aadhaarNumber}
                  onChange={handleInputChange}
                  placeholder="1234 5678 9012"
                  className={errors.aadhaarNumber ? 'error' : ''}
                  maxLength="14"
                />
                {errors.aadhaarNumber && <span className="error-message"><AlertCircle size={16} /> {errors.aadhaarNumber}</span>}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="form-step">
            <h3><Users size={20} /> Family Details</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Father's Name *</label>
                <input
                  type="text"
                  name="fatherName"
                  value={formData.fatherName}
                  onChange={handleInputChange}
                  className={errors.fatherName ? 'error' : ''}
                  placeholder="Father's full name"
                />
                {errors.fatherName && <span className="error-message"><AlertCircle size={16} /> {errors.fatherName}</span>}
              </div>
              
              <div className="form-group">
                <label>Father's Phone *</label>
                <input
                  type="tel"
                  name="fatherPhone"
                  value={formData.fatherPhone}
                  onChange={handleInputChange}
                  placeholder="7019773451"
                  className={errors.fatherPhone ? 'error' : ''}
                  maxLength="10"
                />
                {errors.fatherPhone && <span className="error-message"><AlertCircle size={16} /> {errors.fatherPhone}</span>}
              </div>
              
              <div className="form-group">
                <label>Father's Occupation</label>
                <input
                  type="text"
                  name="fatherOccupation"
                  value={formData.fatherOccupation}
                  onChange={handleInputChange}
                  placeholder="e.g., Teacher, Farmer, Business"
                />
              </div>
              
              <div className="form-group">
                <label>Mother's Name</label>
                <input
                  type="text"
                  name="motherName"
                  value={formData.motherName}
                  onChange={handleInputChange}
                  placeholder="Mother's full name"
                />
              </div>
              
              <div className="form-group">
                <label>Mother's Phone</label>
                <input
                  type="tel"
                  name="motherPhone"
                  value={formData.motherPhone}
                  onChange={handleInputChange}
                  placeholder="8431814638"
                  maxLength="10"
                />
              </div>
              
              <div className="form-group">
                <label>Parent Email *</label>
                <input
                  type="email"
                  name="parentEmail"
                  value={formData.parentEmail}
                  onChange={handleInputChange}
                  className={errors.parentEmail ? 'error' : ''}
                  placeholder="parent@svmdharwad.edu.in"
                />
                {errors.parentEmail && <span className="error-message"><AlertCircle size={16} /> {errors.parentEmail}</span>}
              </div>
              
              <div className="form-group full-width">
                <label>Guardian Name (if different from parents)</label>
                <input
                  type="text"
                  name="guardianName"
                  value={formData.guardianName}
                  onChange={handleInputChange}
                  placeholder="Guardian's full name"
                />
              </div>
              
              <div className="form-group full-width">
                <label>Complete Address *</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  rows="3"
                  className={errors.address ? 'error' : ''}
                  placeholder="House No., Street, Area, Village/Town"
                />
                {errors.address && <span className="error-message"><AlertCircle size={16} /> {errors.address}</span>}
              </div>
              
              <div className="form-group">
                <label>Pincode *</label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleInputChange}
                  className={errors.pincode ? 'error' : ''}
                  placeholder="580001"
                  maxLength="6"
                />
                {errors.pincode && <span className="error-message"><AlertCircle size={16} /> {errors.pincode}</span>}
              </div>
              
              <div className="form-group">
                <label>District *</label>
                <input
                  type="text"
                  name="district"
                  value={formData.district}
                  onChange={handleInputChange}
                  className={errors.district ? 'error' : ''}
                  placeholder="e.g., Dharwad"
                />
                {errors.district && <span className="error-message"><AlertCircle size={16} /> {errors.district}</span>}
              </div>
              
              <div className="form-group">
                <label>State</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  readOnly
                />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="form-step">
            <h3><BookOpen size={20} /> Academic Details</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Class Applying For *</label>
                <select
                  name="classApplying"
                  value={formData.classApplying}
                  onChange={handleInputChange}
                  className={errors.classApplying ? 'error' : ''}
                >
                  <option value="">Select Class</option>
                  <option value="1st PUC">1st PUC (11th)</option>
                  <option value="2nd PUC">2nd PUC (12th)</option>
                </select>
                {errors.classApplying && <span className="error-message"><AlertCircle size={16} /> {errors.classApplying}</span>}
              </div>
              
              <div className="form-group">
                <label>Stream Choice *</label>
                <select
                  name="streamChoice"
                  value={formData.streamChoice}
                  onChange={handleInputChange}
                  className={errors.streamChoice ? 'error' : ''}
                >
                  <option value="">Select Stream</option>
                  <option value="PCM">PCM (Physics, Chemistry, Maths)</option>
                  <option value="PCB">PCB (Physics, Chemistry, Biology)</option>
                  <option value="PCMB">PCMB (Physics, Chemistry, Maths, Biology)</option>
                </select>
                {errors.streamChoice && <span className="error-message"><AlertCircle size={16} /> {errors.streamChoice}</span>}
              </div>
              
              <div className="form-group">
                <label>Second Language *</label>
                <select
                  name="secondLanguage"
                  value={formData.secondLanguage}
                  onChange={handleInputChange}
                >
                  <option value="">Select Language</option>
                  <option value="Hindi">Hindi</option>
                  <option value="Kannada">Kannada</option>
                  <option value="Sanskrit">Sanskrit</option>
                  <option value="Urdu">Urdu</option>
                </select>
              </div>
              
              <div className="form-group full-width">
                <label>Previous School Name *</label>
                <input
                  type="text"
                  name="previousSchool"
                  value={formData.previousSchool}
                  onChange={handleInputChange}
                  className={errors.previousSchool ? 'error' : ''}
                  placeholder="Full name of your previous school/high school"
                />
                {errors.previousSchool && <span className="error-message"><AlertCircle size={16} /> {errors.previousSchool}</span>}
              </div>
              
              <div className="form-group">
                <label>SSLC Board *</label>
                <select
                  name="sslcBoard"
                  value={formData.sslcBoard}
                  onChange={handleInputChange}
                  className={errors.sslcBoard ? 'error' : ''}
                >
                  <option value="">Select Board</option>
                  <option value="Karnataka SSLC">Karnataka SSLC</option>
                  <option value="CBSE">CBSE</option>
                  <option value="ICSE">ICSE</option>
                  <option value="Other State Board">Other State Board</option>
                </select>
                {errors.sslcBoard && <span className="error-message"><AlertCircle size={16} /> {errors.sslcBoard}</span>}
              </div>
              
              <div className="form-group">
                <label>SSLC Percentage *</label>
                <input
                  type="text"
                  name="sslcPercentage"
                  value={formData.sslcPercentage}
                  onChange={handleInputChange}
                  placeholder="85.5"
                  className={errors.sslcPercentage ? 'error' : ''}
                />
                {errors.sslcPercentage && <span className="error-message"><AlertCircle size={16} /> {errors.sslcPercentage}</span>}
              </div>
              
              <div className="form-group">
                <label>Year of Passing *</label>
                <select
                  name="sslcYearOfPassing"
                  value={formData.sslcYearOfPassing}
                  onChange={handleInputChange}
                  className={errors.sslcYearOfPassing ? 'error' : ''}
                >
                  <option value="">Select Year</option>
                  {Array.from({length: 5}, (_, i) => {
                    const year = new Date().getFullYear() - i;
                    return <option key={year} value={year}>{year}</option>;
                  })}
                </select>
                {errors.sslcYearOfPassing && <span className="error-message"><AlertCircle size={16} /> {errors.sslcYearOfPassing}</span>}
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="form-step">
            <h3><FileText size={20} /> Document Upload & Additional Information</h3>
            
            <div className="document-upload-section">
              <h4>Required Documents</h4>
              <div className="upload-grid">
                <div className="upload-item">
                  <label className="upload-label">
                    <Camera size={20} />
                    <span>Student Photo *</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/jpg"
                      onChange={(e) => handleFileUpload(e, 'photo')}
                      className="upload-input"
                    />
                  </label>
                  {formData.documents.photo && (
                    <div className="file-info">
                      <span>✓ {formData.documents.photo.name}</span>
                    </div>
                  )}
                  {errors.photo && <span className="error-message"><AlertCircle size={16} /> {errors.photo}</span>}
                </div>

                <div className="upload-item">
                  <label className="upload-label">
                    <FileText size={20} />
                    <span>SSLC Certificate *</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/jpg,application/pdf"
                      onChange={(e) => handleFileUpload(e, 'sslcCertificate')}
                      className="upload-input"
                    />
                  </label>
                  {formData.documents.sslcCertificate && (
                    <div className="file-info">
                      <span>✓ {formData.documents.sslcCertificate.name}</span>
                    </div>
                  )}
                  {errors.sslcCertificate && <span className="error-message"><AlertCircle size={16} /> {errors.sslcCertificate}</span>}
                </div>

                <div className="upload-item">
                  <label className="upload-label">
                    <FileText size={20} />
                    <span>Transfer Certificate</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/jpg,application/pdf"
                      onChange={(e) => handleFileUpload(e, 'transferCertificate')}
                      className="upload-input"
                    />
                  </label>
                  {formData.documents.transferCertificate && (
                    <div className="file-info">
                      <span>✓ {formData.documents.transferCertificate.name}</span>
                    </div>
                  )}
                </div>

                <div className="upload-item">
                  <label className="upload-label">
                    <FileText size={20} />
                    <span>Caste Certificate (if applicable)</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/jpg,application/pdf"
                      onChange={(e) => handleFileUpload(e, 'casteCertificate')}
                      className="upload-input"
                    />
                  </label>
                  {formData.documents.casteCertificate && (
                    <div className="file-info">
                      <span>✓ {formData.documents.casteCertificate.name}</span>
                    </div>
                  )}
                </div>

                <div className="upload-item">
                  <label className="upload-label">
                    <FileText size={20} />
                    <span>Income Certificate (if applicable)</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/jpg,application/pdf"
                      onChange={(e) => handleFileUpload(e, 'incomeCertificate')}
                      className="upload-input"
                    />
                  </label>
                  {formData.documents.incomeCertificate && (
                    <div className="file-info">
                      <span>✓ {formData.documents.incomeCertificate.name}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="form-grid">
              <div className="form-group full-width">
                <label>Medical Information / Allergies</label>
                <textarea
                  name="medicalInfo"
                  value={formData.medicalInfo}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Any medical conditions, allergies, or special requirements"
                />
              </div>
              
              <div className="form-group full-width">
                <div className="checkbox-section">
                  <h4>Additional Services</h4>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="hostelRequired"
                      checked={formData.hostelRequired}
                      onChange={handleInputChange}
                    />
                    <span>Hostel Accommodation Required</span>
                  </label>
                  
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="transportRequired"
                      checked={formData.transportRequired}
                      onChange={handleInputChange}
                    />
                    <span>College Transport Service Required</span>
                  </label>
                </div>
              </div>
              
              {errors.submit && (
                <div className="form-group full-width">
                  <div className="error-banner">
                    <AlertCircle size={20} />
                    <span>{errors.submit}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="admission-modal-overlay">
        <div className="admission-modal">
          {showSuccess ? (
            <motion.div
              className="confirmation-message"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <CheckCircle size={64} className="success-icon" />
              <h2>Application Submitted Successfully!</h2>
              <p>Thank you for applying to SVM Dharwad PU Science College.</p>
              <p>We will contact you soon regarding the admission process.</p>
            </motion.div>
          ) : (
            <>
              <div className="modal-header">
                <div className="header-content">
                  <div className="logo-section">
                    <img src="/svm-logo.png" alt="SVM Logo" className="admission-logo" />
                    <div className="college-info">
                      <h2>SVM Dharwad PU Science College</h2>
                      <p>Admission Application Form 2025-26</p>
                    </div>
                  </div>
                  <button className="close-btn" onClick={onClose}>
                    <X size={24} />
                  </button>
                </div>
              </div>

              <div className="step-progress">
                {steps.map((step) => (
                  <div
                    key={step.number}
                    className={`step ${currentStep >= step.number ? 'active' : ''} ${currentStep === step.number ? 'current' : ''}`}
                  >
                    <div className="step-icon">
                      <step.icon size={18} />
                    </div>
                    <div className="step-info">
                      <span className="step-title">{step.title}</span>
                      <span className="step-desc">{step.description}</span>
                    </div>
                  </div>
                ))}
              </div>

              <motion.form 
                onSubmit={handleSubmit} 
                className="admission-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {renderStepContent()}

                <div className="form-navigation">
                  {currentStep > 1 && (
                    <button type="button" onClick={prevStep} className="btn-secondary">
                      Previous
                    </button>
                  )}
                  
                  {currentStep < 4 ? (
                    <button type="button" onClick={nextStep} className="btn-primary">
                      Next Step
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Application'}
                    </button>
                  )}
                </div>
              </motion.form>
            </>
          )}
        </div>
      </div>
    </AnimatePresence>
  );
};

export default AdmissionForm;