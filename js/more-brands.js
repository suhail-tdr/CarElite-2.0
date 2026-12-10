// CarElite - additional brand catalog entries
(function addMoreBrands() {
  if (typeof cars === "undefined") return;

  const model = (name, galleryUrls, description, specifications, highlights) => ({
    name,
    image: galleryUrls[0],
    gallery: galleryUrls,
    description,
    specifications,
    highlights
  });

  const additions = {
    lexus: {
      name: "Lexus",
      tagline: "Crafted for exhilarating journeys",
      logo: "https://imgd.aeplcdn.com/1056x594/n/cw/ec/44615/lc-500h-exterior-right-front-three-quarter-12.jpeg",
      models: {
        "lc-500": model("LC 500", ["https://imgd.aeplcdn.com/1056x594/n/cw/ec/44615/lc-500h-exterior-right-front-three-quarter-12.jpeg","https://imgd.aeplcdn.com/1056x594/n/cw/ec/44615/lc-500h-exterior-rear-view-12.jpeg","https://imgd.aeplcdn.com/1056x594/n/cw/ec/44615/lc-500h-exterior-right-side-view-11.jpeg","https://imgd.aeplcdn.com/1056x594/n/cw/ec/44615/lc-500h-interior-dashboard.jpeg"], "The Lexus LC 500 - a dramatic grand tourer combining naturally aspirated V8 character with Japanese craftsmanship.", { engine: "5.0L Naturally Aspirated V8", horsepower: "471", transmission: "10-speed automatic", drivetrain: "Rear-wheel drive" }, ["471 HP V8 engine", "Handcrafted Takumi interior", "Grand touring comfort"]),
        "rx-500h": model("RX 500h", ["https://stimg.cardekho.com/images/carexteriorimages/930x620/Lexus/RX/11360/1769081565510/front-left-side-47.jpg","https://stimg.cardekho.com/images/carexteriorimages/930x620/Lexus/RX/11359/1701686322470/rear-left-view-121.jpg","https://stimg.cardekho.com/images/carexteriorimages/930x620/Lexus/RX/11359/1701686322470/side-view-(left)-90.jpg","https://stimg.cardekho.com/images/carinteriorimages/930x620/Lexus/RX/11359/1701686203815/dashboard-59.jpg"], "The Lexus RX 500h - a refined performance hybrid SUV with confident all-weather capability.", { engine: "2.4L Turbo Hybrid", horsepower: "366", transmission: "6-speed automatic", drivetrain: "All-wheel drive", fuelType: "Hybrid" }, ["366 HP hybrid powertrain", "Luxury SUV comfort", "Direct4 all-wheel drive"]),
        "rz-450e": model("RZ 450e", ["https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/The_frontview_of_Lexus_RZ_450e_PROTOTYPE.jpg/1280px-The_frontview_of_Lexus_RZ_450e_PROTOTYPE.jpg","https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Lexus_RZ_450e_%28prototype%29_rear.jpg/1280px-Lexus_RZ_450e_%28prototype%29_rear.jpg","https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/2024_Lexus_RZ_450e_DIRECT-4_in_Sonic_Copper%2C_front_right%2C_07-14-2024.jpg/1280px-2024_Lexus_RZ_450e_DIRECT-4_in_Sonic_Copper%2C_front_right%2C_07-14-2024.jpg","https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Lexus_RZ_450e%22F_SPORT_Performance%22_%28ZAA-XEBM15-AWDLS%28T%29%29_interior.jpg/1280px-Lexus_RZ_450e%22F_SPORT_Performance%22_%28ZAA-XEBM15-AWDLS%28T%29%29_interior.jpg"], "The Lexus RZ 450e - an electric luxury crossover focused on quiet travel and thoughtful design.", { engine: "Dual-Motor Electric Powertrain", horsepower: "308", transmission: "Single-speed automatic", drivetrain: "All-wheel drive", fuelType: "Electric" }, ["308 HP electric powertrain", "Electric luxury crossover", "Advanced digital cockpit"])
      }
    },
    volvo: {
      name: "Volvo",
      tagline: "Designed around people",
      logo: "https://stimg.cardekho.com/images/carexteriorimages/930x620/Volvo/EX90/9440/1788264444391/front-left-side-47.jpg",
      models: {
        "xc90": model("XC90", ["https://stimg.cardekho.com/images/carexteriorimages/930x620/Volvo/XC90/11977/1779873124180/front-left-side-47.jpg","https://stimg.cardekho.com/images/carexteriorimages/930x620/Volvo/XC90/11977/1779873124180/rear-view-119.jpg","https://stimg.cardekho.com/images/carexteriorimages/930x620/Volvo/XC90/11977/1779873124180/side-view-(left)-90.jpg","https://stimg.cardekho.com/images/carinteriorimages/930x620/Volvo/XC90/11977/1779872878045/dashboard-59.jpg"], "The Volvo XC90 - a spacious Scandinavian SUV built around calm luxury, safety, and family practicality.", { engine: "2.0L Turbo Hybrid", horsepower: "455", transmission: "8-speed automatic", drivetrain: "All-wheel drive", fuelType: "Hybrid" }, ["455 HP hybrid powertrain", "Three-row seating", "Advanced safety systems"]),
        "ex90": model("EX90", ["https://stimg.cardekho.com/images/carexteriorimages/930x620/Volvo/EX90/9440/1788264444391/front-left-side-47.jpg","https://stimg.cardekho.com/images/carexteriorimages/930x620/Volvo/EX90/9440/1788264444391/rear-view-119.jpg","https://stimg.cardekho.com/images/carexteriorimages/930x620/Volvo/EX90/9440/1788264444391/side-view-(left)-90.jpg","https://stimg.cardekho.com/images/carinteriorimages/930x620/Volvo/EX90/9440/1788264278180/dashboard-59.jpg"], "The Volvo EX90 - a fully electric flagship SUV with a quiet cabin and advanced sensing technology.", { engine: "Dual-Motor Electric Powertrain", horsepower: "496", transmission: "Single-speed automatic", drivetrain: "All-wheel drive", fuelType: "Electric" }, ["496 HP electric powertrain", "Seven-seat electric SUV", "LiDAR-assisted safety"]),
        "v60-polestar": model("V60 Polestar Engineered", ["https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Volvo_V60_T6_AWD_wagon_-_Flickr_-_Highway_Patrol_Images_%281%29.jpg/1280px-Volvo_V60_T6_AWD_wagon_-_Flickr_-_Highway_Patrol_Images_%281%29.jpg","https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Volvo_V60_T3_Heck.JPG/1280px-Volvo_V60_T3_Heck.JPG","https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Volvo_V60_D4_Summum_%28Facelift%29_%E2%80%93_Frontansicht%2C_18._August_2013%2C_Hilden.jpg/1280px-Volvo_V60_D4_Summum_%28Facelift%29_%E2%80%93_Frontansicht%2C_18._August_2013%2C_Hilden.jpg","https://upload.wikimedia.org/wikipedia/commons/5/5d/Interior_Front_from_Back_View_-_2015.5_Volvo_V60_T6_R-Design_%2816147681149%29.jpg"], "The V60 Polestar Engineered - a practical performance wagon with electrified power and sharp control.", { engine: "2.0L Turbo Hybrid", horsepower: "455", transmission: "8-speed automatic", drivetrain: "All-wheel drive", fuelType: "Hybrid" }, ["455 HP hybrid powertrain", "Performance wagon practicality", "Öhlins performance suspension"])
      }
    },
    jaguar: {
      name: "Jaguar",
      tagline: "The art of performance",
      logo: "https://imgd.aeplcdn.com/1056x594/n/cw/ec/46994/f-type-exterior-right-front-three-quarter-3.jpeg",
      models: {
        "f-type": model("F-Type", ["https://imgd.aeplcdn.com/1056x594/n/cw/ec/46994/f-type-exterior-right-front-three-quarter-3.jpeg","https://imgd.aeplcdn.com/1056x594/n/cw/ec/46994/jaguar-f-type-rear-view17.jpeg","https://imgd.aeplcdn.com/1056x594/n/cw/ec/46994/jaguar-f-type-left-side-view8.jpeg","https://imgd.aeplcdn.com/1056x594/ec/0E/44/10848/img/l/Jaguar-F-Type-Interior-18596.jpg"], "The Jaguar F-Type - a sculpted sports car with a charismatic V8 soundtrack and rear-drive poise.", { engine: "5.0L Supercharged V8", horsepower: "575", transmission: "8-speed automatic", drivetrain: "All-wheel drive" }, ["575 HP supercharged V8", "Sculpted sports-car design", "Active performance exhaust"]),
        "f-pace-svr": model("F-Pace SVR", ["https://imgd.aeplcdn.com/1056x594/n/cw/ec/56265/f-pace-exterior-right-front-three-quarter-3.jpeg","https://imgd.aeplcdn.com/1056x594/n/cw/ec/56265/f-pace-exterior-rear-view.jpeg","https://imgd.aeplcdn.com/1056x594/n/cw/ec/56265/f-pace-exterior-right-side-view.jpeg","https://imgd.aeplcdn.com/1056x594/n/cw/ec/56265/f-pace-interior-dashboard-switches.jpeg"], "The Jaguar F-Pace SVR - a performance SUV blending everyday space with unmistakable Jaguar character.", { engine: "5.0L Supercharged V8", horsepower: "542", transmission: "8-speed automatic", drivetrain: "All-wheel drive" }, ["542 HP V8 engine", "Performance SUV handling", "Sport-tuned chassis"]),
        "i-pace": model("I-Pace", ["https://stimg.cardekho.com/images/carexteriorimages/930x620/Jaguar/I-Pace/8078/1701247629946/front-left-side-47.jpg","https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/2018_Jaguar_I-Pace_EV400_AWD_Rear.jpg/1280px-2018_Jaguar_I-Pace_EV400_AWD_Rear.jpg","https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/2018_Jaguar_I-Pace_EV400_AWD_Side.jpg/1280px-2018_Jaguar_I-Pace_EV400_AWD_Side.jpg","https://stimg.cardekho.com/images/carinteriorimages/930x620/Jaguar/I-Pace/8078/1675676801647/infotainment-system-main-menu-183.jpg"], "The Jaguar I-Pace - an electric performance SUV with quick response and a distinctive cabin.", { engine: "Dual-Motor Electric Powertrain", horsepower: "394", transmission: "Single-speed automatic", drivetrain: "All-wheel drive", fuelType: "Electric" }, ["394 HP electric powertrain", "Performance electric SUV", "Fast charging capability"])
      }
    }
  };

  Object.entries(additions).forEach(([brandId, brand]) => {
    if (!cars[brandId]) cars[brandId] = brand;
  });
})();
