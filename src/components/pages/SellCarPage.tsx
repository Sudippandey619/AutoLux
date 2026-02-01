import { useState } from 'react';
import { Upload, Camera, CheckCircle, ChevronRight, ChevronLeft, Car, FileText, DollarSign, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import LoginModal from '../auth/LoginModal';

interface FormData {
  // Basic Info
  make: string;
  model: string;
  year: string;
  mileage: string;
  vin: string;
  
  // Details
  condition: string;
  transmission: string;
  fuelType: string;
  color: string;
  
  // Pricing
  price: string;
  
  // Description
  description: string;
  
  // Photos
  photos: File[];
}

export default function SellCarPage() {
  const { isAuthenticated } = useAuth();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    make: '',
    model: '',
    year: '',
    mileage: '',
    vin: '',
    condition: '',
    transmission: '',
    fuelType: '',
    color: '',
    price: '',
    description: '',
    photos: []
  });

  const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);

  const totalSteps = 4;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setFormData({ ...formData, photos: [...formData.photos, ...files] });
      
      // Create previews
      files.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPhotoPreviews(prev => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removePhoto = (index: number) => {
    setFormData({
      ...formData,
      photos: formData.photos.filter((_, i) => i !== index)
    });
    setPhotoPreviews(photoPreviews.filter((_, i) => i !== index));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
    alert('Your car listing has been submitted for review!');
  };

  const steps = [
    { number: 1, title: 'Basic Info', icon: Car },
    { number: 2, title: 'Details', icon: FileText },
    { number: 3, title: 'Photos', icon: Camera },
    { number: 4, title: 'Pricing', icon: DollarSign }
  ];

  // If not authenticated, show login prompt
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
        <div className="max-w-md w-full text-center">
          <div className="bg-[#1A1A1A]/50 backdrop-blur-xl rounded-3xl border border-gray-800 p-12 shadow-[0_8px_32px_rgba(0,215,255,0.1)]">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#00D7FF] to-[#8A2BE2] rounded-full flex items-center justify-center">
              <Lock className="w-10 h-10 text-white" />
            </div>
            <h2 className="mb-4 bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] bg-clip-text text-transparent">
              Login Required
            </h2>
            <p className="text-gray-400 mb-8">
              You need to be logged in to sell your car. Create an account or sign in to continue.
            </p>
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="w-full py-3 bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] rounded-xl hover:shadow-[0_0_30px_rgba(0,215,255,0.5)] transition-all"
            >
              Login / Sign Up
            </button>
          </div>
        </div>
        <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="mb-4 bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] bg-clip-text text-transparent">
            Sell Your Car
          </h1>
          <p className="text-gray-400">
            List your vehicle in just a few steps and reach thousands of buyers
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center relative z-10">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 transition-all duration-300 ${
                      currentStep >= step.number
                        ? 'bg-gradient-to-br from-[#00D7FF] to-[#8A2BE2] shadow-[0_0_30px_rgba(0,215,255,0.5)]'
                        : 'bg-[#1A1A1A] border border-gray-700'
                    }`}>
                      {currentStep > step.number ? (
                        <CheckCircle className="w-8 h-8 text-white" />
                      ) : (
                        <Icon className={`w-8 h-8 ${currentStep >= step.number ? 'text-white' : 'text-gray-500'}`} />
                      )}
                    </div>
                    <span className={`text-sm ${currentStep >= step.number ? 'text-[#00D7FF]' : 'text-gray-500'}`}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-1 mx-4 mt-[-24px] transition-all duration-300 ${
                      currentStep > step.number
                        ? 'bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2]'
                        : 'bg-gray-700'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="bg-[#1A1A1A]/50 backdrop-blur-xl rounded-3xl border border-gray-800 p-8 shadow-[0_8px_32px_rgba(0,215,255,0.1)]">
            
            {/* Step 1: Basic Info */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm mb-2 text-gray-300">Make *</label>
                    <input
                      type="text"
                      name="make"
                      value={formData.make}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl focus:border-[#00D7FF] focus:outline-none focus:ring-2 focus:ring-[#00D7FF]/20 transition-all"
                      placeholder="e.g. Tesla"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-300">Model *</label>
                    <input
                      type="text"
                      name="model"
                      value={formData.model}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl focus:border-[#00D7FF] focus:outline-none focus:ring-2 focus:ring-[#00D7FF]/20 transition-all"
                      placeholder="e.g. Model S"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-300">Year *</label>
                    <input
                      type="number"
                      name="year"
                      value={formData.year}
                      onChange={handleInputChange}
                      required
                      min="1900"
                      max="2025"
                      className="w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl focus:border-[#00D7FF] focus:outline-none focus:ring-2 focus:ring-[#00D7FF]/20 transition-all"
                      placeholder="e.g. 2023"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-300">Mileage (km) *</label>
                    <input
                      type="number"
                      name="mileage"
                      value={formData.mileage}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl focus:border-[#00D7FF] focus:outline-none focus:ring-2 focus:ring-[#00D7FF]/20 transition-all"
                      placeholder="e.g. 15000"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm mb-2 text-gray-300">VIN (Vehicle Identification Number) *</label>
                    <input
                      type="text"
                      name="vin"
                      value={formData.vin}
                      onChange={handleInputChange}
                      required
                      maxLength={17}
                      className="w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl focus:border-[#00D7FF] focus:outline-none focus:ring-2 focus:ring-[#00D7FF]/20 transition-all"
                      placeholder="17-character VIN"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Details */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm mb-2 text-gray-300">Condition *</label>
                    <select
                      name="condition"
                      value={formData.condition}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl focus:border-[#00D7FF] focus:outline-none focus:ring-2 focus:ring-[#00D7FF]/20 transition-all"
                    >
                      <option value="">Select condition</option>
                      <option value="excellent">Excellent</option>
                      <option value="good">Good</option>
                      <option value="fair">Fair</option>
                      <option value="needs-work">Needs Work</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-300">Transmission *</label>
                    <select
                      name="transmission"
                      value={formData.transmission}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl focus:border-[#00D7FF] focus:outline-none focus:ring-2 focus:ring-[#00D7FF]/20 transition-all"
                    >
                      <option value="">Select transmission</option>
                      <option value="automatic">Automatic</option>
                      <option value="manual">Manual</option>
                      <option value="cvt">CVT</option>
                      <option value="semi-automatic">Semi-Automatic</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-300">Fuel Type *</label>
                    <select
                      name="fuelType"
                      value={formData.fuelType}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl focus:border-[#00D7FF] focus:outline-none focus:ring-2 focus:ring-[#00D7FF]/20 transition-all"
                    >
                      <option value="">Select fuel type</option>
                      <option value="electric">Electric</option>
                      <option value="petrol">Petrol</option>
                      <option value="diesel">Diesel</option>
                      <option value="hybrid">Hybrid</option>
                      <option value="plug-in-hybrid">Plug-in Hybrid</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-300">Color *</label>
                    <input
                      type="text"
                      name="color"
                      value={formData.color}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl focus:border-[#00D7FF] focus:outline-none focus:ring-2 focus:ring-[#00D7FF]/20 transition-all"
                      placeholder="e.g. Pearl White"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm mb-2 text-gray-300">Description *</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl focus:border-[#00D7FF] focus:outline-none focus:ring-2 focus:ring-[#00D7FF]/20 transition-all resize-none"
                      placeholder="Describe your vehicle's features, history, and any additional information buyers should know..."
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Photos */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="border-2 border-dashed border-gray-700 rounded-2xl p-8 text-center hover:border-[#00D7FF] transition-all">
                  <input
                    type="file"
                    id="photo-upload"
                    multiple
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <label htmlFor="photo-upload" className="cursor-pointer">
                    <Upload className="w-16 h-16 mx-auto mb-4 text-[#00D7FF]" />
                    <p className="mb-2">Click to upload photos</p>
                    <p className="text-sm text-gray-500">
                      Upload up to 20 photos (JPG, PNG, max 5MB each)
                    </p>
                  </label>
                </div>

                {photoPreviews.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {photoPreviews.map((preview, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={preview}
                          alt={`Preview ${index + 1}`}
                          className="w-full h-32 object-cover rounded-xl"
                        />
                        <button
                          type="button"
                          onClick={() => removePhoto(index)}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          ×
                        </button>
                        {index === 0 && (
                          <div className="absolute bottom-2 left-2 bg-[#00D7FF] text-black text-xs px-2 py-1 rounded">
                            Main Photo
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <div className="bg-[#0D0D0D] border border-gray-800 rounded-xl p-4">
                  <h3 className="text-sm mb-2 text-[#00D7FF]">Photo Tips:</h3>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• Include exterior shots from all angles</li>
                    <li>• Add interior photos showing dashboard, seats, and trunk</li>
                    <li>• Capture any special features or upgrades</li>
                    <li>• Ensure photos are well-lit and clear</li>
                    <li>• The first photo will be the main listing image</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Step 4: Pricing */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm mb-2 text-gray-300">Asking Price *</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl focus:border-[#00D7FF] focus:outline-none focus:ring-2 focus:ring-[#00D7FF]/20 transition-all"
                      placeholder="Enter your asking price"
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    Be competitive! Check similar listings to price your car appropriately.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-[#00D7FF]/10 to-[#8A2BE2]/10 border border-[#00D7FF]/30 rounded-2xl p-6">
                  <h3 className="mb-4 text-[#00D7FF]">Listing Summary</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Vehicle:</span>
                      <span>{formData.year} {formData.make} {formData.model}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Mileage:</span>
                      <span>{formData.mileage ? `${parseInt(formData.mileage).toLocaleString()} km` : '-'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Condition:</span>
                      <span className="capitalize">{formData.condition || '-'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Transmission:</span>
                      <span className="capitalize">{formData.transmission || '-'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Fuel Type:</span>
                      <span className="capitalize">{formData.fuelType || '-'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Photos:</span>
                      <span>{formData.photos.length} uploaded</span>
                    </div>
                    <div className="border-t border-gray-700 pt-3 flex justify-between">
                      <span className="text-gray-400">Asking Price:</span>
                      <span className="text-[#00D7FF]">${formData.price ? parseInt(formData.price).toLocaleString() : '0'}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#0D0D0D] border border-gray-800 rounded-xl p-4">
                  <label className="flex items-start gap-3">
                    <input type="checkbox" required className="mt-1" />
                    <span className="text-sm text-gray-400">
                      I confirm that all the information provided is accurate and I have the right to sell this vehicle. 
                      I understand that false information may result in my listing being removed.
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-8 border-t border-gray-800">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
                  currentStep === 1
                    ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                    : 'bg-[#1A1A1A] text-white hover:bg-[#252525] border border-gray-700'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
                Previous
              </button>

              {currentStep < totalSteps ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] rounded-xl hover:shadow-[0_0_30px_rgba(0,215,255,0.5)] transition-all"
                >
                  Next
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] rounded-xl hover:shadow-[0_0_30px_rgba(0,215,255,0.5)] transition-all"
                >
                  <CheckCircle className="w-5 h-5" />
                  Submit Listing
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}