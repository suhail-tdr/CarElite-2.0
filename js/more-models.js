// CarElite - additional model catalog entries
// Image URLs use Wikimedia's stable Special:FilePath redirects and can be
// replaced with verified NetCarShow galleries later.
(function addMoreModels() {
  if (typeof cars === "undefined") return;

  const image = fileName => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}`;
  const model = (name, fileName, description, specifications, highlights) => ({
    name,
    image: image(fileName),
    gallery: [image(fileName)],
    description,
    specifications,
    highlights
  });

  const additions = {
    benz: {
      "c-class": model("C-Class", "Mercedes-Benz C 200 Avantgarde (W 206) IMG 0669.jpg", "The Mercedes-Benz C-Class - a refined compact luxury sedan with confident everyday performance.", { engine: "2.0L Turbo Inline-4", horsepower: "255", transmission: "9-speed automatic", drivetrain: "Rear-wheel drive" }, ["255 HP turbocharged engine", "Luxury compact sedan", "Advanced driver assistance"])
    },
    bmw: {
      "i7": model("i7", "BMW i7 xDrive60 IMG 1927.jpg", "The BMW i7 - an electric flagship sedan combining long-range comfort with silent performance.", { engine: "Dual-Motor Electric Powertrain", horsepower: "536", transmission: "Single-speed automatic", drivetrain: "All-wheel drive", fuelType: "Electric" }, ["536 HP electric powertrain", "Executive electric luxury", "All-wheel drive"])
    },
    audi: {
      "e-tron-gt": model("e-tron GT", "Audi e-tron GT quattro IMG 0399.jpg", "The Audi e-tron GT - an electric grand tourer shaped around low-slung performance and precision.", { engine: "Dual-Motor Electric Powertrain", horsepower: "469", transmission: "Two-speed automatic", drivetrain: "All-wheel drive", fuelType: "Electric" }, ["469 HP electric powertrain", "Quattro all-wheel drive", "Grand touring comfort"])
    },
    porsche: {
      "panamera": model("Panamera", "Porsche Panamera 4S E-Hybrid (971) IMG 3477.jpg", "The Porsche Panamera - a performance luxury sedan with sports-car balance and everyday practicality.", { engine: "2.9L Twin-Turbo V6 Hybrid", horsepower: "552", transmission: "8-speed PDK", drivetrain: "All-wheel drive", fuelType: "Hybrid" }, ["552 HP hybrid powertrain", "Four-door performance", "Adaptive air suspension"])
    },
    ferrari: {
      "296-gtb": model("296 GTB", "Ferrari 296 GTB IMG 001.jpg", "The Ferrari 296 GTB - a compact V6 plug-in hybrid berlinetta focused on agile performance.", { engine: "3.0L V6 Twin-Turbo Hybrid", horsepower: "819", transmission: "8-speed dual-clutch", drivetrain: "Rear-wheel drive", fuelType: "Hybrid" }, ["819 HP hybrid powertrain", "Mid-engine balance", "Electric driving capability"])
    },
    lamborghini: {
      "revuelto": model("Revuelto", "Lamborghini Revuelto IMG 001.jpg", "The Lamborghini Revuelto - a V12 plug-in hybrid supercar with dramatic performance and design.", { engine: "6.5L V12 Hybrid", horsepower: "1,001", transmission: "8-speed dual-clutch", drivetrain: "All-wheel drive", fuelType: "Hybrid" }, ["1,001 HP V12 hybrid", "Three electric motors", "Carbon-fiber monocoque"])
    },
    "rolls-royce": {
      "spectre": model("Spectre", "Rolls-Royce Spectre IMG 001.jpg", "The Rolls-Royce Spectre - a fully electric grand tourer with handcrafted luxury and effortless power.", { engine: "Dual-Motor Electric Powertrain", horsepower: "577", transmission: "Single-speed automatic", drivetrain: "All-wheel drive", fuelType: "Electric" }, ["577 HP electric powertrain", "Handcrafted interior", "Ultra-quiet grand touring"])
    },
    bentley: {
      "flying-spur-speed": model("Flying Spur Speed", "Bentley Flying Spur Speed IMG 001.jpg", "The Bentley Flying Spur Speed - a high-performance luxury sedan with grand touring comfort.", { engine: "6.0L W12 Twin-Turbo", horsepower: "626", transmission: "8-speed dual-clutch", drivetrain: "All-wheel drive" }, ["626 HP W12 engine", "Bespoke craftsmanship", "All-wheel steering"])
    },
    maserati: {
      "grecale": model("Grecale", "Maserati Grecale Trofeo IMG 001.jpg", "The Maserati Grecale - an Italian luxury SUV balancing everyday usability with sporting character.", { engine: "3.0L V6 Twin-Turbo", horsepower: "523", transmission: "8-speed automatic", drivetrain: "All-wheel drive" }, ["523 HP V6 engine", "Italian design", "Performance SUV dynamics"])
    },
    "aston-martin": {
      "valhalla": model("Valhalla", "Aston Martin Valhalla IMG 001.jpg", "The Aston Martin Valhalla - a mid-engine hybrid supercar built around lightweight performance.", { engine: "4.0L Twin-Turbo V8 Hybrid", horsepower: "937", transmission: "8-speed dual-clutch", drivetrain: "All-wheel drive", fuelType: "Hybrid" }, ["937 HP hybrid powertrain", "Carbon-fiber structure", "Active aerodynamics"])
    },
    mclaren: {
      "765lt": model("765LT", "McLaren 765LT IMG 001.jpg", "The McLaren 765LT - a lightweight longtail supercar sharpened for driver engagement.", { engine: "4.0L V8 Twin-Turbo", horsepower: "755", transmission: "7-speed dual-clutch", drivetrain: "Rear-wheel drive" }, ["755 HP V8 engine", "Lightweight construction", "Track-focused aerodynamics"])
    },
    bugatti: {
      "mistral": model("Mistral", "Bugatti Mistral IMG 001.jpg", "The Bugatti Mistral - an open-top roadster celebrating the marque's W16 era.", { engine: "8.0L W16 Quad-Turbo", horsepower: "1,577", transmission: "7-speed dual-clutch", drivetrain: "All-wheel drive" }, ["1,577 HP W16 engine", "Open-top hypercar", "Limited production"])
    },
    "land-rover": {
      "velar": model("Range Rover Velar", "Range Rover Velar P400e IMG 001.jpg", "The Range Rover Velar - a modern luxury SUV with a clean design and confident all-weather capability.", { engine: "2.0L Turbo Hybrid", horsepower: "398", transmission: "8-speed automatic", drivetrain: "All-wheel drive", fuelType: "Hybrid" }, ["398 HP hybrid powertrain", "Luxury SUV design", "All-terrain capability"])
    },
    mahindra: {
      "xuv-3xo": model("XUV 3XO", "Mahindra XUV 3XO IMG 001.jpg", "The Mahindra XUV 3XO - a compact SUV combining practical space with modern technology.", { engine: "1.2L Turbo Petrol", horsepower: "128", transmission: "6-speed automatic", drivetrain: "Front-wheel drive" }, ["Turbocharged petrol engine", "Compact SUV practicality", "Connected technology"])
    },
    toyota: {
      "prius": model("Prius", "Toyota Prius 2023 IMG 001.jpg", "The Toyota Prius - an efficient hybrid hatchback with a bold new design and everyday usability.", { engine: "2.0L Hybrid", horsepower: "194", transmission: "e-CVT", drivetrain: "Front-wheel drive", fuelType: "Hybrid" }, ["Efficient hybrid powertrain", "Low running costs", "Toyota Safety Sense"])
    },
    nissan: {
      "ariya": model("Ariya", "Nissan Ariya IMG 001.jpg", "The Nissan Ariya - an electric crossover pairing quiet travel with confident long-distance capability.", { engine: "Dual-Motor Electric Powertrain", horsepower: "389", transmission: "Single-speed automatic", drivetrain: "All-wheel drive", fuelType: "Electric" }, ["389 HP electric powertrain", "ProPILOT assist", "Spacious electric crossover"])
    },
    koenigsegg: {
      "ccx": model("CCX", "Koenigsegg CCX IMG 001.jpg", "The Koenigsegg CCX - a landmark Swedish hypercar developed for extreme speed and aerodynamic efficiency.", { engine: "4.8L V8 Twin-Supercharged", horsepower: "806", transmission: "6-speed manual", drivetrain: "Rear-wheel drive" }, ["806 HP V8 engine", "Carbon-fiber construction", "Swedish hypercar engineering"])
    },
    pagani: {
      "zonda-r": model("Zonda R", "Pagani Zonda R IMG 001.jpg", "The Pagani Zonda R - a circuit-focused expression of handcrafted Italian hypercar engineering.", { engine: "6.0L V12", horsepower: "739", transmission: "6-speed sequential", drivetrain: "Rear-wheel drive" }, ["739 HP V12 engine", "Track-focused chassis", "Handcrafted carbon-fiber body"])
    },
    lotus: {
      "emeya": model("Emeya", "Lotus Emeya IMG 001.jpg", "The Lotus Emeya - an electric hyper-GT combining rapid performance with long-distance comfort.", { engine: "Dual-Motor Electric Powertrain", horsepower: "905", transmission: "Single-speed automatic", drivetrain: "All-wheel drive", fuelType: "Electric" }, ["905 HP electric powertrain", "Rapid charging", "Active aerodynamic design"])
    },
    genesis: {
      "g70": model("G70", "Genesis G70 IMG 001.jpg", "The Genesis G70 - a compact sports sedan with refined materials and confident rear-drive dynamics.", { engine: "3.3L Twin-Turbo V6", horsepower: "365", transmission: "8-speed automatic", drivetrain: "Rear-wheel drive" }, ["365 HP twin-turbo V6", "Sport sedan handling", "Premium cabin"])
    },
    ford: {
      "maverick": model("Maverick", "Ford Maverick IMG 001.jpg", "The Ford Maverick - a compact pickup designed for useful capability and everyday versatility.", { engine: "2.5L Hybrid", horsepower: "191", transmission: "e-CVT", drivetrain: "Front-wheel drive", fuelType: "Hybrid" }, ["Efficient hybrid powertrain", "Flexible pickup bed", "Compact urban dimensions"])
    }
  };

  Object.entries(additions).forEach(([brandId, models]) => {
    if (!cars[brandId]) return;
    Object.entries(models).forEach(([modelId, value]) => {
      if (!cars[brandId].models[modelId]) cars[brandId].models[modelId] = value;
    });
  });
})();
