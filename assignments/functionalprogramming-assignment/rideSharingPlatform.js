const DRIVERS = [
  { id: "D001", name: "Arjun", available: true },
  { id: "D002", name: "Meera", available: true },
  { id: "D003", name: "Rahul", available: false }
];

const RIDERS = [
  { id: "R001", name: "Sanjay", walletBalance: 1000 },
  { id: "R002", name: "Keerthi", walletBalance: 200 }
];

let RIDES = []; 

function matchDriver(drivers) {
  return {id: "D001", name:"Arjun", available: true }
}

function calculateFare(distance, ratePerKm) {
  return distance * ratePerKm;
}
calculateFare(10, 20);

function processPayment(rider, fare) {
  if (rider.walletBalance >= fare) {
    return { ...rider, walletBalance: rider.walletBalance - fare };
  }
  return null; 
}

function createRide(rider, driver, distance, fare) {
  return {
    rideId: String(RIDES.length + 1).padStart(3, "0"),
    riderId: rider.id,
    driverId: driver.id,
    distance,
    fare,
    status: "CONFIRMED"
  };
}

function saveRide(rides, newRide, driver) {
  const updatedRides = [...rides, newRide];
  const updatedDriver = { ...driver, available: false };
  return { rides: updatedRides, driver: updatedDriver };
}

function requestRide(riderId, distance) {
  const rider = RIDERS.find(r => r.id === riderId);
  if (!rider) {
    console.log("Rider not found!");
    return;
  }

  const driver = matchDriver(DRIVERS);
  if (!driver) {
    console.log(" No drivers available");
    return;
  }

  const fare = calculateFare(distance, 20);
  const updatedRider = processPayment(rider, fare);
  if (!updatedRider) {
    console.log("Insufficient funds");
    return;
  }

  const newRide = createRide(updatedRider, driver, distance, fare);
  const { rides: updatedRides, driver: updatedDriver } = saveRide(RIDES, newRide, driver);


  RIDES = updatedRides;

  console.log("Ride Confirmed:", newRide);
  console.log("Updated Rider:", updatedRider);
  console.log("Updated Driver:", updatedDriver);
}
requestRide("R001", 10);