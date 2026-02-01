import { useState } from 'react';
import { Heart, Eye, MessageCircle, Settings, User, Bell, Car, TrendingUp, Calendar, MapPin, Mail, Phone } from 'lucide-react';

interface SavedCar {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  location: string;
  image: string;
  savedDate: string;
}

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  location: string;
  avatar: string;
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'saved' | 'profile' | 'activity'>('saved');
  
  const [savedCars] = useState<SavedCar[]>([
    {
      id: '1',
      make: 'Tesla',
      model: 'Model S',
      year: 2023,
      price: 89999,
      mileage: 12000,
      location: 'Los Angeles, CA',
      image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800',
      savedDate: '2025-12-05'
    },
    {
      id: '2',
      make: 'Porsche',
      model: '911 Turbo',
      year: 2022,
      price: 175000,
      mileage: 8500,
      location: 'Miami, FL',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
      savedDate: '2025-12-03'
    },
    {
      id: '3',
      make: 'BMW',
      model: 'M4',
      year: 2024,
      price: 78500,
      mileage: 3200,
      location: 'New York, NY',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
      savedDate: '2025-12-01'
    }
  ]);

  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400'
  });

  const [isEditingProfile, setIsEditingProfile] = useState(false);

  const handleProfileChange = (field: keyof UserProfile, value: string) => {
    setUserProfile({
      ...userProfile,
      [field]: value
    });
  };

  const handleSaveProfile = () => {
    setIsEditingProfile(false);
    // Handle profile save
  };

  const recentActivity = [
    { type: 'view', car: '2023 Tesla Model S', date: '2 hours ago' },
    { type: 'saved', car: '2024 BMW M4', date: '1 day ago' },
    { type: 'message', car: '2022 Porsche 911', date: '2 days ago' },
    { type: 'view', car: '2023 Mercedes AMG GT', date: '3 days ago' }
  ];

  const stats = [
    { label: 'Saved Cars', value: savedCars.length, icon: Heart, color: 'from-pink-500 to-red-500' },
    { label: 'Cars Viewed', value: 24, icon: Eye, color: 'from-[#00D7FF] to-blue-500' },
    { label: 'Messages', value: 5, icon: MessageCircle, color: 'from-[#8A2BE2] to-purple-500' },
    { label: 'Searches', value: 12, icon: TrendingUp, color: 'from-green-500 to-emerald-500' }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="mb-2 bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] bg-clip-text text-transparent">
            My Dashboard
          </h1>
          <p className="text-gray-400">
            Manage your saved cars, profile, and activity
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-[#1A1A1A]/50 backdrop-blur-xl rounded-2xl border border-gray-800 p-6 hover:border-[#00D7FF]/50 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-gray-400 text-sm">{stat.label}</span>
                </div>
                <div className="text-3xl">{stat.value}</div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto">
          <button
            onClick={() => setActiveTab('saved')}
            className={`px-6 py-3 rounded-xl whitespace-nowrap transition-all ${
              activeTab === 'saved'
                ? 'bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] shadow-[0_0_30px_rgba(0,215,255,0.3)]'
                : 'bg-[#1A1A1A] text-gray-400 hover:text-white'
            }`}
          >
            <Heart className="w-5 h-5 inline-block mr-2" />
            Saved Cars
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-6 py-3 rounded-xl whitespace-nowrap transition-all ${
              activeTab === 'profile'
                ? 'bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] shadow-[0_0_30px_rgba(0,215,255,0.3)]'
                : 'bg-[#1A1A1A] text-gray-400 hover:text-white'
            }`}
          >
            <User className="w-5 h-5 inline-block mr-2" />
            Profile
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`px-6 py-3 rounded-xl whitespace-nowrap transition-all ${
              activeTab === 'activity'
                ? 'bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] shadow-[0_0_30px_rgba(0,215,255,0.3)]'
                : 'bg-[#1A1A1A] text-gray-400 hover:text-white'
            }`}
          >
            <Bell className="w-5 h-5 inline-block mr-2" />
            Activity
          </button>
        </div>

        {/* Saved Cars Tab */}
        {activeTab === 'saved' && (
          <div>
            {savedCars.length === 0 ? (
              <div className="bg-[#1A1A1A]/50 backdrop-blur-xl rounded-3xl border border-gray-800 p-12 text-center">
                <Heart className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                <h3 className="mb-2">No Saved Cars</h3>
                <p className="text-gray-400">
                  Start browsing and save your favorite cars to view them here
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {savedCars.map((car) => (
                  <div
                    key={car.id}
                    className="bg-[#1A1A1A]/50 backdrop-blur-xl rounded-2xl border border-gray-800 overflow-hidden hover:border-[#00D7FF]/50 transition-all group"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={car.image}
                        alt={`${car.year} ${car.make} ${car.model}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <button className="absolute top-4 right-4 w-10 h-10 bg-red-500/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-red-600 transition-colors">
                        <Heart className="w-5 h-5 fill-white" />
                      </button>
                    </div>
                    <div className="p-6">
                      <h3 className="mb-2">
                        {car.year} {car.make} {car.model}
                      </h3>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-2xl text-[#00D7FF]">
                          ${car.price.toLocaleString()}
                        </span>
                        <span className="text-gray-400">{car.mileage.toLocaleString()} km</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                        <MapPin className="w-4 h-4" />
                        {car.location}
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          Saved {new Date(car.savedDate).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex gap-3 mt-4">
                        <button className="flex-1 px-4 py-2 bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] rounded-xl hover:shadow-[0_0_20px_rgba(0,215,255,0.5)] transition-all">
                          View Details
                        </button>
                        <button className="px-4 py-2 bg-[#0D0D0D] border border-gray-700 rounded-xl hover:border-[#00D7FF] transition-all">
                          <MessageCircle className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="max-w-3xl">
            <div className="bg-[#1A1A1A]/50 backdrop-blur-xl rounded-3xl border border-gray-800 p-8">
              <div className="flex items-start justify-between mb-8">
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <img
                      src={userProfile.avatar}
                      alt={userProfile.name}
                      className="w-24 h-24 rounded-full object-cover border-4 border-[#00D7FF]"
                    />
                    <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#00D7FF] rounded-full flex items-center justify-center hover:bg-[#00B8E6] transition-colors">
                      <Settings className="w-4 h-4 text-black" />
                    </button>
                  </div>
                  <div>
                    <h2 className="mb-1">{userProfile.name}</h2>
                    <p className="text-gray-400">Member since Dec 2024</p>
                  </div>
                </div>
                <button
                  onClick={() => isEditingProfile ? handleSaveProfile() : setIsEditingProfile(true)}
                  className="px-6 py-2 bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] rounded-xl hover:shadow-[0_0_20px_rgba(0,215,255,0.5)] transition-all"
                >
                  {isEditingProfile ? 'Save Changes' : 'Edit Profile'}
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm mb-2 text-gray-400">
                    <User className="w-4 h-4 inline-block mr-2" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={userProfile.name}
                    onChange={(e) => handleProfileChange('name', e.target.value)}
                    disabled={!isEditingProfile}
                    className={`w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl transition-all ${
                      isEditingProfile ? 'focus:border-[#00D7FF] focus:outline-none focus:ring-2 focus:ring-[#00D7FF]/20' : 'opacity-60'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-gray-400">
                    <Mail className="w-4 h-4 inline-block mr-2" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={userProfile.email}
                    onChange={(e) => handleProfileChange('email', e.target.value)}
                    disabled={!isEditingProfile}
                    className={`w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl transition-all ${
                      isEditingProfile ? 'focus:border-[#00D7FF] focus:outline-none focus:ring-2 focus:ring-[#00D7FF]/20' : 'opacity-60'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-gray-400">
                    <Phone className="w-4 h-4 inline-block mr-2" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={userProfile.phone}
                    onChange={(e) => handleProfileChange('phone', e.target.value)}
                    disabled={!isEditingProfile}
                    className={`w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl transition-all ${
                      isEditingProfile ? 'focus:border-[#00D7FF] focus:outline-none focus:ring-2 focus:ring-[#00D7FF]/20' : 'opacity-60'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-gray-400">
                    <MapPin className="w-4 h-4 inline-block mr-2" />
                    Location
                  </label>
                  <input
                    type="text"
                    value={userProfile.location}
                    onChange={(e) => handleProfileChange('location', e.target.value)}
                    disabled={!isEditingProfile}
                    className={`w-full px-4 py-3 bg-[#0D0D0D] border border-gray-700 rounded-xl transition-all ${
                      isEditingProfile ? 'focus:border-[#00D7FF] focus:outline-none focus:ring-2 focus:ring-[#00D7FF]/20' : 'opacity-60'
                    }`}
                  />
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-800">
                <h3 className="mb-4">Notification Preferences</h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between p-4 bg-[#0D0D0D] rounded-xl border border-gray-800 hover:border-gray-700 transition-all cursor-pointer">
                    <span>Email notifications for new matches</span>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </label>
                  <label className="flex items-center justify-between p-4 bg-[#0D0D0D] rounded-xl border border-gray-800 hover:border-gray-700 transition-all cursor-pointer">
                    <span>Price drop alerts</span>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </label>
                  <label className="flex items-center justify-between p-4 bg-[#0D0D0D] rounded-xl border border-gray-800 hover:border-gray-700 transition-all cursor-pointer">
                    <span>Weekly newsletter</span>
                    <input type="checkbox" className="w-5 h-5" />
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Activity Tab */}
        {activeTab === 'activity' && (
          <div className="max-w-3xl">
            <div className="bg-[#1A1A1A]/50 backdrop-blur-xl rounded-3xl border border-gray-800 p-8">
              <h3 className="mb-6">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 bg-[#0D0D0D] rounded-xl border border-gray-800 hover:border-gray-700 transition-all"
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activity.type === 'view' ? 'bg-blue-500/20' :
                      activity.type === 'saved' ? 'bg-pink-500/20' :
                      'bg-purple-500/20'
                    }`}>
                      {activity.type === 'view' && <Eye className="w-5 h-5 text-blue-500" />}
                      {activity.type === 'saved' && <Heart className="w-5 h-5 text-pink-500" />}
                      {activity.type === 'message' && <MessageCircle className="w-5 h-5 text-purple-500" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">
                        {activity.type === 'view' && 'Viewed'}
                        {activity.type === 'saved' && 'Saved'}
                        {activity.type === 'message' && 'Messaged about'}
                        {' '}
                        <span className="text-[#00D7FF]">{activity.car}</span>
                      </p>
                      <p className="text-sm text-gray-500">{activity.date}</p>
                    </div>
                    <button className="px-4 py-2 bg-[#1A1A1A] border border-gray-700 rounded-lg hover:border-[#00D7FF] transition-all text-sm">
                      View
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
