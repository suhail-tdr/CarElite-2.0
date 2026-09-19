// CarElite - additional brand catalog entries
(function addMoreBrands() {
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
    lexus: {
      name: "Lexus",
      tagline: "Crafted for exhilarating journeys",
      logo: image("Lexus LC 500 IMG 001.jpg"),
      models: {
        "lc-500": model("LC 500", "Lexus LC 500 IMG 001.jpg", "The Lexus LC 500 - a dramatic grand tourer combining naturally aspirated V8 character with Japanese craftsmanship.", { engine: "5.0L Naturally Aspirated V8", horsepower: "471", transmission: "10-speed automatic", drivetrain: "Rear-wheel drive" }, ["471 HP V8 engine", "Handcrafted Takumi interior", "Grand touring comfort"]),
        "rx-500h": model("RX 500h", "Lexus RX 500h IMG 001.jpg", "The Lexus RX 500h - a refined performance hybrid SUV with confident all-weather capability.", { engine: "2.4L Turbo Hybrid", horsepower: "366", transmission: "6-speed automatic", drivetrain: "All-wheel drive", fuelType: "Hybrid" }, ["366 HP hybrid powertrain", "Luxury SUV comfort", "Direct4 all-wheel drive"]),
        "rz-450e": model("RZ 450e", "Lexus RZ 450e IMG 001.jpg", "The Lexus RZ 450e - an electric luxury crossover focused on quiet travel and thoughtful design.", { engine: "Dual-Motor Electric Powertrain", horsepower: "308", transmission: "Single-speed automatic", drivetrain: "All-wheel drive", fuelType: "Electric" }, ["308 HP electric powertrain", "Electric luxury crossover", "Advanced digital cockpit"])
      }
    },
    volvo: {
      name: "Volvo",
      tagline: "Designed around people",
      logo: image("Volvo EX90 IMG 001.jpg"),
      models: {
        "xc90": model("XC90", "Volvo XC90 IMG 001.jpg", "The Volvo XC90 - a spacious Scandinavian SUV built around calm luxury, safety, and family practicality.", { engine: "2.0L Turbo Hybrid", horsepower: "455", transmission: "8-speed automatic", drivetrain: "All-wheel drive", fuelType: "Hybrid" }, ["455 HP hybrid powertrain", "Three-row seating", "Advanced safety systems"]),
        "ex90": model("EX90", "Volvo EX90 IMG 001.jpg", "The Volvo EX90 - a fully electric flagship SUV with a quiet cabin and advanced sensing technology.", { engine: "Dual-Motor Electric Powertrain", horsepower: "496", transmission: "Single-speed automatic", drivetrain: "All-wheel drive", fuelType: "Electric" }, ["496 HP electric powertrain", "Seven-seat electric SUV", "LiDAR-assisted safety"]),
        "v60-polestar": model("V60 Polestar Engineered", "Volvo V60 Polestar Engineered IMG 001.jpg", "The V60 Polestar Engineered - a practical performance wagon with electrified power and sharp control.", { engine: "2.0L Turbo Hybrid", horsepower: "455", transmission: "8-speed automatic", drivetrain: "All-wheel drive", fuelType: "Hybrid" }, ["455 HP hybrid powertrain", "Performance wagon practicality", "Öhlins performance suspension"])
      }
    },
    jaguar: {
      name: "Jaguar",
      tagline: "The art of performance",
      logo: image("Jaguar F-Type P575 IMG 001.jpg"),
      models: {
        "f-type": model("F-Type", "Jaguar F-Type P575 IMG 001.jpg", "The Jaguar F-Type - a sculpted sports car with a charismatic V8 soundtrack and rear-drive poise.", { engine: "5.0L Supercharged V8", horsepower: "575", transmission: "8-speed automatic", drivetrain: "All-wheel drive" }, ["575 HP supercharged V8", "Sculpted sports-car design", "Active performance exhaust"]),
        "f-pace-svr": model("F-Pace SVR", "Jaguar F-Pace SVR IMG 001.jpg", "The Jaguar F-Pace SVR - a performance SUV blending everyday space with unmistakable Jaguar character.", { engine: "5.0L Supercharged V8", horsepower: "542", transmission: "8-speed automatic", drivetrain: "All-wheel drive" }, ["542 HP V8 engine", "Performance SUV handling", "Sport-tuned chassis"]),
        "i-pace": model("I-Pace", "Jaguar I-Pace IMG 001.jpg", "The Jaguar I-Pace - an electric performance SUV with quick response and a distinctive cabin.", { engine: "Dual-Motor Electric Powertrain", horsepower: "394", transmission: "Single-speed automatic", drivetrain: "All-wheel drive", fuelType: "Electric" }, ["394 HP electric powertrain", "Performance electric SUV", "Fast charging capability"])
      }
    }
  };

  Object.entries(additions).forEach(([brandId, brand]) => {
    if (!cars[brandId]) cars[brandId] = brand;
  });
})();
