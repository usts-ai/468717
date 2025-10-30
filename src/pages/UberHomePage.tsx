import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Driver {
  id: string;
  name: string;
  rating: number;
  distance: string;
  eta: string;
  carModel: string;
  price: number;
}

interface Trip {
  id: string;
  from: string;
  to: string;
  date: string;
  price: number;
  driver: string;
}

const UberHomePage: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<'home' | 'trips' | 'profile'>('home');
  const [isRequestingRide, setIsRequestingRide] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [showDrivers, setShowDrivers] = useState(false);

  const mockDrivers: Driver[] = [
    {
      id: '1',
      name: 'Alexandre Martin',
      rating: 4.9,
      distance: '2 min',
      eta: '5 min',
      carModel: 'BMW X3',
      price: 15.50
    },
    {
      id: '2',
      name: 'Sophie Dubois',
      rating: 4.8,
      distance: '3 min',
      eta: '7 min',
      carModel: 'Mercedes Classe C',
      price: 18.20
    },
    {
      id: '3',
      name: 'Pierre Leroy',
      rating: 4.7,
      distance: '5 min',
      eta: '10 min',
      carModel: 'Audi A4',
      price: 12.80
    }
  ];

  const mockTrips: Trip[] = [
    {
      id: '1',
      from: 'Gare du Nord',
      to: 'Champs-Élysées',
      date: 'Aujourd\'hui 14h30',
      price: 18.50,
      driver: 'Marie Dubois'
    },
    {
      id: '2',
      from: 'République',
      to: 'Montparnasse',
      date: 'Hier 09h15',
      price: 22.30,
      driver: 'Jean Martin'
    },
    {
      id: '3',
      from: 'Châtelet',
      to: 'Opéra',
      date: '15 Nov 16h45',
      price: 14.20,
      driver: 'Sophie Leroy'
    }
  ];

  const handleRequestRide = () => {
    setIsRequestingRide(true);
    setTimeout(() => {
      setShowDrivers(true);
      setIsRequestingRide(false);
    }, 2000);
  };

  const selectDriver = (driver: Driver) => {
    setSelectedDriver(driver);
    setShowDrivers(false);
    setTimeout(() => {
      setSelectedDriver(null);
    }, 3000);
  };

  const MapComponent = () => (
    <div className="relative w-full h-full bg-gradient-to-br from-blue-100 to-green-100 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2070&auto=format&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.9)'
        }}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5 }}
      />
      
      <motion.div
        className="absolute top-1/2 left-1/2 w-4 h-4 bg-red-500 rounded-full border-4 border-white shadow-lg"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 300 }}
        style={{ transform: 'translate(-50%, -50%)' }}
      />
      
      <motion.div
        className="absolute top-1/3 left-1/3 w-3 h-3 bg-blue-600 rounded-full border-2 border-white shadow-md"
        initial={{ scale: 0, rotate: 0 }}
        animate={{ scale: 1, rotate: 360 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
      />
      
      <motion.div
        className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-green-600 rounded-full border-2 border-white shadow-md"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 250 }}
      />
    </div>
  );

  const HomeView = () => (
    <div className="flex flex-col h-full">
      <div className="flex-1 relative">
        <MapComponent />
        
        <motion.div
          className="absolute top-4 left-4 right-4 bg-white rounded-2xl shadow-xl p-4 z-10"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <input 
              type="text" 
              placeholder="Où allez-vous ?" 
              className="flex-1 text-lg font-medium text-gray-800 placeholder-gray-500 bg-transparent outline-none"
              defaultValue="75 Avenue des Champs-Élysées"
            />
          </div>
          
          <div className="flex items-center space-x-3 mt-3 pt-3 border-t border-gray-100">
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <input 
              type="text" 
              placeholder="Destination" 
              className="flex-1 text-lg font-medium text-gray-800 placeholder-gray-500 bg-transparent outline-none"
              defaultValue="Gare du Nord"
            />
          </div>
        </motion.div>

        <AnimatePresence>
          {isRequestingRide && (
            <motion.div
              className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-white rounded-3xl p-8 mx-4 text-center"
                initial={{ scale: 0, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 10 }}
              >
                <motion.div
                  className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                <h3 className="text-xl font-bold text-gray-800 mb-2">Recherche en cours...</h3>
                <p className="text-gray-600">Nous trouvons le meilleur chauffeur pour vous</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showDrivers && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-20 max-h-96 overflow-y-auto"
              initial={{ y: 400 }}
              animate={{ y: 0 }}
              exit={{ y: 400 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <div className="p-6">
                <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6"></div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Chauffeurs disponibles</h3>
                
                {mockDrivers.map((driver, index) => (
                  <motion.div
                    key={driver.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl mb-3 cursor-pointer hover:bg-gray-100 transition-colors"
                    initial={{ x: -300, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => selectDriver(driver)}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {driver.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800">{driver.name}</h4>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <span>⭐ {driver.rating}</span>
                          <span>•</span>
                          <span>{driver.carModel}</span>
                        </div>
                        <p className="text-sm text-gray-500">{driver.distance} • Arrivée dans {driver.eta}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-800">{driver.price}€</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {selectedDriver && (
            <motion.div
              className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-white rounded-3xl p-8 mx-4 text-center max-w-sm"
                initial={{ scale: 0, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0, y: -50 }}
              >
                <motion.div
                  className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4"
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  ✓
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Course confirmée !</h3>
                <p className="text-gray-600 mb-4">
                  {selectedDriver.name} arrive dans {selectedDriver.eta}
                </p>
                <div className="bg-gray-100 rounded-2xl p-4">
                  <p className="text-sm text-gray-600 mb-1">{selectedDriver.carModel}</p>
                  <p className="text-lg font-bold text-gray-800">{selectedDriver.price}€</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        className="bg-white p-6 border-t border-gray-100"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <motion.button
          className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-4 rounded-2xl font-bold text-lg shadow-lg"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleRequestRide}
          disabled={isRequestingRide}
        >
          {isRequestingRide ? 'Recherche...' : 'Demander une course'}
        </motion.button>
        
        <div className="flex justify-around mt-4">
          {[
            { icon: '🚗', label: 'UberX', price: '15€' },
            { icon: '✨', label: 'Comfort', price: '22€' },
            { icon: '👑', label: 'Premium', price: '35€' }
          ].map((option, index) => (
            <motion.div
              key={option.label}
              className="flex flex-col items-center p-3 bg-gray-50 rounded-2xl min-w-20"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <span className="text-2xl mb-1">{option.icon}</span>
              <span className="text-xs font-medium text-gray-800">{option.label}</span>
              <span className="text-xs text-gray-600">{option.price}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );

  const TripsView = () => (
    <motion.div
      className="p-6 bg-gray-50 min-h-full"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Mes trajets</h2>
      
      {mockTrips.map((trip, index) => (
        <motion.div
          key={trip.id}
          className="bg-white rounded-2xl p-5 mb-4 shadow-sm"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: index * 0.1 }}
        >
          <div className="flex justify-between items-start mb-3">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="font-medium text-gray-800">{trip.from}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="font-medium text-gray-800">{trip.to}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-gray-800">{trip.price}€</p>
              <p className="text-sm text-gray-500">{trip.date}</p>
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <span className="text-sm text-gray-600">Chauffeur: {trip.driver}</span>
            <button className="text-blue-600 text-sm font-medium">Refaire ce trajet</button>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );

  const ProfileView = () => (
    <motion.div
      className="p-6 bg-gray-50 min-h-full"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
    >
      <div className="bg-white rounded-3xl p-6 mb-6">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-white font-bold text-2xl">
            JD
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Jean Dupont</h2>
            <p className="text-gray-600">⭐ 4.9 • 127 trajets</p>
            <p className="text-sm text-gray-500">jean.dupont@email.com</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-2xl p-4 text-center">
            <p className="text-2xl font-bold text-gray-800">127</p>
            <p className="text-sm text-gray-600">Trajets effectués</p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-4 text-center">
            <p className="text-2xl font-bold text-gray-800">€2,340</p>
            <p className="text-sm text-gray-600">Total dépensé</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {[
          { icon: '💳', title: 'Modes de paiement', desc: 'Visa •••• 1234' },
          { icon: '🎁', title: 'Promotions', desc: '3 codes promo disponibles' },
          { icon: '⚙️', title: 'Paramètres', desc: 'Notifications, langue...' },
          { icon: '❓', title: 'Aide', desc: 'Support et FAQ' },
          { icon: '📊', title: 'Mes données', desc: 'Télécharger mes informations' }
        ].map((item, index) => (
          <motion.div
            key={item.title}
            className="bg-white rounded-2xl p-4 flex items-center space-x-4"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <span className="text-2xl">{item.icon}</span>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
            <span className="text-gray-400">›</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <div className="h-screen bg-white flex flex-col max-w-md mx-auto border-x border-gray-200">
      <motion.header
        className="bg-white border-b border-gray-100 p-4 flex items-center justify-between"
        initial={{ y: -50 }}
        animate={{ y: 0 }}
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">U</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">UberRide</h1>
            <p className="text-sm text-gray-600">Bonjour Jean !</p>
          </div>
        </div>
        <button className="p-2 bg-gray-100 rounded-full">
          <span className="text-xl">🔔</span>
        </button>
      </motion.header>

      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {currentTab === 'home' && <HomeView key="home" />}
          {currentTab === 'trips' && <TripsView key="trips" />}
          {currentTab === 'profile' && <ProfileView key="profile" />}
        </AnimatePresence>
      </div>

      <motion.footer
        className="bg-white border-t border-gray-100 p-4"
        initial={{ y: 50 }}
        animate={{ y: 0 }}
      >
        <div className="flex justify-around">
          {[
            { id: 'home', icon: '🏠', label: 'Accueil' },
            { id: 'trips', icon: '🚗', label: 'Trajets' },
            { id: 'profile', icon: '👤', label: 'Profil' }
          ].map((tab) => (
            <motion.button
              key={tab.id}
              className={`flex flex-col items-center p-2 rounded-xl ${
                currentTab === tab.id ? 'bg-red-50 text-red-600' : 'text-gray-500'
              }`}
              onClick={() => setCurrentTab(tab.id as 'home' | 'trips' | 'profile')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-2xl mb-1">{tab.icon}</span>
              <span className="text-xs font-medium">{tab.label}</span>
            </motion.button>
          ))}
        </div>
      </motion.footer>
    </div>
  );
};

export default UberHomePage;
