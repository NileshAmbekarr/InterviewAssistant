import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Upload, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { setCurrentCandidate, setStage } from '../../store/slices/interviewSlice';
import { setLoading } from '../../store/slices/uiSlice';

const ResumeUpload = () => {
  const dispatch = useDispatch();
  const [error, setError] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);

  const onDrop = async (acceptedFiles) => {
    if (acceptedFiles.length === 0) {
      setError('Please upload a PDF or DOCX file');
      return;
    }

    const file = acceptedFiles[0];
    setError('');
    setUploadedFile(file);

    try {
      dispatch(setLoading(true));

      // For now, we'll create a mock parsing since browser PDF parsing is complex
      // In a production app, you might want to:
      // 1. Use a service worker or web worker for PDF parsing
      // 2. Send to a backend API for parsing
      // 3. Use pdf-lib for basic PDF operations

      const mockExtractedInfo = {
        name: 'John Doe', // Would be extracted from PDF
        email: 'john.doe@example.com', // Would be extracted from PDF
        phone: '+1-555-0123', // Would be extracted from PDF
        text: 'Sample resume content extracted from PDF...' // Would be extracted from PDF
      };

      // Set candidate data
      dispatch(setCurrentCandidate({
        name: mockExtractedInfo.name,
        email: mockExtractedInfo.email,
        phone: mockExtractedInfo.phone,
        resumeText: mockExtractedInfo.text,
        fileName: file.name
      }));

      // For demo purposes, let's assume some fields might be missing
      const hasName = mockExtractedInfo.name.length > 0;
      const hasEmail = mockExtractedInfo.email.includes('@');
      const hasPhone = mockExtractedInfo.phone.length >= 10;

      if (hasName && hasEmail && hasPhone) {
        // All info extracted, go directly to interview
        dispatch(setStage('interview'));
      } else {
        // Missing info, collect it first
        dispatch(setStage('info-collection'));
      }

    } catch (err) {
      setError('Failed to process resume. Please try again or use a different file format.');
      setUploadedFile(null);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    multiple: false,
    maxSize: 10485760 // 10MB
  });

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <FileText className="w-16 h-16 text-primary-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome to Your Interview
        </h2>
        <p className="text-lg text-gray-600">
          Upload your resume to get started. We'll extract your basic information and begin the interview process.
        </p>
      </div>

      {/* Upload Area */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          isDragActive && !isDragReject
            ? 'border-primary-500 bg-primary-50'
            : isDragReject
            ? 'border-red-500 bg-red-50'
            : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
        }`}
      >
        <input {...getInputProps()} />

        <Upload className={`w-12 h-12 mx-auto mb-4 ${
          isDragActive && !isDragReject ? 'text-primary-500' : 'text-gray-400'
        }`} />

        {isDragActive ? (
          isDragReject ? (
            <p className="text-red-600">Only PDF and DOCX files are supported</p>
          ) : (
            <p className="text-primary-600">Drop your resume here...</p>
          )
        ) : (
          <div>
            <p className="text-lg font-medium text-gray-900 mb-2">
              Drag & drop your resume here
            </p>
            <p className="text-gray-600 mb-4">
              or click to browse files
            </p>
            <div className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
              <Upload className="w-4 h-4 mr-2" />
              Choose File
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Supports PDF and DOCX files up to 10MB
            </p>
          </div>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start">
          <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
          <div>
            <p className="font-medium text-red-800">Upload Error</p>
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      )}

      {/* File Info */}
      {uploadedFile && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center">
            <FileText className="w-5 h-5 text-green-500 mr-3" />
            <div>
              <p className="font-medium text-green-800">File uploaded successfully</p>
              <p className="text-green-700 text-sm">{uploadedFile.name}</p>
            </div>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-medium text-blue-900 mb-2">What happens next?</h3>
        <ul className="text-blue-800 text-sm space-y-1">
          <li>• We'll extract your name, email, and phone number from your resume</li>
          <li>• If any information is missing, you'll be asked to provide it</li>
          <li>• The interview will begin with 6 technical questions</li>
          <li>• Each question has a time limit (20s, 60s, or 120s)</li>
          <li>• Your answers will be scored using AI</li>
        </ul>
      </div>
    </div>
  );
};

export default ResumeUpload;
