import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import Icon from '../../components/AppIcon';
import Image from '../../components/AppImage';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const CarDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const route = location?.state?.route;
  const vehicle = location?.state?.vehicle;
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!route || !vehicle) {
      navigate('/route-selection');
    }
  }, [route, vehicle, navigate]);

  const carSpecifications = {
    'Maruti Dzire': {
      seatingCapacity: '4+1',
      ac: 'Yes',
      rearAcVents: 'Yes',
      fuelType: 'CNG & Petrol',
      luggageCarrier: 'Yes',
      phoneCharger: 'Yes',
      musicSystem: 'Yes (Bluetooth & Aux)',
      smokingAllowed: 'No',
      petAllowed: 'Yes (INR-300 Extra)',
      airportParking: 'Airport parking fees are not included in the base fare.'
    },
    'Brezza': {
      seatingCapacity: '4+1',
      ac: 'Yes',
      rearAcVents: 'Yes',
      fuelType: 'Petrol',
      luggageCarrier: 'Yes',
      phoneCharger: 'Yes',
      musicSystem: 'Yes (Bluetooth & Aux)',
      smokingAllowed: 'No',
      petAllowed: 'Yes (INR-300 Extra)',
      airportParking: 'Airport parking fees are not included in the base fare.'
    },
    'Maruti Ertiga': {
      seatingCapacity: '6+1',
      ac: 'Yes',
      rearAcVents: 'Yes',
      fuelType: 'CNG & Petrol',
      luggageCarrier: 'Yes',
      phoneCharger: 'Yes',
      musicSystem: 'Yes (Bluetooth & Aux)',
      smokingAllowed: 'No',
      petAllowed: 'Yes (INR-300 Extra)',
      airportParking: 'Airport parking fees are not included in the base fare.'
    },
    'Kia Carens': {
      seatingCapacity: '6+1',
      ac: 'Yes',
      rearAcVents: 'Yes',
      fuelType: 'Petrol & Diesel',
      luggageCarrier: 'Yes',
      phoneCharger: 'Yes',
      musicSystem: 'Yes (Bluetooth & Aux)',
      smokingAllowed: 'No',
      petAllowed: 'Yes (INR-300 Extra)',
      airportParking: 'Airport parking fees are not included in the base fare.'
    },
    'Innova Crysta': {
      seatingCapacity: '6+1',
      ac: 'Yes',
      rearAcVents: 'Yes',
      fuelType: 'Diesel',
      luggageCarrier: 'Yes',
      phoneCharger: 'Yes',
      musicSystem: 'Yes (Bluetooth & Aux)',
      smokingAllowed: 'No',
      petAllowed: 'Yes (INR-300 Extra)',
      airportParking: 'Airport parking fees are not included in the base fare.'
    },
    'Innova Crysta 7+1': {
      seatingCapacity: '7+1',
      ac: 'Yes',
      rearAcVents: 'Yes',
      fuelType: 'Diesel',
      luggageCarrier: 'Yes',
      phoneCharger: 'Yes',
      musicSystem: 'Yes (Bluetooth & Aux)',
      smokingAllowed: 'No',
      petAllowed: 'Yes (INR-300 Extra)',
      airportParking: 'Airport parking fees are not included in the base fare.'
    },
    'Innova Hycross': {
      seatingCapacity: '6+1',
      ac: 'Yes',
      rearAcVents: 'Yes',
      fuelType: 'Hybrid',
      luggageCarrier: 'Yes',
      phoneCharger: 'Yes',
      musicSystem: 'Yes (Bluetooth & Aux)',
      smokingAllowed: 'No',
      petAllowed: 'Yes (INR-300 Extra)',
      airportParking: 'Airport parking fees are not included in the base fare.'
    }
  };

  const specs = carSpecifications?.[vehicle?.name] || carSpecifications?.['Maruti Dzire'];

  const handleBookNow = () => {
    navigate('/enquiry-details', {
      state: {
        from: route?.from,
        to: route?.to,
        vehicle: vehicle,
        email: email,
        message: message,
        price: vehicle?.price
      }
    });
  };

  const handleWhatsAppCall = () => {
    const message = `Hi, I'm interested in booking ${vehicle?.name} from ${route?.from} to ${route?.to} at ₹${vehicle?.price?.toLocaleString('en-IN')}`;
    window.open(`https://wa.me/917998666660?text=${encodeURIComponent(message)}`, '_blank');
  };

  if (!route || !vehicle) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-journey text-white py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4">
              {route?.from} to {route?.to} {vehicle?.name} Cab
            </h1>
            <p className="text-2xl md:text-3xl font-bold text-accent">
              Fare ₹{vehicle?.price?.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        <section className="py-12 md:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-card rounded-xl border border-border p-6 md:p-8">
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-heading font-bold text-foreground mb-2">
                      Advait Tour & Travels
                    </h2>
                  </div>
                  
                  <div className="aspect-video overflow-hidden rounded-lg mb-6">
                    <Image
                      src={vehicle?.image}
                      alt={vehicle?.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <h3 className="text-2xl font-heading font-bold text-foreground mb-6">
                    {vehicle?.name}
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                      <Icon name="Users" size={20} className="text-primary mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">Seating Capacity</p>
                        <p className="text-base font-semibold text-foreground">{specs?.seatingCapacity}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                      <Icon name="Wind" size={20} className="text-primary mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">AC</p>
                        <p className="text-base font-semibold text-foreground">{specs?.ac}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                      <Icon name="Wind" size={20} className="text-primary mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">Rear AC Vents</p>
                        <p className="text-base font-semibold text-foreground">{specs?.rearAcVents}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                      <Icon name="Fuel" size={20} className="text-primary mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">Fuel Type</p>
                        <p className="text-base font-semibold text-foreground">{specs?.fuelType}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                      <Icon name="Briefcase" size={20} className="text-primary mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">Luggage Carrier</p>
                        <p className="text-base font-semibold text-foreground">{specs?.luggageCarrier}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                      <Icon name="Smartphone" size={20} className="text-primary mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">Phone Charger</p>
                        <p className="text-base font-semibold text-foreground">{specs?.phoneCharger}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                      <Icon name="Music" size={20} className="text-primary mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">Music System</p>
                        <p className="text-base font-semibold text-foreground">{specs?.musicSystem}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                      <Icon name="Cigarette" size={20} className="text-error mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">Smoking Allowed</p>
                        <p className="text-base font-semibold text-foreground">{specs?.smokingAllowed}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                      <Icon name="Dog" size={20} className="text-primary mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">Pet Allowed</p>
                        <p className="text-base font-semibold text-foreground">{specs?.petAllowed}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-4 bg-warning/10 border border-warning/20 rounded-lg">
                    <div className="flex items-start gap-3">
                      <Icon name="AlertCircle" size={20} className="text-warning mt-1" />
                      <div>
                        <p className="text-sm font-semibold text-foreground mb-1">Airport Parking Charges</p>
                        <p className="text-sm text-muted-foreground">{specs?.airportParking}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-1">
                <div className="bg-card rounded-xl border border-border p-6 sticky top-24 space-y-6">
                  <h3 className="text-xl font-heading font-bold text-foreground">
                    Booking Details
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">From:</label>
                      <Input
                        type="text"
                        value={route?.from}
                        readOnly
                        className="bg-muted"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">To:</label>
                      <Input
                        type="text"
                        value={route?.to}
                        readOnly
                        className="bg-muted"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">Email (Optional):</label>
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e?.target?.value)}
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">Message:</label>
                      <textarea
                        placeholder="Enter your message or special requirements"
                        value={message}
                        onChange={(e) => setMessage(e?.target?.value)}
                        rows={4}
                        className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">Price:</label>
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <p className="text-2xl font-bold text-primary">
                          ₹{vehicle?.price?.toLocaleString('en-IN')}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">Inc. of Taxes*</p>
                      </div>
                    </div>
                  </div>
                  
                  <Button
                    variant="default"
                    size="lg"
                    fullWidth
                    onClick={handleBookNow}
                    className="bg-action hover:bg-action/90"
                  >
                    Send Enquiry
                  </Button>
                  
                  <div className="pt-6 border-t border-border text-center space-y-3">
                    <p className="text-sm font-semibold text-foreground">
                      We're here for you 24/7!
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Give us a call anytime
                    </p>
                    <Button
                      variant="outline"
                      size="lg"
                      fullWidth
                      iconName="Phone"
                      iconPosition="left"
                      onClick={handleWhatsAppCall}
                      className="whatsapp-pulse"
                    >
                      +91-7998666660
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CarDetails;