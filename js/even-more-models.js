// CarElite - second catalog expansion
(function addEvenMoreModels() {
  if (typeof cars === "undefined") return;

  const image = fileName => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}`;
  const entry = (name, fileName, description, specifications, highlights) => ({
    name,
    image: image(fileName),
    gallery: [image(fileName)],
    description,
    specifications,
    highlights
  });

  const additions = {
    benz: {
      "cla": entry("CLA", "Mercedes-Benz CLA 250 C118 IMG 001.jpg", "The Mercedes-Benz CLA - a sleek compact four-door coupe with premium technology.", { engine: "2.0L Turbo Inline-4", horsepower: "221", transmission: "8-speed dual-clutch", drivetrain: "Front-wheel drive" }, ["Sleek four-door coupe", "MBUX infotainment", "Available all-wheel drive"]),
      "eqs": entry("EQS", "Mercedes-Benz EQS 450 IMG 001.jpg", "The Mercedes-Benz EQS - an electric luxury sedan with exceptional cabin refinement.", { engine: "Electric Motor", horsepower: "329", transmission: "Single-speed automatic", drivetrain: "Rear-wheel drive", fuelType: "Electric" }, ["329 HP electric powertrain", "Luxury electric sedan", "Long-distance comfort"])
    },
    bmw: {
      "m4": entry("M4", "BMW M4 Competition G82 IMG 001.jpg", "The BMW M4 - a high-performance coupe with sharp handling and everyday usability.", { engine: "3.0L Twin-Turbo Inline-6", horsepower: "503", transmission: "8-speed automatic", drivetrain: "Rear-wheel drive" }, ["503 HP M TwinPower engine", "Rear-wheel-drive balance", "Adaptive M suspension"]),
      "ix": entry("iX", "BMW iX xDrive50 IMG 001.jpg", "The BMW iX - a premium electric SUV with a spacious, technology-rich cabin.", { engine: "Dual-Motor Electric Powertrain", horsepower: "516", transmission: "Single-speed automatic", drivetrain: "All-wheel drive", fuelType: "Electric" }, ["516 HP electric powertrain", "Spacious electric SUV", "Advanced digital cockpit"]),
      "8-series": entry("8 Series", "BMW 8 Series Gran Coupe IMG 001.jpg", "The BMW 8 Series - a grand touring coupe blending long-distance speed with luxury.", { engine: "4.4L Twin-Turbo V8", horsepower: "523", transmission: "8-speed automatic", drivetrain: "All-wheel drive" }, ["523 HP V8 engine", "Grand touring comfort", "Executive coupe design"])
    },
    audi: {
      "rs6-avant": entry("RS 6 Avant", "Audi RS6 Avant C8 IMG 001.jpg", "The Audi RS 6 Avant - a practical performance wagon with supercar pace.", { engine: "4.0L Twin-Turbo V8", horsepower: "591", transmission: "8-speed automatic", drivetrain: "quattro all-wheel drive" }, ["591 HP V8 engine", "Performance wagon practicality", "Quattro traction"]),
      "q8": entry("Q8", "Audi Q8 55 TFSI IMG 001.jpg", "The Audi Q8 - a premium coupe SUV with a confident road presence and refined cabin.", { engine: "3.0L Turbo V6", horsepower: "335", transmission: "8-speed automatic", drivetrain: "quattro all-wheel drive" }, ["335 HP turbo V6", "Premium coupe SUV", "Virtual cockpit technology"])
    },
    porsche: {
      "718-cayman": entry("718 Cayman", "Porsche 718 Cayman GTS IMG 001.jpg", "The Porsche 718 Cayman - a mid-engine sports coupe built around balance and feedback.", { engine: "4.0L Naturally Aspirated Flat-6", horsepower: "394", transmission: "6-speed manual", drivetrain: "Rear-wheel drive" }, ["394 HP flat-six", "Mid-engine handling", "Driver-focused cockpit"]),
      "918-spyder": entry("918 Spyder", "Porsche 918 Spyder IMG 001.jpg", "The Porsche 918 Spyder - a landmark plug-in hybrid hypercar with motorsport technology.", { engine: "4.6L V8 Hybrid", horsepower: "887", transmission: "7-speed PDK", drivetrain: "All-wheel drive", fuelType: "Hybrid" }, ["887 HP hybrid system", "All-wheel drive", "Carbon-fiber monocoque"])
    },
    ferrari: {
      "purosangue": entry("Purosangue", "Ferrari Purosangue IMG 001.jpg", "The Ferrari Purosangue - a four-seat performance car with naturally aspirated V12 character.", { engine: "6.5L V12", horsepower: "715", transmission: "8-speed dual-clutch", drivetrain: "All-wheel drive" }, ["715 HP V12 engine", "Four-seat practicality", "Performance all-wheel drive"]),
      "12cilindri": entry("12Cilindri", "Ferrari 12Cilindri IMG 001.jpg", "The Ferrari 12Cilindri - a front-engine V12 grand tourer celebrating pure Ferrari performance.", { engine: "6.5L V12", horsepower: "819", transmission: "8-speed dual-clutch", drivetrain: "Rear-wheel drive" }, ["819 HP V12 engine", "Front-engine grand touring", "Active aerodynamics"])
    },
    lamborghini: {
      "gallardo": entry("Gallardo", "Lamborghini Gallardo IMG 001.jpg", "The Lamborghini Gallardo - an iconic V10 supercar that brought everyday usability to the marque.", { engine: "5.2L V10", horsepower: "562", transmission: "6-speed manual", drivetrain: "All-wheel drive" }, ["562 HP V10 engine", "Iconic wedge design", "All-wheel drive"]),
      "veneno": entry("Veneno", "Lamborghini Veneno IMG 001.jpg", "The Lamborghini Veneno - an extreme limited-production supercar shaped by racing aerodynamics.", { engine: "6.5L V12", horsepower: "740", transmission: "7-speed automated manual", drivetrain: "All-wheel drive" }, ["740 HP V12 engine", "Extreme aerodynamics", "Limited production"])
    },
    "rolls-royce": {
      "black-badge-cullinan": entry("Black Badge Cullinan", "Rolls-Royce Cullinan Black Badge IMG 001.jpg", "The Black Badge Cullinan - a darker, more powerful expression of Rolls-Royce SUV luxury.", { engine: "6.75L Twin-Turbo V12", horsepower: "591", transmission: "8-speed automatic", drivetrain: "All-wheel drive" }, ["591 HP V12 engine", "Bespoke luxury SUV", "All-terrain capability"]),
      "corniche": entry("Corniche", "Rolls-Royce Corniche V IMG 001.jpg", "The Rolls-Royce Corniche - a classic open-top grand tourer with handcrafted presence.", { engine: "6.75L V8", horsepower: "444", transmission: "4-speed automatic", drivetrain: "Rear-wheel drive" }, ["Handcrafted convertible", "Classic grand touring", "Bespoke cabin"])
    },
    bentley: {
      "azure": entry("Azure", "Bentley Azure Convertible IMG 001.jpg", "The Bentley Azure - an open-top grand tourer built for quiet, effortless luxury.", { engine: "6.75L Twin-Turbo V8", horsepower: "530", transmission: "8-speed automatic", drivetrain: "All-wheel drive" }, ["530 HP twin-turbo engine", "Open-air luxury", "Handcrafted interior"]),
      "bacalar": entry("Bacalar", "Bentley Bacalar IMG 001.jpg", "The Bentley Bacalar - a rare two-seat barchetta inspired by bespoke coachbuilding.", { engine: "6.0L W12 Twin-Turbo", horsepower: "650", transmission: "8-speed dual-clutch", drivetrain: "All-wheel drive" }, ["650 HP W12 engine", "Two-seat grand touring", "Bespoke coachbuilt design"])
    },
    maserati: {
      "mc12": entry("MC12", "Maserati MC12 IMG 001.jpg", "The Maserati MC12 - a rare V12 supercar developed from racing technology.", { engine: "6.0L V12", horsepower: "621", transmission: "6-speed sequential", drivetrain: "Rear-wheel drive" }, ["621 HP V12 engine", "Carbon-fiber construction", "Racing-derived aerodynamics"]),
      "spyder": entry("Spyder", "Maserati Spyder 4200 IMG 001.jpg", "The Maserati Spyder - an elegant open-top Italian sports car made for spirited touring.", { engine: "4.2L V8", horsepower: "385", transmission: "6-speed automated manual", drivetrain: "Rear-wheel drive" }, ["385 HP V8 engine", "Open-top touring", "Italian craftsmanship"])
    },
    "aston-martin": {
      "db11": entry("DB11", "Aston Martin DB11 IMG 001.jpg", "The Aston Martin DB11 - a grand tourer combining sculptural design with effortless speed.", { engine: "5.2L Twin-Turbo V12", horsepower: "630", transmission: "8-speed automatic", drivetrain: "Rear-wheel drive" }, ["630 HP V12 engine", "Long-distance grand touring", "Handcrafted cabin"]),
      "one-77": entry("One-77", "Aston Martin One-77 IMG 001.jpg", "The Aston Martin One-77 - an exclusive V12 coupe built around bespoke craftsmanship.", { engine: "7.3L Naturally Aspirated V12", horsepower: "750", transmission: "6-speed automated manual", drivetrain: "Rear-wheel drive" }, ["750 HP V12 engine", "Bespoke carbon-fiber body", "Limited production"])
    },
    mclaren: {
      "senna": entry("Senna", "McLaren Senna IMG 001.jpg", "The McLaren Senna - a road-legal track weapon focused on downforce and driver connection.", { engine: "4.0L V8 Twin-Turbo", horsepower: "789", transmission: "7-speed dual-clutch", drivetrain: "Rear-wheel drive" }, ["789 HP V8 engine", "Active aerodynamics", "Track-focused chassis"]),
      "solus-gt": entry("Solus GT", "McLaren Solus GT IMG 001.jpg", "The McLaren Solus GT - a single-seat circuit car bringing virtual-racing design to reality.", { engine: "5.2L V10", horsepower: "829", transmission: "7-speed sequential", drivetrain: "Rear-wheel drive" }, ["829 HP V10 engine", "Single-seat track car", "Closed-cockpit aerodynamics"])
    },
    bugatti: {
      "eb110": entry("EB110", "Bugatti EB110 Super Sport IMG 001.jpg", "The Bugatti EB110 - a landmark quad-turbo V12 supercar from the modern revival era.", { engine: "3.5L V12 Quad-Turbo", horsepower: "603", transmission: "6-speed manual", drivetrain: "All-wheel drive" }, ["603 HP V12 engine", "Quad-turbo performance", "All-wheel drive"]),
      "la-voiture-noire": entry("La Voiture Noire", "Bugatti La Voiture Noire IMG 001.jpg", "The Bugatti La Voiture Noire - a one-off grand tourer celebrating sculptural automotive design.", { engine: "8.0L W16 Quad-Turbo", horsepower: "1,479", transmission: "7-speed dual-clutch", drivetrain: "All-wheel drive" }, ["1,479 HP W16 engine", "One-off design", "Bespoke craftsmanship"])
    },
    "land-rover": {
      "freelander": entry("Freelander", "Land Rover Freelander IMG 001.jpg", "The Land Rover Freelander - a compact SUV designed for approachable everyday adventure.", { engine: "2.0L Turbo Inline-4", horsepower: "246", transmission: "9-speed automatic", drivetrain: "All-wheel drive" }, ["Compact SUV practicality", "All-wheel drive", "Everyday versatility"]),
      "defender-octa": entry("Defender OCTA", "Land Rover Defender OCTA IMG 001.jpg", "The Defender OCTA - a high-performance off-road SUV engineered for extreme terrain and speed.", { engine: "4.4L Twin-Turbo V8", horsepower: "626", transmission: "8-speed automatic", drivetrain: "All-wheel drive" }, ["626 HP V8 engine", "Advanced off-road control", "Performance suspension"])
    },
    mahindra: {
      "marazzo": entry("Marazzo", "Mahindra Marazzo IMG 001.jpg", "The Mahindra Marazzo - a practical people mover designed around space, comfort, and efficiency.", { engine: "1.5L Diesel", horsepower: "121", transmission: "6-speed manual", drivetrain: "Front-wheel drive" }, ["Spacious cabin", "Efficient diesel engine", "Family-focused design"]),
      "bolero-neo": entry("Bolero Neo", "Mahindra Bolero Neo IMG 001.jpg", "The Mahindra Bolero Neo - a compact SUV with rugged character and useful everyday capability.", { engine: "1.5L Diesel", horsepower: "100", transmission: "5-speed manual", drivetrain: "Rear-wheel drive" }, ["Rugged SUV character", "High ground clearance", "Practical cabin"])
    },
    toyota: {
      "sequoia": entry("Sequoia", "Toyota Sequoia IMG 001.jpg", "The Toyota Sequoia - a full-size SUV combining family space with hybrid power and all-weather confidence.", { engine: "3.4L Twin-Turbo Hybrid V6", horsepower: "437", transmission: "10-speed automatic", drivetrain: "Four-wheel drive", fuelType: "Hybrid" }, ["437 HP hybrid powertrain", "Three-row seating", "Four-wheel drive"]),
      "yaris-gr": entry("GR Yaris", "Toyota GR Yaris IMG 001.jpg", "The Toyota GR Yaris - a compact rally-inspired performance hatchback with serious all-weather grip.", { engine: "1.6L Turbo Inline-3", horsepower: "268", transmission: "6-speed manual", drivetrain: "All-wheel drive" }, ["268 HP turbo engine", "Rally-inspired chassis", "GR-Four all-wheel drive"])
    },
    nissan: {
      "z": entry("Z", "Nissan Z RZ34 IMG 001.jpg", "The Nissan Z - a modern sports coupe carrying forward the marque's classic rear-drive character.", { engine: "3.0L Twin-Turbo V6", horsepower: "400", transmission: "6-speed manual", drivetrain: "Rear-wheel drive" }, ["400 HP twin-turbo V6", "Six-speed manual option", "Classic sports coupe proportions"]),
      "leaf": entry("Leaf", "Nissan Leaf ZE1 IMG 001.jpg", "The Nissan Leaf - an accessible electric hatchback built for efficient everyday travel.", { engine: "Electric Motor", horsepower: "214", transmission: "Single-speed automatic", drivetrain: "Front-wheel drive", fuelType: "Electric" }, ["214 HP electric motor", "Zero tailpipe emissions", "Practical hatchback design"])
    },
    koenigsegg: {
      "cc8s": entry("CC8S", "Koenigsegg CC8S IMG 001.jpg", "The Koenigsegg CC8S - an early Swedish hypercar that established the marque's extreme performance identity.", { engine: "4.7L V8 Supercharged", horsepower: "646", transmission: "6-speed manual", drivetrain: "Rear-wheel drive" }, ["646 HP supercharged V8", "Carbon-fiber body", "Lightweight engineering"]),
      "agera": entry("Agera", "Koenigsegg Agera IMG 001.jpg", "The Koenigsegg Agera - a high-speed V8 hypercar developed around power, lightness, and aerodynamic efficiency.", { engine: "5.0L V8 Twin-Turbo", horsepower: "960", transmission: "7-speed automated manual", drivetrain: "Rear-wheel drive" }, ["960 HP V8 engine", "Active aerodynamics", "Carbon-fiber monocoque"])
    },
    pagani: {
      "zonda-f": entry("Zonda F", "Pagani Zonda F IMG 001.jpg", "The Pagani Zonda F - a handcrafted V12 coupe celebrated for its detail and driver focus.", { engine: "7.3L V12", horsepower: "650", transmission: "6-speed manual", drivetrain: "Rear-wheel drive" }, ["650 HP V12 engine", "Handcrafted interior", "Carbon-fiber bodywork"]),
      "zonda-cinque": entry("Zonda Cinque", "Pagani Zonda Cinque IMG 001.jpg", "The Pagani Zonda Cinque - a rare road-going expression of Pagani's racing-inspired craftsmanship.", { engine: "7.3L V12", horsepower: "669", transmission: "6-speed sequential", drivetrain: "Rear-wheel drive" }, ["669 HP V12 engine", "Rare limited production", "Advanced carbon-titanium structure"])
    },
    lotus: {
      "evora": entry("Evora", "Lotus Evora GT IMG 001.jpg", "The Lotus Evora - a lightweight sports car with daily usability and precise handling.", { engine: "3.5L Supercharged V6", horsepower: "416", transmission: "6-speed manual", drivetrain: "Rear-wheel drive" }, ["416 HP supercharged V6", "Lightweight chassis", "Driver-focused handling"]),
      "3-eleven": entry("3-Eleven", "Lotus 3-Eleven IMG 001.jpg", "The Lotus 3-Eleven - an open-cockpit track-focused sports car built around minimum weight.", { engine: "3.5L Supercharged V6", horsepower: "430", transmission: "6-speed manual", drivetrain: "Rear-wheel drive" }, ["430 HP V6 engine", "Open-cockpit design", "Track-focused weight saving"])
    },
    genesis: {
      "electrified-gv70": entry("Electrified GV70", "Genesis Electrified GV70 IMG 001.jpg", "The Electrified GV70 - a premium electric SUV combining rapid performance with quiet comfort.", { engine: "Dual-Motor Electric Powertrain", horsepower: "483", transmission: "Single-speed automatic", drivetrain: "All-wheel drive", fuelType: "Electric" }, ["483 HP electric powertrain", "Luxury electric SUV", "Fast charging"]),
      "gv90": entry("GV90", "Genesis GV90 IMG 001.jpg", "The Genesis GV90 - a flagship electric SUV concept focused on quiet luxury and advanced technology.", { engine: "Electric Powertrain", horsepower: "600", transmission: "Single-speed automatic", drivetrain: "All-wheel drive", fuelType: "Electric" }, ["Flagship electric SUV", "Executive cabin comfort", "Advanced digital technology"])
    },
    ford: {
      "gt500": entry("Mustang Shelby GT500", "Ford Mustang Shelby GT500 IMG 001.jpg", "The Mustang Shelby GT500 - a supercharged V8 muscle coupe designed for straight-line and track performance.", { engine: "5.2L Supercharged V8", horsepower: "760", transmission: "7-speed dual-clutch", drivetrain: "Rear-wheel drive" }, ["760 HP supercharged V8", "Track-ready aerodynamics", "Performance braking system"]),
      "ranger-raptor": entry("Ranger Raptor", "Ford Ranger Raptor IMG 001.jpg", "The Ford Ranger Raptor - a high-speed off-road pickup with serious desert-running capability.", { engine: "3.0L Twin-Turbo V6", horsepower: "405", transmission: "10-speed automatic", drivetrain: "Four-wheel drive" }, ["405 HP twin-turbo V6", "FOX off-road suspension", "Terrain management modes"])
    }
  };

  Object.entries(additions).forEach(([brandId, models]) => {
    if (!cars[brandId]) return;
    Object.entries(models).forEach(([modelId, value]) => {
      if (!cars[brandId].models[modelId]) cars[brandId].models[modelId] = value;
    });
  });
})();
