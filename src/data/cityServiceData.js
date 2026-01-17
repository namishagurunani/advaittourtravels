// Comprehensive city data for all taxi service cities
// Contains routes, tour packages, tempo traveller, and Force Urbania services

const vehicleDescriptions = [
{
  name: 'Maruti Dzire',
  description: 'This compact sedan offers excellent mileage of 20+ Km/l. Featuring a small build, it\'s perfect for navigating around the tight streets and high-traffic highways. If you are traveling solo or with a family, this will be the perfect option, especially if you are driving on the narrow, hilly roads of Himachal.'
},
{
  name: 'Toyota Etios',
  description: 'This 4-seater sedan offers a comfortable and smooth ride, thanks to the durable Toyota engine. The large legroom at the rear will help you relax throughout the trip, without feeling cramped. With no risks of sudden breakdowns, it\'s perfect for long journeys.'
},
{
  name: 'Maruti Brezza',
  description: 'With a high ground clearance and a compact, SUV-style body, Maruti Brezza features a spacious interior with upholstered seats for maximum comfort. It offers a strong mileage, perfect for city to hill travel, like to Manali and Shimla. If you want wallet-friendly taxi tour packages, this will be your best option!'
},
{
  name: 'Maruti Ertiga',
  description: 'This 7-seater SUV comes with foldable rear seats that will increase the trunk capacity to accommodate up to 5 luggage bags. Rear AC vents and the SmartPlay infotainment system will keep your road trip comfortable and entertaining. If you are traveling with your family of 5 or a large group of 6 people, Ertiga is the best option.'
},
{
  name: 'Kia Carens',
  description: 'Let\'s travel in style with our taxi tour packages! We have handpicked the Kia Carens to let you watch the changing scenery from the sunroof. The ventilated seats will keep you warm during a chilly morning. What\'s more, the modern interior build will keep you comfortable for long North India road trips.'
},
{
  name: 'Innova Crysta',
  description: 'Powered by the legendary Toyota engine, Crysta offers a comfortable and smooth ride. Its plush interior will lull you into a deep slumber in no time. This cab option has set the benchmark for intercity travel and is one of the most chosen cars from our fleet.'
},
{
  name: 'Innova Hycross',
  description: 'The hybrid engine makes this car the perfect combination of economy and performance. If you want to take a nap during the road trip, its silent cabin will create the perfect mood. What\'s more, the panoramic sunroof will give you a direct visual of the beautiful scenery outside.'
},
{
  name: 'Fortuner',
  description: 'This high-end full-size SUV comes with 4X4 capabilities for off-road travel. Thanks to the advanced suspension systems, you won\'t feel the jerks while traveling on a bumpy road. Do not worry, as our drivers are skilled in maneuvering this large car in tight spaces.'
}];


export const cityServiceData = {
  ludhiana: {
    name: 'Ludhiana',
    title: 'Taxi Service in Ludhiana',
    subtitle: 'Taxi Service in Ludhiana | Local Cab Service in Ludhiana | One Way Taxi Service Ludhiana - Advait Tour and Travels',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b3c7de81-1765969793409.png",
    alt: 'Ludhiana city with Clock Tower and bustling market streets',
    heading: 'One Way Taxi From Ludhiana',
    description: 'Best taxi service in Ludhiana: Combining Comfort with Convenience',
    content: 'Intercity travel in India can be quite tiring, especially when it comes to road trips. That\'s why Advait Tour and Travels brings here the best-in-class taxi service in Ludhiana. With a diverse fleet, we ensure our cars can accommodate a small family of four or a large group of 21 co-travelers. With over a decade of experience, we prioritize our clients\' safety and comfort above all else. To achieve this, we have handpicked the tempos and taxis for our traveler fleet. Every car is maintained in optimal condition without sacrificing functionality or hygiene.',
    callToAction: 'Want to book an intercity road trip from Ludhiana? Let\'s chat!',
    expandedContent: {
      title: 'One-way cabs from Ludhiana',
      description: 'Whether you are traveling to Gurugram or Jammu, our one-way cabs are the most convenient. We offer a range of seating capacities to suit your needs. So, you can now travel solo or with your family without worrying about any hiccups during the trip. Choose from 8 different cab options for our taxi service in Ludhiana, including Maruti Dzire, Maruti Ertiga, Innova Crysta, and Fortuner.',
      vehicles: vehicleDescriptions
    },
    routes: [
    { destination: 'Faridabad', fare: 3700 },
    { destination: 'Ghaziabad', fare: 3700 },
    { destination: 'Noida', fare: 3800 },
    { destination: 'Gurugram', fare: 3800 },
    { destination: 'Delhi', fare: 3200 },
    { destination: 'Ambala', fare: 1600 },
    { destination: 'Baddi', fare: 2000 },
    { destination: 'Haridwar', fare: 3500 },
    { destination: 'Jammu', fare: 4200 },
    { destination: 'Chandigarh', fare: 2200 },
    { destination: 'Manali', fare: 4500 },
    { destination: 'Pathankot', fare: 3500 }],

    tourPackages: [
    { destination: 'Dalhousie', fare: 9000 },
    { destination: 'Amarnath', fare: 18000 },
    { destination: 'Dharamshala', fare: 7000 },
    { destination: 'Shimla', fare: 5500 },
    { destination: 'Mussoorie', fare: 7000 },
    { destination: 'Nainital', fare: 13200 },
    { destination: 'Manali', fare: 7500 },
    { destination: 'Himachal Pradesh', fare: 7000 },
    { destination: 'Amritsar', fare: 7000 },
    { destination: 'Golden Temple Amritsar', fare: 7000 },
    { destination: 'Delhi Airport', fare: 6000 },
    { destination: 'Delhi', fare: 6000 }],

    tempoRoutes: [
    { destination: 'Amritsar', fare: 14000 },
    { destination: 'Dalhousie', fare: 33600 },
    { destination: 'Delhi Airport', fare: 14000 },
    { destination: 'Delhi', fare: 14000 },
    { destination: 'Dharamshala', fare: 21000 },
    { destination: 'Kasol', fare: 22400 },
    { destination: 'Khatu Shyam', fare: 30800 },
    { destination: 'Mathura', fare: 22400 },
    { destination: 'Mussoorie', fare: 22400 },
    { destination: 'Salasar Balaji', fare: 30800 },
    { destination: 'Shimla', fare: 16800 },
    { destination: 'Takhat Sachkhand Sri Hazur Sahib', fare: 123200 }],

    urbaniaRoutes: [
    { destination: 'Manali', fare: 32400 },
    { destination: 'Shimla', fare: 12960 },
    { destination: 'Dharamshala', fare: 43200 },
    { destination: 'Amritsar', fare: 18720 },
    { destination: 'Dalhousie', fare: 43200 },
    { destination: 'Mussoorie', fare: 28800 },
    { destination: 'Himachal Pradesh', fare: 21600 },
    { destination: 'Khatu Shyam', fare: 43200 },
    { destination: 'Salasar Balaji', fare: 43200 },
    { destination: 'Kasol', fare: 43200 },
    { destination: 'Delhi Airport', fare: 18720 },
    { destination: 'Delhi', fare: 18000 }]

  },
  chandigarh: {
    name: 'Chandigarh',
    title: 'Taxi Service in Chandigarh',
    subtitle: 'Taxi Service in Chandigarh | Local Cab Service in Chandigarh | One Way Taxi Service Chandigarh - Advait Tour and Travels',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1dab7fc8f-1768337149171.png",
    alt: 'Rock Garden sculpture in Chandigarh - famous tourist attraction with colorful mosaic art',
    heading: 'One Way Taxi From Chandigarh',
    description: 'Best taxi service in Chandigarh: Combining Comfort with Convenience',
    content: 'Intercity travel in India can be quite tiring, especially when it comes to road trips. That\'s why Advait Tour and Travels brings here the best-in-class taxi service in Chandigarh. With a diverse fleet, we ensure our cars can accommodate a small family of four or a large group of 21 co-travelers. With over a decade of experience, we prioritize our clients\' safety and comfort above all else. To achieve this, we have handpicked the tempos and taxis for our traveler fleet. Every car is maintained in optimal condition without sacrificing functionality or hygiene.',
    callToAction: 'Want to book an intercity road trip from Chandigarh? Let\'s chat!',
    expandedContent: {
      title: 'One-way cabs from Chandigarh',
      description: 'Whether you are traveling to Gurugram or Jammu, our one-way cabs are the most convenient. We offer a range of seating capacities to suit your needs. So, you can now travel solo or with your family without worrying about any hiccups during the trip. Choose from 8 different cab options for our taxi service in Chandigarh, including Maruti Dzire, Maruti Ertiga, Innova Crysta, and Fortuner.',
      vehicles: vehicleDescriptions
    },
    routes: [
    { destination: 'Faridabad', fare: 3700 },
    { destination: 'Ghaziabad', fare: 3700 },
    { destination: 'Noida', fare: 3800 },
    { destination: 'Gurugram', fare: 3800 },
    { destination: 'Delhi', fare: 3200 },
    { destination: 'Ambala', fare: 1600 },
    { destination: 'Baddi', fare: 2000 },
    { destination: 'Haridwar', fare: 3500 },
    { destination: 'Jammu', fare: 4200 },
    { destination: 'Ludhiana', fare: 2200 },
    { destination: 'Manali', fare: 4500 },
    { destination: 'Pathankot', fare: 3500 }],

    tourPackages: [
    { destination: 'Dalhousie', fare: 9000 },
    { destination: 'Amarnath', fare: 18000 },
    { destination: 'Dharamshala', fare: 7000 },
    { destination: 'Shimla', fare: 5500 },
    { destination: 'Mussoorie', fare: 7000 },
    { destination: 'Nainital', fare: 13200 },
    { destination: 'Manali', fare: 7500 },
    { destination: 'Himachal Pradesh', fare: 7000 },
    { destination: 'Amritsar', fare: 7000 },
    { destination: 'Golden Temple Amritsar', fare: 7000 },
    { destination: 'Delhi Airport', fare: 6000 },
    { destination: 'Delhi', fare: 6000 }],

    tempoRoutes: [
    { destination: 'Amritsar', fare: 14000 },
    { destination: 'Dalhousie', fare: 33600 },
    { destination: 'Delhi Airport', fare: 14000 },
    { destination: 'Delhi', fare: 14000 },
    { destination: 'Dharamshala', fare: 21000 },
    { destination: 'Kasol', fare: 22400 },
    { destination: 'Khatu Shyam', fare: 30800 },
    { destination: 'Mathura', fare: 22400 },
    { destination: 'Mussoorie', fare: 22400 },
    { destination: 'Salasar Balaji', fare: 30800 },
    { destination: 'Shimla', fare: 16800 },
    { destination: 'Takhat Sachkhand Sri Hazur Sahib', fare: 123200 }],

    urbaniaRoutes: [
    { destination: 'Manali', fare: 32400 },
    { destination: 'Shimla', fare: 12960 },
    { destination: 'Dharamshala', fare: 43200 },
    { destination: 'Amritsar', fare: 18720 },
    { destination: 'Dalhousie', fare: 43200 },
    { destination: 'Mussoorie', fare: 28800 },
    { destination: 'Himachal Pradesh', fare: 21600 },
    { destination: 'Khatu Shyam', fare: 43200 },
    { destination: 'Salasar Balaji', fare: 43200 },
    { destination: 'Kasol', fare: 43200 },
    { destination: 'Delhi Airport', fare: 18720 },
    { destination: 'Delhi', fare: 18000 }]

  },
  delhi: {
    name: 'Delhi',
    title: 'Taxi Service in Delhi',
    subtitle: 'Taxi Service in Delhi, Car Rental Service in Delhi, HireTaxi Service On Delhi, One Way Taxi Service Delhi, Pick Drop Taxi Service in Delhi, Tempo Traveller service in Delhi, Affordable Taxi Service Provider in Delhi.',
    image: "https://images.unsplash.com/photo-1703083664356-a15a04d42e4c",
    alt: 'India Gate monument in Delhi at sunset with reflection',
    heading: 'One Way Taxi From Delhi',
    description: 'Best taxi service in Delhi: Combining Comfort with Convenience',
    content: 'Intercity travel in India can be quite tiring, especially when it comes to road trips. That\'s why Advait Tour and Travels brings here the best-in-class taxi service in Delhi. With a diverse fleet, we ensure our cars can accommodate a small family of four or a large group of 21 co-travelers. With over a decade of experience, we prioritize our clients\' safety and comfort above all else. To achieve this, we have handpicked the tempos and taxis for our traveler fleet. Every car is maintained in optimal condition without sacrificing functionality or hygiene.',
    callToAction: 'Want to book an intercity road trip from Delhi? Let\'s chat!',
    expandedContent: {
      title: 'One-way cabs from Delhi',
      description: 'Whether you are traveling to Gurugram or Jammu, our one-way cabs are the most convenient. We offer a range of seating capacities to suit your needs. So, you can now travel solo or with your family without worrying about any hiccups during the trip. Choose from 8 different cab options for our taxi service in Delhi, including Maruti Dzire, Maruti Ertiga, Innova Crysta, and Fortuner.',
      vehicles: vehicleDescriptions
    },
    routes: [
    { destination: 'Chandigarh', fare: 2900 },
    { destination: 'Ludhiana', fare: 4000 },
    { destination: 'Kharar', fare: 3500 },
    { destination: 'Ambala', fare: 3000 },
    { destination: 'Baddi', fare: 4800 },
    { destination: 'Jammu', fare: 7500 },
    { destination: 'Kalka', fare: 3800 },
    { destination: 'Kurali', fare: 3700 },
    { destination: 'Kurukshetra', fare: 3200 },
    { destination: 'Mohali', fare: 2900 },
    { destination: 'Morinda', fare: 4200 },
    { destination: 'Panchkula', fare: 3200 }],

    tourPackages: [
    { destination: 'Manali', fare: 14000 },
    { destination: 'Shimla', fare: 14000 },
    { destination: 'Dharamshala', fare: 14000 },
    { destination: 'Dalhousie', fare: 16000 },
    { destination: 'Mussoorie', fare: 11000 },
    { destination: 'Himachal Pradesh', fare: 14000 },
    { destination: 'Amritsar', fare: 12000 },
    { destination: 'Golden Temple Amritsar', fare: 12000 },
    { destination: 'Khatu Shyam', fare: 7000 },
    { destination: 'Salasar Balaji', fare: 7000 },
    { destination: 'Kasol', fare: 15000 }],

    tempoRoutes: [
    { destination: 'Amritsar', fare: 28000 },
    { destination: 'Manali', fare: 33600 },
    { destination: 'Shimla', fare: 25200 },
    { destination: 'Dharamshala', fare: 33600 },
    { destination: 'Dalhousie', fare: 39200 },
    { destination: 'Mussoorie', fare: 22400 },
    { destination: 'Himachal Pradesh', fare: 33600 },
    { destination: 'Khatu Shyam', fare: 22400 },
    { destination: 'Salasar Balaji', fare: 19600 },
    { destination: 'Kasol', fare: 33600 },
    { destination: 'Mathura', fare: 16800 },
    { destination: 'Vrindavan', fare: 16800 }],

    urbaniaRoutes: [
    { destination: 'Manali', fare: 54000 },
    { destination: 'Shimla', fare: 46800 },
    { destination: 'Dharamshala', fare: 57600 },
    { destination: 'Amritsar', fare: 36000 },
    { destination: 'Dalhousie', fare: 57600 },
    { destination: 'Mussoorie', fare: 36000 },
    { destination: 'Himachal Pradesh', fare: 43200 },
    { destination: 'Khatu Shyam', fare: 25200 },
    { destination: 'Salasar Balaji', fare: 25200 },
    { destination: 'Kasol', fare: 54000 },
    { destination: 'Mathura', fare: 18000 },
    { destination: 'Vrindavan', fare: 16560 }]

  },
  shimla: {
    name: 'Shimla',
    title: 'Taxi Service in Shimla',
    subtitle: 'Taxi Service in Shimla | Local Cab Service in Shimla | One Way Taxi Service Shimla - Advait Tour and Travels',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_127fa262d-1764855710087.png",
    alt: 'Shimla hill station with colonial architecture and mountain views',
    heading: 'One Way Taxi From Shimla',
    description: 'Best taxi service in Shimla: Combining Comfort with Convenience',
    content: 'Intercity travel in India can be quite tiring, especially when it comes to road trips. That\'s why Advait Tour and Travels brings here the best-in-class taxi service in Shimla. With a diverse fleet, we ensure our cars can accommodate a small family of four or a large group of 21 co-travelers. With over a decade of experience, we prioritize our clients\' safety and comfort above all else. To achieve this, we have handpicked the tempos and taxis for our traveler fleet. Every car is maintained in optimal condition without sacrificing functionality or hygiene.',
    callToAction: 'Want to book an intercity road trip from Shimla? Let\'s chat!',
    expandedContent: {
      title: 'One-way cabs from Shimla',
      description: 'Whether you are traveling to Gurugram or Jammu, our one-way cabs are the most convenient. We offer a range of seating capacities to suit your needs. So, you can now travel solo or with your family without worrying about any hiccups during the trip. Choose from 8 different cab options for our taxi service in Shimla, including Maruti Dzire, Maruti Ertiga, Innova Crysta, and Fortuner.',
      vehicles: vehicleDescriptions
    },
    routes: [
    { destination: 'Chandigarh', fare: 2500 },
    { destination: 'Delhi', fare: 6000 },
    { destination: 'Gurugram', fare: 7000 },
    { destination: 'Noida', fare: 7000 },
    { destination: 'Faridabad', fare: 7000 },
    { destination: 'Ghaziabad', fare: 7000 },
    { destination: 'Amritsar', fare: 6500 },
    { destination: 'Manali', fare: 4500 },
    { destination: 'Pathankot', fare: 7000 },
    { destination: 'Dharamshala', fare: 6000 },
    { destination: 'Jammu', fare: 7500 },
    { destination: 'Haridwar', fare: 6500 }],

    tourPackages: [],
    tempoRoutes: [],
    urbaniaRoutes: []
  },
  manali: {
    name: 'Manali',
    title: 'Taxi Service in Manali',
    subtitle: 'Taxi Service in Manali | Local Cab Service in Manali | One Way Taxi Service Manali - Advait Tour and Travels',
    image: "https://images.unsplash.com/photo-1662828755858-6e0efcd113bd",
    alt: 'Manali valley with snow-capped mountains and pine forests',
    heading: 'One Way Taxi From Manali',
    description: 'Best taxi service in Manali: Combining Comfort with Convenience',
    content: 'Intercity travel in India can be quite tiring, especially when it comes to road trips. That\'s why Advait Tour and Travels brings here the best-in-class taxi service in Manali. With a diverse fleet, we ensure our cars can accommodate a small family of four or a large group of 21 co-travelers. With over a decade of experience, we prioritize our clients\' safety and comfort above all else. To achieve this, we have handpicked the tempos and taxis for our traveler fleet. Every car is maintained in optimal condition without sacrificing functionality or hygiene.',
    callToAction: 'Want to book an intercity road trip from Manali? Let\'s chat!',
    expandedContent: {
      title: 'One-way cabs from Manali',
      description: 'Whether you are traveling to Gurugram or Jammu, our one-way cabs are the most convenient. We offer a range of seating capacities to suit your needs. So, you can now travel solo or with your family without worrying about any hiccups during the trip. Choose from 8 different cab options for our taxi service in Manali, including Maruti Dzire, Maruti Ertiga, Innova Crysta, and Fortuner.',
      vehicles: vehicleDescriptions
    },
    routes: [
    { destination: 'Chandigarh', fare: 4500 },
    { destination: 'Delhi', fare: 8000 },
    { destination: 'Gurugram', fare: 8300 },
    { destination: 'Noida', fare: 8300 },
    { destination: 'Faridabad', fare: 8300 },
    { destination: 'Ghaziabad', fare: 8300 },
    { destination: 'Amritsar', fare: 7000 },
    { destination: 'Shimla', fare: 4500 },
    { destination: 'Pathankot', fare: 5500 },
    { destination: 'Dharamshala', fare: 4200 },
    { destination: 'Jammu', fare: 6500 },
    { destination: 'Haridwar', fare: 7500 }],

    tourPackages: [],
    tempoRoutes: [],
    urbaniaRoutes: []
  },
  jammu: {
    name: 'Jammu',
    title: 'Taxi Service in Jammu',
    subtitle: 'Taxi Service in Jammu | Local Cab Service in Jammu | One Way Taxi Service Jammu - Advait Tour and Travels',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b9e54d8b-1768083988138.png",
    alt: 'Vaishno Devi temple in Jammu with devotees and mountain backdrop',
    heading: 'One Way Taxi From Jammu',
    description: 'Best taxi service in Jammu: Combining Comfort with Convenience',
    content: 'Intercity travel in India can be quite tiring, especially when it comes to road trips. That\'s why Advait Tour and Travels brings here the best-in-class taxi service in Jammu. With a diverse fleet, we ensure our cars can accommodate a small family of four or a large group of 21 co-travelers. With over a decade of experience, we prioritize our clients\' safety and comfort above all else. To achieve this, we have handpicked the tempos and taxis for our traveler fleet. Every car is maintained in optimal condition without sacrificing functionality or hygiene.',
    callToAction: 'Want to book an intercity road trip from Jammu? Let\'s chat!',
    expandedContent: {
      title: 'One-way cabs from Jammu',
      description: 'Whether you are traveling to Gurugram or Jammu, our one-way cabs are the most convenient. We offer a range of seating capacities to suit your needs. So, you can now travel solo or with your family without worrying about any hiccups during the trip. Choose from 8 different cab options for our taxi service in Jammu, including Maruti Dzire, Maruti Ertiga, Innova Crysta, and Fortuner.',
      vehicles: vehicleDescriptions
    },
    routes: [
    { destination: 'Chandigarh', fare: 4200 },
    { destination: 'Delhi', fare: 7500 },
    { destination: 'Amritsar', fare: 4000 },
    { destination: 'Mohali', fare: 4200 },
    { destination: 'Kharar', fare: 4200 },
    { destination: 'Ludhiana', fare: 4000 },
    { destination: 'Jalandhar', fare: 3700 },
    { destination: 'Patiala', fare: 5000 },
    { destination: 'Haldwani', fare: 11000 },
    { destination: 'Dehradun', fare: 8000 },
    { destination: 'Haridwar', fare: 7500 },
    { destination: 'Ambala', fare: 5500 }],

    tourPackages: [],
    tempoRoutes: [],
    urbaniaRoutes: []
  },
  haridwar: {
    name: 'Haridwar',
    title: 'Taxi Service in Haridwar',
    subtitle: 'Taxi Service in Haridwar | Local Cab Service in Haridwar | One Way Taxi Service Haridwar - Advait Tour and Travels',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1be9d0262-1768145557671.png",
    alt: 'Har Ki Pauri ghat in Haridwar with evening aarti ceremony',
    heading: 'One Way Taxi From Haridwar',
    description: 'Best taxi service in Haridwar: Combining Comfort with Convenience',
    content: 'Intercity travel in India can be quite tiring, especially when it comes to road trips. That\'s why Advait Tour and Travels brings here the best-in-class taxi service in Haridwar. With a diverse fleet, we ensure our cars can accommodate a small family of four or a large group of 21 co-travelers. With over a decade of experience, we prioritize our clients\' safety and comfort above all else. To achieve this, we have handpicked the tempos and taxis for our traveler fleet. Every car is maintained in optimal condition without sacrificing functionality or hygiene.',
    callToAction: 'Want to book an intercity road trip from Haridwar? Let\'s chat!',
    expandedContent: {
      title: 'One-way cabs from Haridwar',
      description: 'Whether you are traveling to Gurugram or Jammu, our one-way cabs are the most convenient. We offer a range of seating capacities to suit your needs. So, you can now travel solo or with your family without worrying about any hiccups during the trip. Choose from 8 different cab options for our taxi service in Haridwar, including Maruti Dzire, Maruti Ertiga, Innova Crysta, and Fortuner.',
      vehicles: vehicleDescriptions
    },
    routes: [
    { destination: 'Chandigarh', fare: 3500 },
    { destination: 'Delhi', fare: 4500 },
    { destination: 'Dehradun', fare: 1200 },
    { destination: 'Rishikesh', fare: 600 },
    { destination: 'Mussoorie', fare: 2500 },
    { destination: 'Shimla', fare: 6500 },
    { destination: 'Manali', fare: 7500 },
    { destination: 'Amritsar', fare: 6500 },
    { destination: 'Ludhiana', fare: 5500 },
    { destination: 'Mohali', fare: 4500 },
    { destination: 'Jammu', fare: 7500 },
    { destination: 'Nainital', fare: 4500 },
    { destination: 'Jim Corbett', fare: 3500 }],

    tourPackages: [],
    tempoRoutes: [],
    urbaniaRoutes: []
  },
  patiala: {
    name: 'Patiala',
    title: 'Taxi Service in Patiala',
    subtitle: 'Taxi Service in Patiala | Local Cab Service in Patiala | One Way Taxi Service Patiala - Advait Tour and Travels',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_14f5d8b44-1768145561104.png",
    alt: 'Qila Mubarak fort in Patiala with traditional Punjabi architecture',
    heading: 'One Way Taxi From Patiala',
    description: 'Best taxi service in Patiala: Combining Comfort with Convenience',
    content: 'Intercity travel in India can be quite tiring, especially when it comes to road trips. That\'s why Advait Tour and Travels brings here the best-in-class taxi service in Patiala. With a diverse fleet, we ensure our cars can accommodate a small family of four or a large group of 21 co-travelers. With over a decade of experience, we prioritize our clients\' safety and comfort above all else. To achieve this, we have handpicked the tempos and taxis for our traveler fleet. Every car is maintained in optimal condition without sacrificing functionality or hygiene.',
    callToAction: 'Want to book an intercity road trip from Patiala? Let\'s chat!',
    expandedContent: {
      title: 'One-way cabs from Patiala',
      description: 'Whether you are traveling to Gurugram or Jammu, our one-way cabs are the most convenient. We offer a range of seating capacities to suit your needs. So, you can now travel solo or with your family without worrying about any hiccups during the trip. Choose from 8 different cab options for our taxi service in Patiala, including Maruti Dzire, Maruti Ertiga, Innova Crysta, and Fortuner.',
      vehicles: vehicleDescriptions
    },
    routes: [
    { destination: 'Chandigarh', fare: 1800 },
    { destination: 'Delhi', fare: 4500 },
    { destination: 'Amritsar', fare: 3500 },
    { destination: 'Ludhiana', fare: 2000 },
    { destination: 'Mohali', fare: 1800 },
    { destination: 'Jalandhar', fare: 2500 },
    { destination: 'Bathinda', fare: 2000 },
    { destination: 'Ambala', fare: 2500 },
    { destination: 'Shimla', fare: 4500 },
    { destination: 'Manali', fare: 6500 },
    { destination: 'Haridwar', fare: 5500 },
    { destination: 'Jammu', fare: 5000 }],

    tourPackages: [
    { destination: 'Agra', fare: 11000 },
    { destination: 'Amarnath', fare: 16000 },
    { destination: 'Amritsar', fare: 7000 },
    { destination: 'Amritsar Sahib', fare: 7000 },
    { destination: 'Dalhousie', fare: 12000 },
    { destination: 'Dharamshala', fare: 12000 },
    { destination: 'Golden Temple Amritsar', fare: 7000 },
    { destination: 'Ayodhya', fare: 24000 },
    { destination: 'Badrinath Kedarnath', fare: 25000 },
    { destination: 'Char Dham', fare: 25000 },
    { destination: 'Govind Ghat', fare: 24000 },
    { destination: 'Haridwar', fare: 11000 }],

    tempoRoutes: [
    { destination: 'Khatu Shyam', fare: 30800 },
    { destination: 'Salasar Balaji', fare: 30800 },
    { destination: 'Amritsar', fare: 14560 },
    { destination: 'Amritsar Sahib', fare: 14560 },
    { destination: 'Agra', fare: 30800 },
    { destination: 'Amarnath', fare: 44800 },
    { destination: 'Ayodhya', fare: 67200 },
    { destination: 'Badrinath Kedarnath', fare: 70000 },
    { destination: 'Char Dham', fare: 70000 },
    { destination: 'Dalhousie', fare: 33600 },
    { destination: 'Dharamshala', fare: 33600 },
    { destination: 'Golden Temple Amritsar', fare: 14560 }],

    urbaniaRoutes: [
    { destination: 'Agra', fare: 39600 },
    { destination: 'Amarnath', fare: 57600 },
    { destination: 'Amritsar', fare: 18000 },
    { destination: 'Amritsar Sahib', fare: 18000 },
    { destination: 'Ayodhya', fare: 86400 },
    { destination: 'Badrinath Kedarnath', fare: 90000 },
    { destination: 'Char Dham', fare: 90000 },
    { destination: 'Dalhousie', fare: 43200 },
    { destination: 'Dharamshala', fare: 43200 },
    { destination: 'Golden Temple Amritsar', fare: 18000 },
    { destination: 'Govind Ghat', fare: 86400 },
    { destination: 'Haridwar', fare: 39600 }]

  },
  mohali: {
    name: 'Mohali',
    title: 'Taxi Service in Mohali',
    subtitle: 'Taxi Service in Mohali | Local Cab Service in Mohali | One Way Taxi Service Mohali - Advait Tour and Travels',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_15117a63c-1768145557796.png",
    alt: 'Modern cityscape of Mohali with cricket stadium',
    heading: 'One Way Taxi From Mohali',
    description: 'Best taxi service in Mohali: Combining Comfort with Convenience',
    content: 'Intercity travel in India can be quite tiring, especially when it comes to road trips. That\'s why Advait Tour and Travels brings here the best-in-class taxi service in Mohali. With a diverse fleet, we ensure our cars can accommodate a small family of four or a large group of 21 co-travelers. With over a decade of experience, we prioritize our clients\' safety and comfort above all else. To achieve this, we have handpicked the tempos and taxis for our traveler fleet. Every car is maintained in optimal condition without sacrificing functionality or hygiene.',
    callToAction: 'Want to book an intercity road trip from Mohali? Let\'s chat!',
    expandedContent: {
      title: 'One-way cabs from Mohali',
      description: 'Whether you are traveling to Gurugram or Jammu, our one-way cabs are the most convenient. We offer a range of seating capacities to suit your needs. So, you can now travel solo or with your family without worrying about any hiccups during the trip. Choose from 8 different cab options for our taxi service in Mohali, including Maruti Dzire, Maruti Ertiga, Innova Crysta, and Fortuner.',
      vehicles: vehicleDescriptions
    },
    routes: [
    { destination: 'Delhi', fare: 2900 },
    { destination: 'Chandigarh', fare: 500 },
    { destination: 'Amritsar', fare: 3500 },
    { destination: 'Ludhiana', fare: 2000 },
    { destination: 'Patiala', fare: 1800 },
    { destination: 'Jalandhar', fare: 2500 },
    { destination: 'Ambala', fare: 1500 },
    { destination: 'Shimla', fare: 3000 },
    { destination: 'Manali', fare: 4500 },
    { destination: 'Haridwar', fare: 4500 },
    { destination: 'Jammu', fare: 4200 },
    { destination: 'Dehradun', fare: 4000 }],

    tourPackages: [
    { destination: 'Manali', fare: 7500 },
    { destination: 'Shimla', fare: 5000 },
    { destination: 'Dharamshala', fare: 7500 },
    { destination: 'Mussoorie', fare: 7000 },
    { destination: 'Himachal Pradesh', fare: 7000 },
    { destination: 'Amritsar', fare: 7000 },
    { destination: 'Golden Temple Amritsar', fare: 7000 },
    { destination: 'Dalhousie', fare: 9000 },
    { destination: 'Delhi Airport', fare: 6000 },
    { destination: 'Delhi', fare: 6000 },
    { destination: 'Kasol', fare: 9000 },
    { destination: 'Khatu Shyam', fare: 12000 }],

    tempoRoutes: [
    { destination: 'Delhi', fare: 14000 },
    { destination: 'Delhi Airport', fare: 14000 },
    { destination: 'Khatu Shyam', fare: 33600 },
    { destination: 'Salasar Balaji', fare: 33600 },
    { destination: 'Manali', fare: 33600 },
    { destination: 'Himachal Pradesh', fare: 19600 },
    { destination: 'Mussoorie', fare: 22400 },
    { destination: 'Shimla', fare: 10080 },
    { destination: 'Dharamshala', fare: 21000 },
    { destination: 'Dalhousie', fare: 25200 },
    { destination: 'Amritsar', fare: 15120 },
    { destination: 'Kasol', fare: 33600 }],

    urbaniaRoutes: [
    { destination: 'Manali', fare: 32400 },
    { destination: 'Shimla', fare: 12960 },
    { destination: 'Dharamshala', fare: 43200 },
    { destination: 'Amritsar', fare: 18000 },
    { destination: 'Dalhousie', fare: 43200 },
    { destination: 'Mussoorie', fare: 28800 },
    { destination: 'Himachal Pradesh', fare: 25200 },
    { destination: 'Khatu Shyam', fare: 43200 },
    { destination: 'Salasar Balaji', fare: 43200 },
    { destination: 'Kasol', fare: 43200 },
    { destination: 'Delhi Airport', fare: 18000 },
    { destination: 'Delhi', fare: 17280 }]

  },
  amritsar: {
    name: 'Amritsar',
    title: 'Taxi Service in Amritsar',
    subtitle: 'Taxi Service in Amritsar | Local Cab Service in Amritsar | One Way Taxi Service Amritsar - Advait Tour and Travels',
    image: "https://images.unsplash.com/photo-1689141083335-fc7aa682b166",
    alt: 'Golden Temple in Amritsar illuminated at night with reflection in holy pool',
    heading: 'One Way Taxi From Amritsar',
    description: 'Best taxi service in Amritsar: Combining Comfort with Convenience',
    content: 'Intercity travel in India can be quite tiring, especially when it comes to road trips. That\'s why Advait Tour and Travels brings here the best-in-class taxi service in Amritsar. With a diverse fleet, we ensure our cars can accommodate a small family of four or a large group of 21 co-travelers. With over a decade of experience, we prioritize our clients\' safety and comfort above all else. To achieve this, we have handpicked the tempos and taxis for our traveler fleet. Every car is maintained in optimal condition without sacrificing functionality or hygiene.',
    callToAction: 'Want to book an intercity road trip from Amritsar? Let\'s chat!',
    expandedContent: {
      title: 'One-way cabs from Amritsar',
      description: 'Whether you are traveling to Gurugram or Jammu, our one-way cabs are the most convenient. We offer a range of seating capacities to suit your needs. So, you can now travel solo or with your family without worrying about any hiccups during the trip. Choose from 8 different cab options for our taxi service in Amritsar, including Maruti Dzire, Maruti Ertiga, Innova Crysta, and Fortuner.',
      vehicles: vehicleDescriptions
    },
    routes: [
    { destination: 'Chandigarh', fare: 3500 },
    { destination: 'Delhi', fare: 6500 },
    { destination: 'Ludhiana', fare: 2500 },
    { destination: 'Mohali', fare: 3500 },
    { destination: 'Patiala', fare: 3500 },
    { destination: 'Jalandhar', fare: 1500 },
    { destination: 'Pathankot', fare: 2000 },
    { destination: 'Jammu', fare: 4000 },
    { destination: 'Dharamshala', fare: 3500 },
    { destination: 'Dalhousie', fare: 3000 },
    { destination: 'Shimla', fare: 6500 },
    { destination: 'Manali', fare: 7000 }],

    tourPackages: [
    { destination: 'Agra', fare: 17000 },
    { destination: 'Pathankot', fare: 15000 },
    { destination: 'Dharamshala', fare: 11000 },
    { destination: 'Dalhousie', fare: 9000 },
    { destination: 'Ayodhya', fare: 30000 },
    { destination: 'Char Dham', fare: 31000 },
    { destination: 'Badrinath Kedarnath', fare: 31000 },
    { destination: 'Govind Ghat', fare: 30000 },
    { destination: 'Haridwar', fare: 13000 },
    { destination: 'Jaisalmer', fare: 20000 },
    { destination: 'Vrindavan', fare: 17000 },
    { destination: 'Vaishno Devi', fare: 11000 }],

    tempoRoutes: [
    { destination: 'Agra', fare: 47600 },
    { destination: 'Amarnath', fare: 42000 },
    { destination: 'Ayodhya', fare: 84000 },
    { destination: 'Badrinath Kedarnath', fare: 86800 },
    { destination: 'Char Dham', fare: 86800 },
    { destination: 'Dalhousie', fare: 25200 },
    { destination: 'Dharamshala', fare: 30800 },
    { destination: 'Govind Ghat', fare: 84000 },
    { destination: 'Jaipur', fare: 47600 },
    { destination: 'Jim Corbett', fare: 47600 },
    { destination: 'Kasauli', fare: 47600 },
    { destination: 'Kashmir', fare: 42000 }],

    urbaniaRoutes: [
    { destination: 'Agra', fare: 61200 },
    { destination: 'Amarnath', fare: 54000 },
    { destination: 'Ayodhya', fare: 108000 },
    { destination: 'Badrinath Kedarnath', fare: 111600 },
    { destination: 'Char Dham', fare: 111600 },
    { destination: 'Dalhousie', fare: 32400 },
    { destination: 'Dharamshala', fare: 39600 },
    { destination: 'Govind Ghat', fare: 108000 },
    { destination: 'Haridwar', fare: 46800 },
    { destination: 'Jaipur', fare: 61200 },
    { destination: 'Jim Corbett', fare: 61200 },
    { destination: 'Kasauli', fare: 46800 }]

  },
  dehradun: {
    name: 'Dehradun',
    title: 'Taxi Service in Dehradun',
    subtitle: 'Taxi Service in Dehradun | Local Cab Service in Dehradun | One Way Taxi Service Dehradun - Advait Tour and Travels',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b204476e-1768083987688.png",
    alt: 'Dehradun valley with Doon School and Himalayan foothills',
    heading: 'One Way Taxi From Dehradun',
    description: 'Best taxi service in Dehradun: Combining Comfort with Convenience',
    content: 'Intercity travel in India can be quite tiring, especially when it comes to road trips. That\'s why Advait Tour and Travels brings here the best-in-class taxi service in Dehradun. With a diverse fleet, we ensure our cars can accommodate a small family of four or a large group of 21 co-travelers. With over a decade of experience, we prioritize our clients\' safety and comfort above all else. To achieve this, we have handpicked the tempos and taxis for our traveler fleet. Every car is maintained in optimal condition without sacrificing functionality or hygiene.',
    callToAction: 'Want to book an intercity road trip from Dehradun? Let\'s chat!',
    expandedContent: {
      title: 'One-way cabs from Dehradun',
      description: 'Whether you are traveling to Gurugram or Jammu, our one-way cabs are the most convenient. We offer a range of seating capacities to suit your needs. So, you can now travel solo or with your family without worrying about any hiccups during the trip. Choose from 8 different cab options for our taxi service in Dehradun, including Maruti Dzire, Maruti Ertiga, Innova Crysta, and Fortuner.',
      vehicles: vehicleDescriptions
    },
    routes: [
    { destination: 'Haridwar', fare: 1200 },
    { destination: 'Rishikesh', fare: 800 },
    { destination: 'Mussoorie', fare: 1500 },
    { destination: 'Delhi', fare: 4500 },
    { destination: 'Chandigarh', fare: 3500 },
    { destination: 'Nainital', fare: 4000 },
    { destination: 'Jim Corbett', fare: 3500 },
    { destination: 'Shimla', fare: 6000 },
    { destination: 'Manali', fare: 7500 },
    { destination: 'Amritsar', fare: 7000 },
    { destination: 'Jammu', fare: 8000 },
    { destination: 'Ludhiana', fare: 6000 }],

    tourPackages: [],
    tempoRoutes: [],
    urbaniaRoutes: []
  }
};

export default cityServiceData;