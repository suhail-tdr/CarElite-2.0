// CarElite — centralized car & brand data
// Each model includes Front, Back, Side, and Interior views in gallery.

const cars = {
  "benz": {
    "name": "Mercedes-Benz",
    "tagline": "Experience luxury and performance with Mercedes-Benz",
    "logo": "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=800",
    "models": {
      "amg-gtr": {
        "name": "AMG GTR",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/AMG-GT/7842/1609141333284/front-left-side-47.jpg?imwidth=890&impolicy=resize",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/AMG-GT/7842/1609141333284/front-left-side-47.jpg?imwidth=890&impolicy=resize",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/AMG-GT/7842/1609144335286/front-view-118.jpg?imwidth=890&impolicy=resize",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/AMG-GT/7842/1609144335286/wheel-42.jpg?imwidth=890&impolicy=resize",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Mercedes-Benz/AMG-GT/7842/1609144417078/dashboard-59.jpg?imwidth=890&impolicy=resize",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/AMG-GT/7842/1609144335286/exterior-image-166.jpg?imwidth=890&impolicy=resize"
        ],
        "description": "The Mercedes-AMG GT — a high-performance sports coupe with V8 power and all-wheel-drive capability.",
        "specifications": {
          "engine": "4.0L V8 Biturbo",
          "horsepower": "576",
          "torque": null,
          "transmission": "9G-TRONIC automatic",
          "drivetrain": "All-wheel Drive",
          "topSpeed": "318 mph",
          "acceleration": "3.8s (0-100 mph (sec))",
          "fuelType": "Gasoline (10 city / 13 highway)",
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "576 HP V8 Engine",
          "4MATIC All-Wheel Drive",
          "MBUX Infotainment System"
        ],
        "keyFeatures": [
          {
            "value": "576",
            "label": "Horsepower"
          },
          {
            "value": "3.8",
            "label": "0-100 mph (sec)"
          },
          {
            "value": "318",
            "label": "Top Speed (mph)"
          }
        ],
        "featuresList": [
          "MBUX Hyperscreen with AI-powered interface",
          "E-ACTIVE BODY CONTROL suspension",
          "Executive Rear Seat Package Plus",
          "Burmester® High-End 4D Surround Sound",
          "Active Ambient Lighting with 64 colors",
          "Mercedes-Benz User Experience (MBUX)"
        ]
      },
      "e-class": {
        "name": "E-Class",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/E-Class/12151/1790577559777/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/E-Class/12151/1790577559777/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/E-Class/12151/1790577559777/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/E-Class/12151/1790577559777/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Mercedes-Benz/E-Class/12151/1790577703502/dashboard-59.jpg"
        ],
        "description": "The Mercedes-Benz E-Class — luxury midsize sedan. Explore the Mercedes-Benz range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.0L Inline-4 Turbo Engine",
          "horsepower": "255",
          "torque": null,
          "transmission": null,
          "drivetrain": "4MATIC® All-Wheel Drive",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "255 HP 2.0L Inline-4 Turbo Engine",
          "4MATIC® All-Wheel Drive",
          "Intelligent Drive Technology"
        ]
      },
      "s-class": {
        "name": "S-Class",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/S-Class/13591/1781510460490/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/S-Class/13591/1781510460490/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/S-Class/13620/1781601128901/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/S-Class/13620/1781601128901/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Mercedes-Benz/S-Class/13591/1781600882882/dashboard-59.jpg"
        ],
        "description": "The Mercedes-Benz S-Class — flagship luxury sedan. Explore the Mercedes-Benz range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.0L Inline-6 Turbo Engine",
          "horsepower": "429",
          "torque": null,
          "transmission": null,
          "drivetrain": "4MATIC® All-Wheel Drive",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "429 HP 3.0L Inline-6 Turbo Engine",
          "4MATIC® All-Wheel Drive",
          "Advanced Driver Assistance Systems"
        ]
      },
      "gle": {
        "name": "GLE",
        "image": "https://imgd.aeplcdn.com/1056x594/n/cw/ec/163317/gle-facelift-exterior-right-front-three-quarter.jpeg",
        "gallery": [
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/163317/gle-facelift-exterior-right-front-three-quarter.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/167117/mercedes-benz-gle-rear-view8.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/167117/mercedes-benz-gle-right-side-view1.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/167117/mercedes-benz-gle-dashboard14.jpeg"
        ],
        "description": "The Mercedes-Benz GLE — luxury midsize SUV. Explore the Mercedes-Benz range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.0L Inline-4 Turbo Engine",
          "horsepower": "255",
          "torque": null,
          "transmission": null,
          "drivetrain": "4MATIC® All-Wheel Drive",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "255 HP 2.0L Inline-4 Turbo Engine",
          "4MATIC® All-Wheel Drive",
          "MBUX Voice Control"
        ]
      },
      "glc": {
        "name": "GLC",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/GLC/9132/1780561369842/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/GLC/9132/1780561369842/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/GLC/9132/1780561369842/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/GLC/9132/1780561369842/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Mercedes-Benz/GLC/9132/1780561012275/dashboard-59.jpg"
        ],
        "description": "The Mercedes-Benz GLC — luxury compact SUV. Explore the Mercedes-Benz range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.0L Inline-4 Turbo Engine",
          "horsepower": "255",
          "torque": null,
          "transmission": null,
          "drivetrain": "4MATIC® All-Wheel Drive",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "255 HP 2.0L Inline-4 Turbo Engine",
          "4MATIC® All-Wheel Drive",
          "Panoramic Sunroof"
        ]
      },
      "maybach-s-class": {
        "name": "Maybach S-Class",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/Maybach-S-Class/14007/1791270697207/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/Maybach-S-Class/14007/1791270697207/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/Maybach-S-Class/14007/1791270697207/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/Maybach-S-Class/14007/1791270697207/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Mercedes-Benz/Maybach-S-Class/14007/1791270748322/dashboard-59.jpg"
        ],
        "description": "The Mercedes-Benz Maybach S-Class — the ultimate luxury sedan with unparalleled comfort. Explore the Mercedes-Benz range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "4.0L V8 Biturbo Engine",
          "horsepower": "621",
          "torque": null,
          "transmission": null,
          "drivetrain": "4MATIC all-wheel drive system",
          "topSpeed": null,
          "acceleration": "0-60 mph in 4.4 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "621 HP 4.0L V8 Biturbo Engine",
          "0-60 mph in 4.4 seconds",
          "4MATIC all-wheel drive system"
        ]
      }
    }
  },
  "bmw": {
    "name": "BMW",
    "tagline": "Experience the performance and luxury of BMW",
    "logo": "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800",
    "models": {
      "m5": {
        "name": "M5",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/M5/11821/1762779160108/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/M5/11821/1762779160108/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/M5-2025/11821/1719462197562/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/M5-2025/11821/1719462197562/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/BMW/M5-2025/11821/1719462136792/dashboard-59.jpg"
        ],
        "description": "The BMW M5 — the ultimate sports sedan with thrilling performance. Explore the BMW range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "4.4L BMW M TwinPower Turbo V8 Engine",
          "horsepower": "600",
          "torque": null,
          "transmission": null,
          "drivetrain": "M xDrive all-wheel drive system",
          "topSpeed": null,
          "acceleration": "0-60 mph in 3.2 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "600 HP 4.4L BMW M TwinPower Turbo V8 Engine",
          "0-60 mph in 3.2 seconds",
          "M xDrive all-wheel drive system"
        ]
      },
      "m3": {
        "name": "M3",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/M3/8048/1601034227530/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/M3/8048/1601034227530/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/M3/8048/1601093599918/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/M3/8048/1601093599918/side-view-(left)-90.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/BMW_E92_M3_Coup%C3%A9_Interior.JPG/1280px-BMW_E92_M3_Coup%C3%A9_Interior.JPG"
        ],
        "description": "The BMW M3 — high-performance sports sedan. Explore the BMW range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "Inline 6 Engine",
          "horsepower": "473",
          "torque": null,
          "transmission": null,
          "drivetrain": "M xDrive All-Wheel Drive",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "473 HP Inline 6 Engine",
          "M xDrive All-Wheel Drive",
          "M Carbon Exterior Package"
        ]
      },
      "x5": {
        "name": "X5",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/X5/10452/1762779994999/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/X5/10452/1762779994999/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/X5/10490/1689853299825/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/X5/10490/1689853299825/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/BMW/X5/10452/1796816784003/dashboard-59.jpg"
        ],
        "description": "The BMW X5 — luxury midsize SUV. Explore the BMW range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "TwinPower Turbo Engine",
          "horsepower": "335",
          "torque": null,
          "transmission": null,
          "drivetrain": "xDrive All-Wheel Drive",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "335 HP TwinPower Turbo Engine",
          "xDrive All-Wheel Drive",
          "Panoramic Sky Lounge LED Roof"
        ]
      },
      "z4": {
        "name": "Z4",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/Z4/10183/1762780966159/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/Z4/10183/1762780966159/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/Z4/10183/1685003672330/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/Z4/10183/1685003672330/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/BMW/Z4/10183/1685088248883/dashboard-59.jpg"
        ],
        "description": "The BMW Z4 — dynamic roadster with sporty design. Explore the BMW range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "Inline 6 Engine",
          "horsepower": "382",
          "torque": null,
          "transmission": null,
          "drivetrain": "Rear-Wheel Drive",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "382 HP Inline 6 Engine",
          "Rear-Wheel Drive",
          "Adaptive M Suspension"
        ]
      },
      "7-series": {
        "name": "7 Series",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/7-Series/13766/1796792488693/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/7-Series/13766/1796792488693/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/7-Series/13766/1796791415061/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/7-Series/13766/1796791415061/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/BMW/7-Series/13766/1796791547353/dashboard-59.jpg"
        ],
        "description": "The BMW 7 Series — luxury sedan with cutting-edge technology. Explore the BMW range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "TwinPower Turbo Engine",
          "horsepower": "335",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "335 HP TwinPower Turbo Engine",
          "Executive Lounge Seating",
          "Gesture Control Technology"
        ]
      },
      "x3": {
        "name": "X3",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/X3/11819/1784195468096/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/X3/11819/1784195468096/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/X3/11819/1777024426061/rear-left-view-121.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/X3/11819/1784195468096/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/BMW/X3/11819/1777024361633/dashboard-59.jpg"
        ],
        "description": "The BMW X3 — versatile compact SUV. Explore the BMW range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "TwinPower Turbo Engine",
          "horsepower": "248",
          "torque": null,
          "transmission": null,
          "drivetrain": "Intelligent All-Wheel Drive",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "248 HP TwinPower Turbo Engine",
          "Intelligent All-Wheel Drive",
          "BMW iDrive 7.0 System"
        ]
      }
    }
  },
  "audi": {
    "name": "Audi",
    "tagline": "Discover the elegance and performance of Audi",
    "logo": "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800",
    "models": {
      "r8": {
        "name": "R8",
        "image": "https://imgd.aeplcdn.com/1056x594/cw/ec/23939/Audi-R8-Right-Front-Three-Quarter-75684.jpg",
        "gallery": [
          "https://imgd.aeplcdn.com/1056x594/cw/ec/23939/Audi-R8-Right-Front-Three-Quarter-75684.jpg",
          "https://imgd.aeplcdn.com/1056x594/cw/ec/23939/Audi-R8-Rear-view-75544.jpg",
          "https://imgd.aeplcdn.com/1056x594/cw/ec/23939/Audi-R8-Left-Side-View-75590.jpg",
          "https://imgd.aeplcdn.com/1056x594/cw/ec/23939/Audi-R8-Interior-75566.jpg"
        ],
        "description": "The Audi R8 — high-performance supercar. Explore the Audi range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "5.2L V10 Engine",
          "horsepower": "562",
          "torque": null,
          "transmission": null,
          "drivetrain": "quattro® All-Wheel Drive",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "562 HP 5.2L V10 Engine",
          "quattro® All-Wheel Drive",
          "Dynamic steering and handling"
        ]
      },
      "q5": {
        "name": "Q5",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/Q5/10556/1757140951323/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/Q5/10556/1757140951323/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/Q5/10556/1689594416925/rear-left-view-121.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/Q5/10556/1689594416925/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Audi/Q5/10556/1689594301343/dashboard-59.jpg"
        ],
        "description": "The Audi Q5 — luxury compact SUV. Explore the Audi range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.0L TFSI Engine",
          "horsepower": "261",
          "torque": null,
          "transmission": null,
          "drivetrain": "quattro® All-Wheel Drive",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "261 HP 2.0L TFSI Engine",
          "quattro® All-Wheel Drive",
          "Adaptive Cruise Control"
        ]
      },
      "a6": {
        "name": "A6",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/A6/10551/1757140056684/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/A6/10551/1757140056684/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/A6/10552/1700631019657/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/A6/10552/1700631019657/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Audi/A6/10552/1700630964086/dashboard-59.jpg"
        ],
        "description": "The Audi A6 — luxury midsize sedan. Explore the Audi range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.0L V6 Engine",
          "horsepower": "335",
          "torque": null,
          "transmission": null,
          "drivetrain": "quattro® All-Wheel Drive",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "335 HP 3.0L V6 Engine",
          "quattro® All-Wheel Drive",
          "12.3-inch Virtual Cockpit Plus"
        ]
      },
      "q7": {
        "name": "Q7",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/Q7/12198/1768206503532/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/Q7/12198/1768206503532/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/Q7/12198/1768206503532/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/Q7/12198/1768206503532/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Audi/Q7/12198/1768206771755/dashboard-59.jpg"
        ],
        "description": "The Audi Q7 — luxury three-row SUV. Explore the Audi range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.0L V6 Engine",
          "horsepower": "335",
          "torque": null,
          "transmission": null,
          "drivetrain": "quattro® All-Wheel Drive",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": "7 passengers",
          "dimensions": null
        },
        "highlights": [
          "335 HP 3.0L V6 Engine",
          "quattro® All-Wheel Drive",
          "Three-row seating for up to 7"
        ]
      },
      "a8": {
        "name": "A8",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/Audi-A8-2019/6722/1544785682176/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/Audi-A8-2019/6722/1544785682176/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/Audi-A8-2019/6722/1544780383215/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/Audi-A8-2019/6722/1544780383215/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Audi/Audi-A8-2019/6722/1544780260490/dashboard-59.jpg"
        ],
        "description": "The Audi A8 — flagship luxury sedan. Explore the Audi range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.0L V6 Engine",
          "horsepower": "335",
          "torque": null,
          "transmission": null,
          "drivetrain": "quattro® All-Wheel Drive",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "335 HP 3.0L V6 Engine",
          "quattro® All-Wheel Drive",
          "Advanced driver assistance systems"
        ]
      },
      "tt": {
        "name": "TT",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/Audi-TT-2019/6515/1565674044206/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/Audi-TT-2019/6515/1565674044206/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Audi/Audi-TT-2019/6515/rear-left-view-121.jpg",
          "https://upload.wikimedia.org/wikipedia/commons/8/8d/Audi_TT_Seitenansicht_%282007-05-06%29_kl.JPG",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Audi/Audi-TT-2019/6515/dashboard-59.jpg"
        ],
        "description": "The Audi TT — the iconic sports coupe with dynamic handling. Explore the Audi range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.0L TFSI Inline-4 Engine",
          "horsepower": "228",
          "torque": null,
          "transmission": "7-speed S tronic dual-clutch transmission",
          "drivetrain": "Quattro all-wheel drive system",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "228 HP 2.0L TFSI Inline-4 Engine",
          "Quattro all-wheel drive system",
          "7-speed S tronic dual-clutch transmission"
        ]
      }
    }
  },
  "porsche": {
    "name": "Porsche",
    "tagline": "Experience the thrill of driving with Porsche",
    "logo": "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800",
    "models": {
      "911": {
        "name": "911",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/911/11757/1762933836560/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/911/11757/1762933836560/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/911/11757/1762933836560/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/911/11757/1762933836560/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Porsche/911/11757/1762933909751/dashboard-59.jpg"
        ],
        "description": "The Porsche 911 — iconic sports car. Explore the Porsche range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.0L Twin-Turbo Flat-6 Engine",
          "horsepower": "379",
          "torque": null,
          "transmission": null,
          "drivetrain": "Rear-Wheel Drive",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "379 HP 3.0L Twin-Turbo Flat-6 Engine",
          "Rear-Wheel Drive",
          "Porsche Active Suspension Management"
        ]
      },
      "cayenne": {
        "name": "Cayenne",
        "image": "https://imgd.aeplcdn.com/1056x594/n/cw/ec/32951/cayenne-exterior-right-front-three-quarter.jpeg",
        "gallery": [
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/32951/cayenne-exterior-right-front-three-quarter.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/32951/cayenne-exterior-rear-view.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/32951/cayenne-exterior-right-side-view.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/32951/cayenne-interior-dashboard.jpeg"
        ],
        "description": "The Porsche Cayenne — luxury SUV with sports car performance. Explore the Porsche range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.0L V6 Engine",
          "horsepower": "335",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "335 HP 3.0L V6 Engine",
          "Porsche Traction Management",
          "Adaptive Air Suspension"
        ]
      },
      "macan": {
        "name": "Macan",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/Macan/10973/1769058316029/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/Macan/10973/1769058316029/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/Macan/10973/1752478013186/rear-left-view-121.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/Macan/10973/1752478013186/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Porsche/Macan/10973/1752478173856/dashboard-59.jpg"
        ],
        "description": "The Porsche Macan — compact luxury SUV. Explore the Porsche range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.0L Turbocharged Inline-4 Engine",
          "horsepower": "265",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "265 HP 2.0L Turbocharged Inline-4 Engine",
          "Porsche Traction Management",
          "Sport Chrono Package"
        ]
      },
      "taycan": {
        "name": "Taycan",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/Taycan/11515/1769058931913/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/Taycan/11515/1769058931913/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/Taycan-2024/11515/1707404051019/rear-left-view-121.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/Taycan-2024/11515/1707404051019/side-view-(right)-38.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Porsche/Taycan-2024/11515/1707403991158/dashboard-59.jpg"
        ],
        "description": "The Porsche Taycan — all-electric sports sedan. Explore the Porsche range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": null,
          "horsepower": "750",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": null,
          "fuelType": "Electric",
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "Up to 750 HP with Turbo S",
          "0-60 mph in as little as 2.4 seconds",
          "800-volt architecture for fast charging"
        ]
      },
      "718-spyder-rs": {
        "name": "718 Spyder RS",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Porsche_718_RSK_Spyder_%287616238312%29.jpg/1280px-Porsche_718_RSK_Spyder_%287616238312%29.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Porsche_718_RSK_Spyder_%287616238312%29.jpg/1280px-Porsche_718_RSK_Spyder_%287616238312%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Manthey_Porsche_GT4_RS%2C_EMS_23%2C_Essen_%28P1160647-RR%29.jpg/1280px-Manthey_Porsche_GT4_RS%2C_EMS_23%2C_Essen_%28P1160647-RR%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Porsche_718RSK_Spyder%2C_front_right%2C_Stratford.jpg/1280px-Porsche_718RSK_Spyder%2C_front_right%2C_Stratford.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Porsche_718_Boxster_Spyder_Interior_01.jpg/1280px-Porsche_718_Boxster_Spyder_Interior_01.jpg"
        ],
        "description": "The Porsche 718 Spyder RS — the pinnacle of open-top, mid-engine driving.. Explore the Porsche range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": null,
          "horsepower": null,
          "torque": null,
          "transmission": "Short-ratio seven-speed PDK transmission",
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "4.0L six-cylinder boxer engine",
          "Short-ratio seven-speed PDK transmission",
          "Optimized chassis for driving pleasure"
        ]
      },
      "911-gt3-rs": {
        "name": "911 GT3 RS",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/911/11757/1762933836560/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/911/11757/1762933836560/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/911/11757/1762933836560/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/911/11757/1762933836560/side-view-(left)-90.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/2016_Porsche_911_GT3_RS_S-A_4.0_Interior.jpg/1280px-2016_Porsche_911_GT3_RS_S-A_4.0_Interior.jpg"
        ],
        "description": "The Porsche 911 GT3 RS — track-focused performance car. Explore the Porsche range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "4.0L Flat-6 Engine",
          "horsepower": "502",
          "torque": null,
          "transmission": null,
          "drivetrain": "Rear-Wheel Drive",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "502 HP 4.0L Flat-6 Engine",
          "Rear-Wheel Drive",
          "Active rear-wheel steering"
        ]
      }
    }
  },
  "ferrari": {
    "name": "Ferrari",
    "tagline": "Experience the passion and performance of Ferrari",
    "logo": "https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&q=80&w=800",
    "models": {
      "roma": {
        "name": "Roma",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/Roma/7857/1770881485363/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/Roma/7857/1770881485363/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/Roma/7857/1591680935117/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/Roma/7857/1591680935117/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Ferrari/Roma/7857/1591681134569/dashboard-59.jpg"
        ],
        "description": "The Ferrari Roma — elegant and powerful grand tourer. Explore the Ferrari range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.9L V8 Twin-Turbo Engine",
          "horsepower": "612",
          "torque": null,
          "transmission": "8-speed dual-clutch transmission",
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 3.4 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "612 HP 3.9L V8 Twin-Turbo Engine",
          "0-60 mph in 3.4 seconds",
          "8-speed dual-clutch transmission"
        ]
      },
      "f8-tributo": {
        "name": "F8 Tributo",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/F8-Tributo/7945/1769146100207/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/F8-Tributo/7945/1769146100207/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/F8-Tributo/7945/1598599471404/rear-view-119.jpg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/49376/f8-tributo-exterior-left-side-view.jpeg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Ferrari/F8-Tributo/7945/1598599621538/dashboard-59.jpg"
        ],
        "description": "The Ferrari F8 Tributo — ultimate mid-engine sports car. Explore the Ferrari range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.9L V8 Twin-Turbo Engine",
          "horsepower": "710",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 2.9 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "710 HP 3.9L V8 Twin-Turbo Engine",
          "0-60 mph in 2.9 seconds",
          "Advanced aerodynamics"
        ]
      },
      "488-gtb": {
        "name": "488 GTB",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/296-GTB/9306/1769145863621/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/296-GTB/9306/1769145863621/front-left-side-47.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/2017_Ferrari_488_GTB_Automatic_3.9_Rear.jpg/1280px-2017_Ferrari_488_GTB_Automatic_3.9_Rear.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/No.50_Ferrari_488_GT3_at_SUZUKA_1000km_THE_FINAL_%289%29.jpg/1280px-No.50_Ferrari_488_GT3_at_SUZUKA_1000km_THE_FINAL_%289%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Ferrari_488_3.9_Pista_Spider_interior.jpg/1280px-Ferrari_488_3.9_Pista_Spider_interior.jpg"
        ],
        "description": "The Ferrari 488 GTB — high-performance sports car. Explore the Ferrari range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.9L V8 Twin-Turbo Engine",
          "horsepower": "661",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 3.0 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "661 HP 3.9L V8 Twin-Turbo Engine",
          "0-60 mph in 3.0 seconds",
          "Innovative aerodynamics"
        ]
      },
      "portofino": {
        "name": "Portofino",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/Ferrari-Portofino/6172/1550828910903/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/Ferrari-Portofino/6172/1550828910903/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/Ferrari-Portofino/6172/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/Ferrari-Portofino/6172/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Ferrari/Ferrari-Portofino/6172/dashboard-59.jpg"
        ],
        "description": "The Ferrari Portofino — convertible grand tourer with style. Explore the Ferrari range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.9L V8 Twin-Turbo Engine",
          "horsepower": "592",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 3.5 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "592 HP 3.9L V8 Twin-Turbo Engine",
          "0-60 mph in 3.5 seconds",
          "Retractable hardtop"
        ]
      },
      "812-superfast": {
        "name": "812 Superfast",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/812/7859/1769145956628/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/812/7859/1769145956628/front-left-side-47.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/2018_Ferrari_812_Superfast_6.5_Rear.jpg/1280px-2018_Ferrari_812_Superfast_6.5_Rear.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/2018_Ferrari_812_Superfast%2C_front_right%2C_at_Greenwich.jpg/1280px-2018_Ferrari_812_Superfast%2C_front_right%2C_at_Greenwich.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/2018_Ferrari_812_Superfast_6.5_Interior.jpg/1280px-2018_Ferrari_812_Superfast_6.5_Interior.jpg"
        ],
        "description": "The Ferrari 812 Superfast — powerful front-engine sports car. Explore the Ferrari range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "6.5L V12 Engine",
          "horsepower": "789",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 2.9 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "789 HP 6.5L V12 Engine",
          "0-60 mph in 2.9 seconds",
          "Rear-wheel steering"
        ]
      },
      "sf90-stradale": {
        "name": "SF90 Stradale",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/SF90-Stradale/7858/1769146314549/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/SF90-Stradale/7858/1769146314549/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/SF90-Stradale/7858/1591681679806/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/SF90-Stradale/7858/1591681679806/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Ferrari/SF90-Stradale/7858/1591681589613/dashboard-59.jpg"
        ],
        "description": "The Ferrari SF90 Stradale — hybrid supercar with cutting-edge technology. Explore the Ferrari range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "4.0L V8 Twin-Turbo Engine",
          "horsepower": "986",
          "torque": null,
          "transmission": null,
          "drivetrain": "All-wheel drive with electric motors",
          "topSpeed": null,
          "acceleration": "0-60 mph in 2.5 seconds",
          "fuelType": "Hybrid",
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "986 HP 4.0L V8 Twin-Turbo Engine",
          "0-60 mph in 2.5 seconds",
          "All-wheel drive with electric motors"
        ]
      }
    }
  },
  "lamborghini": {
    "name": "Lamborghini",
    "tagline": "Experience the thrill of driving a Lamborghini",
    "logo": "https://hips.hearstapps.com/hmg-prod/images/2024-lamborghini-huracan-sc10-655b867cae53a.jpeg?crop=0.563xw:1.00xh;0.284xw,0&resize=360:*",
    "models": {
      "aventador": {
        "name": "Aventador",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lamborghini/Aventador/9170/1676530772968/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lamborghini/Aventador/9170/1676530772968/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lamborghini/Aventador/9170/1676530772968/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lamborghini/Aventador/9170/1676530772968/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Lamborghini/Aventador/9170/1676530668308/steering-wheel-54.jpg"
        ],
        "description": "The Lamborghini Aventador — iconic supercar with breathtaking performance. Explore the Lamborghini range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "6.5L V12 Engine",
          "horsepower": "730",
          "torque": null,
          "transmission": null,
          "drivetrain": "All-wheel drive",
          "topSpeed": null,
          "acceleration": "0-60 mph in 2.9 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "730 HP 6.5L V12 Engine",
          "0-60 mph in 2.9 seconds",
          "All-wheel drive"
        ]
      },
      "hurac-n": {
        "name": "Huracán",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lamborghini/Huracan-EVO/10643/1769680298561/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lamborghini/Huracan-EVO/10643/1769680298561/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lamborghini/Huracan-EVO/10643/1690010999692/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lamborghini/Huracan-EVO/10643/1690010999692/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Lamborghini/Huracan-EVO/10643/1690010950865/dashboard-59.jpg"
        ],
        "description": "The Lamborghini Huracán — dynamic and agile supercar. Explore the Lamborghini range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "5.2L V10 Engine",
          "horsepower": "610",
          "torque": null,
          "transmission": null,
          "drivetrain": "Rear-wheel drive or all-wheel drive options",
          "topSpeed": null,
          "acceleration": "0-60 mph in 3.2 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "610 HP 5.2L V10 Engine",
          "0-60 mph in 3.2 seconds",
          "Rear-wheel drive or all-wheel drive options"
        ]
      },
      "urus": {
        "name": "Urus",
        "image": "https://imgd.aeplcdn.com/1056x594/n/cw/ec/53859/urus-performante-exterior-right-front-three-quarter-4.jpeg",
        "gallery": [
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/53859/urus-performante-exterior-right-front-three-quarter-4.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/53859/urus-performante-exterior-rear-view.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/53859/urus-performante-exterior-right-side-view.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/138311/lamborghini-urus-performante-dashboard45.jpeg"
        ],
        "description": "The Lamborghini Urus — luxury SUV with supercar performance. Explore the Lamborghini range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "4.0L V8 Twin-Turbo Engine",
          "horsepower": "641",
          "torque": null,
          "transmission": null,
          "drivetrain": "All-wheel drive",
          "topSpeed": null,
          "acceleration": "0-60 mph in 3.2 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "641 HP 4.0L V8 Twin-Turbo Engine",
          "0-60 mph in 3.2 seconds",
          "All-wheel drive"
        ]
      },
      "si-n": {
        "name": "Sián",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Lamborghini_Sian_at_IAA_2019_IMG_0325.jpg/1280px-Lamborghini_Sian_at_IAA_2019_IMG_0325.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Lamborghini_Sian_at_IAA_2019_IMG_0325.jpg/1280px-Lamborghini_Sian_at_IAA_2019_IMG_0325.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Rear_of_Lamborghini_Sian_2022_FKP_37.jpg/1280px-Rear_of_Lamborghini_Sian_2022_FKP_37.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Lamborghini_Sian_at_IAA_2019_IMG_0332.jpg/1280px-Lamborghini_Sian_at_IAA_2019_IMG_0332.jpg",
          "https://www.topgear.com/sites/default/files/cars-car/image/2021/02/_k4a5906.jpg?w=1280&h=720"
        ],
        "description": "The Lamborghini Sián — hybrid supercar with cutting-edge technology. Explore the Lamborghini range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "6.5L V12 Engine",
          "horsepower": "819",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 2.8 seconds",
          "fuelType": "Hybrid",
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "819 HP 6.5L V12 Engine with electric motor",
          "0-60 mph in 2.8 seconds",
          "Limited production"
        ]
      },
      "countach": {
        "name": "Countach",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Lamborghini_Countach_25th_Anniversary_2.JPG/1280px-Lamborghini_Countach_25th_Anniversary_2.JPG",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Lamborghini_Countach_25th_Anniversary_2.JPG/1280px-Lamborghini_Countach_25th_Anniversary_2.JPG",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Lamborghini_Countach_Heck_Audi_Museum_2003.jpg/1280px-Lamborghini_Countach_Heck_Audi_Museum_2003.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Lamborghini_Countach_-_Flickr_-_Alexandre_Pr%C3%A9vot_%288%29.jpg/1280px-Lamborghini_Countach_-_Flickr_-_Alexandre_Pr%C3%A9vot_%288%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Lamborghini_Countach_interior.jpg/1280px-Lamborghini_Countach_interior.jpg"
        ],
        "description": "The Lamborghini Countach — revival of the legendary supercar. Explore the Lamborghini range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "6.5L V12 Engine",
          "horsepower": "802",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 2.8 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "802 HP 6.5L V12 Engine",
          "0-60 mph in 2.8 seconds",
          "Iconic scissor doors"
        ]
      },
      "espada": {
        "name": "Espada",
        "image": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Lamborghini_Espada.JPG",
        "gallery": [
          "https://upload.wikimedia.org/wikipedia/commons/1/1e/Lamborghini_Espada.JPG",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Lamborghini_Espada-Prototyp_Heck.jpg/1280px-Lamborghini_Espada-Prototyp_Heck.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Lambo_Espada_%284889425829%29.jpg/1280px-Lambo_Espada_%284889425829%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Lamborghini_Espada_interior.jpg/1280px-Lamborghini_Espada_interior.jpg"
        ],
        "description": "The Lamborghini Espada — luxury grand tourer with a unique design. Explore the Lamborghini range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "4.0L V12 Engine",
          "horsepower": "325",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 6.8 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "325 HP 4.0L V12 Engine",
          "0-60 mph in 6.8 seconds",
          "Spacious interior for four passengers"
        ]
      }
    }
  },
  "rolls-royce": {
    "name": "Rolls-Royce",
    "tagline": "Experience the pinnacle of luxury with Rolls-Royce",
    "logo": "https://i.pinimg.com/originals/96/1d/32/961d32641387e5f33fedbbf542b05cd4.jpg",
    "models": {
      "phantom": {
        "name": "Phantom",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Phantom/7783/1769073068483/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Phantom/7783/1769073068483/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Rolls-Royce-Phantom/7784/1587205684825/rear-left-view-121.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Rolls-Royce-Phantom/7784/1587205684825/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Rolls-Royce/Phantom/7784/1750227751370/interior-image-210.jpg"
        ],
        "description": "The Rolls-Royce Phantom — the ultimate luxury sedan. Explore the Rolls-Royce range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "6.75L V12 Engine",
          "horsepower": "563",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "563 HP 6.75L V12 Engine",
          "Bespoke interior craftsmanship",
          "Advanced technology and comfort features"
        ]
      },
      "ghost": {
        "name": "Ghost",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Ghost/8051/1601280317407/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Ghost/8051/1601280317407/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Ghost/8051/1601276796741/rear-view-119.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/2018_Rolls-Royce_Ghost_II_EWB_in_English_White%2C_front_right.jpg/1280px-2018_Rolls-Royce_Ghost_II_EWB_in_English_White%2C_front_right.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Rolls-Royce/Ghost/8051/1601276934697/dashboard-59.jpg"
        ],
        "description": "The Rolls-Royce Ghost — unmatched luxury and performance. Explore the Rolls-Royce range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "6.75L V12 Engine",
          "horsepower": "563",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "563 HP 6.75L V12 Engine",
          "Effortless power and refinement",
          "Bespoke audio and interior options"
        ]
      },
      "wraith": {
        "name": "Wraith",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Rolls-Royce-Wraith/6398/1595835409056/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Rolls-Royce-Wraith/6398/1595835409056/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Rolls-Royce-Wraith/6398/1595835409056/rear-left-view-121.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Rolls-Royce-Wraith/6398/1595835409056/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Rolls-Royce/Rolls-Royce-Wraith/6398/1595835473822/dashboard-59.jpg"
        ],
        "description": "The Rolls-Royce Wraith — luxury grand tourer with a sporty edge. Explore the Rolls-Royce range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "6.6L V12 Engine",
          "horsepower": "624",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 4.4 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "624 HP 6.6L V12 Engine",
          "0-60 mph in 4.4 seconds",
          "Iconic fastback silhouette"
        ]
      },
      "dawn": {
        "name": "Dawn",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Rolls-Royce-Dawn/4289/1556525892112/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Rolls-Royce-Dawn/4289/1556525892112/front-left-side-47.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/2016-03-01_Geneva_Motor_Show_0921.JPG/1280px-2016-03-01_Geneva_Motor_Show_0921.JPG",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Rolls-Royce-Dawn/4289/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Rolls-Royce/Rolls-Royce-Dawn/4289/dashboard-59.jpg"
        ],
        "description": "The Rolls-Royce Dawn — elegant convertible with a luxurious feel. Explore the Rolls-Royce range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "6.6L V12 Engine",
          "horsepower": "563",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 4.3 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "563 HP 6.6L V12 Engine",
          "0-60 mph in 4.3 seconds",
          "Soft-top convertible with quiet cabin"
        ]
      },
      "cullinan": {
        "name": "Cullinan",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Cullinan/12111/1769072813162/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Cullinan/12111/1769072813162/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Cullinan/12111/1727511962735/rear-left-view-121.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/2024_Rolls-Royce_Cullinan_V12_-_6749cc_6.75_%28571PS%29_Petrol_-_Salamanca_Blue_-_01-2025%2C_Side.jpg/1280px-2024_Rolls-Royce_Cullinan_V12_-_6749cc_6.75_%28571PS%29_Petrol_-_Salamanca_Blue_-_01-2025%2C_Side.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Rolls-Royce/Cullinan/12111/1727512015044/dashboard-59.jpg"
        ],
        "description": "The Rolls-Royce Cullinan — the luxury SUV redefined. Explore the Rolls-Royce range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "6.75L V12 Engine",
          "horsepower": "563",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "563 HP 6.75L V12 Engine",
          "All-terrain capability",
          "Bespoke interior with spacious seating"
        ]
      },
      "sweptail": {
        "name": "Sweptail",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Rolls-Royce_Sweptail_front.jpg/1280px-Rolls-Royce_Sweptail_front.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Rolls-Royce_Sweptail_front.jpg/1280px-Rolls-Royce_Sweptail_front.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Rolls-Royce_Sweptail_right_side.jpg/1280px-Rolls-Royce_Sweptail_right_side.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Rolls_Royce_Sweptail_rear.jpg/1280px-Rolls_Royce_Sweptail_rear.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Rolls-Royce_Sweptail_interior.jpg/1280px-Rolls-Royce_Sweptail_interior.jpg"
        ],
        "description": "The Rolls-Royce Sweptail — a unique masterpiece of bespoke craftsmanship. Explore the Rolls-Royce range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": null,
          "horsepower": null,
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "Custom-built luxury vehicle",
          "Inspired by classic and modern design elements",
          "Tailored interior to the owner's specifications"
        ]
      }
    }
  },
  "bentley": {
    "name": "Bentley",
    "tagline": "Experience the luxury and performance of Bentley",
    "logo": "https://t4.ftcdn.net/jpg/03/42/77/05/360_F_342770557_aR8Qy0KBIgTJZ0SjLSVxM7JK9WYNThru.jpg",
    "models": {
      "continental-gt": {
        "name": "Continental GT",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bentley/Continental/10465/1781091774720/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bentley/Continental/10465/1781091774720/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bentley/Continental/10465/1781091774720/rear-left-view-121.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Bentley_Continental_GT_Mulliner_000_since_2003_2006_sideright_2010-02-21_A.jpg/1280px-Bentley_Continental_GT_Mulliner_000_since_2003_2006_sideright_2010-02-21_A.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Bentley/Continental/10465/1781091688784/dashboard-59.jpg"
        ],
        "description": "The Bentley Continental GT — luxury grand tourer with stunning performance. Explore the Bentley range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "4.0L V8 Engine",
          "horsepower": "542",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 3.9 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "542 HP 4.0L V8 Engine",
          "0-60 mph in 3.9 seconds",
          "Bespoke interior craftsmanship"
        ]
      },
      "flying-spur": {
        "name": "Flying Spur",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bentley/Flying-Spur/11205/1769061207122/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bentley/Flying-Spur/11205/1769061207122/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bentley/Flying-Spur/11205/1695731373293/rear-right-side-48.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Bentley_Flying_Spur_Macau_front_view_%28June_9%2C_2025%29.jpg/1280px-Bentley_Flying_Spur_Macau_front_view_%28June_9%2C_2025%29.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Bentley/Flying-Spur/11205/1695731318763/steering-wheel-54.jpg"
        ],
        "description": "The Bentley Flying Spur — luxury sedan with exceptional performance. Explore the Bentley range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "4.0L V8 Engine",
          "horsepower": "542",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 4.0 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "542 HP 4.0L V8 Engine",
          "0-60 mph in 4.0 seconds",
          "Advanced technology and comfort features"
        ]
      },
      "bentayga": {
        "name": "Bentayga",
        "image": "https://imgd.aeplcdn.com/1056x594/n/cw/ec/55335/bentayga-exterior-right-front-three-quarter-3.jpeg",
        "gallery": [
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/55335/bentayga-exterior-right-front-three-quarter-3.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/204256/bentayga-exterior-right-rear-three-quarter.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/55335/bentayga-exterior-right-side-view-3.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/168945/bentley-bentayga-dashboard16.jpeg"
        ],
        "description": "The Bentley Bentayga — luxury SUV with unparalleled performance. Explore the Bentley range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "4.0L V8 Engine",
          "horsepower": "542",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 4.4 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "542 HP 4.0L V8 Engine",
          "0-60 mph in 4.4 seconds",
          "Bespoke interior and advanced technology"
        ]
      },
      "mulsanne": {
        "name": "Mulsanne",
        "image": "https://imgd.aeplcdn.com/1056x594/ec/56/16/9776/img/m/Bentley-Mulsanne-Right-Front-Three-Quarter-52652_ol.jpg",
        "gallery": [
          "https://imgd.aeplcdn.com/1056x594/ec/56/16/9776/img/m/Bentley-Mulsanne-Right-Front-Three-Quarter-52652_ol.jpg",
          "https://imgd.aeplcdn.com/1056x594/cw/ec/9776/Bentley-Mulsanne-Rear-view-158597.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Bentley_Mulsanne_%E2%80%93_Seitenansicht%2C_10._August_2011%2C_D%C3%BCsseldorf.jpg/1280px-Bentley_Mulsanne_%E2%80%93_Seitenansicht%2C_10._August_2011%2C_D%C3%BCsseldorf.jpg",
          "https://imgd.aeplcdn.com/1056x594/cw/ec/9776/Bentley-Mulsanne-Interior-158605.jpg"
        ],
        "description": "The Bentley Mulsanne — the pinnacle of luxury and craftsmanship. Explore the Bentley range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "6.75L V8 Engine",
          "horsepower": "505",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 5.1 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "505 HP 6.75L V8 Engine",
          "0-60 mph in 5.1 seconds",
          "Handcrafted interior with exquisite materials"
        ]
      },
      "continental-gt-speed": {
        "name": "Continental GT Speed",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bentley/Continental/10465/1781091774720/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bentley/Continental/10465/1781091774720/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bentley/Continental/10465/1781091774720/rear-left-view-121.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Bentley_Continental_GT_Speed.JPG/1280px-Bentley_Continental_GT_Speed.JPG",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Bentley/Continental/10465/1781091688784/dashboard-59.jpg"
        ],
        "description": "The Bentley Continental GT Speed — the ultimate performance grand tourer. Explore the Bentley range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "6.0L W12 Engine",
          "horsepower": "650",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 3.5 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "650 HP 6.0L W12 Engine",
          "0-60 mph in 3.5 seconds",
          "Enhanced aerodynamics and handling"
        ]
      },
      "bentayga-speed": {
        "name": "Bentayga Speed",
        "image": "https://imgd.aeplcdn.com/1056x594/n/cw/ec/55335/bentayga-exterior-right-front-three-quarter-3.jpeg",
        "gallery": [
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/55335/bentayga-exterior-right-front-three-quarter-3.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/204256/bentayga-exterior-right-rear-three-quarter.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/55335/bentayga-exterior-right-side-view-3.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/168945/bentley-bentayga-dashboard16.jpeg"
        ],
        "description": "The Bentley Bentayga Speed — the fastest luxury SUV in the world. Explore the Bentley range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "6.0L W12 Engine",
          "horsepower": "626",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 3.8 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "626 HP 6.0L W12 Engine",
          "0-60 mph in 3.8 seconds",
          "Unmatched luxury and performance"
        ]
      }
    }
  },
  "maserati": {
    "name": "Maserati",
    "tagline": "Experience the elegance and performance of Maserati",
    "logo": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maserati/Ghibli/8338/1612512313468/front-left-side-47.jpg?imwidth=890&impolicy=resize",
    "models": {
      "alfieri": {
        "name": "Alfieri",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Maserati_Alfieri_concept_-_Mondial_de_l%27Automobile_de_Paris_2014_-_001.jpg/1280px-Maserati_Alfieri_concept_-_Mondial_de_l%27Automobile_de_Paris_2014_-_001.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Maserati_Alfieri_concept_-_Mondial_de_l%27Automobile_de_Paris_2014_-_001.jpg/1280px-Maserati_Alfieri_concept_-_Mondial_de_l%27Automobile_de_Paris_2014_-_001.jpg",
          "https://upload.wikimedia.org/wikipedia/commons/3/3b/%2214_-_Italian_Luxury_supercar_-_Maserati_Alfieri_Concept_silver_full_led_rear_light.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/2014-03-04_Geneva_Motor_Show_0832.JPG/1280px-2014-03-04_Geneva_Motor_Show_0832.JPG",
          "https://www.carscoops.com/carscoops/2016/03/maserati-granturismo-is-now-first/MASERATI-ALFIERI-CONCEPT-0.jpg"
        ],
        "description": "The Maserati Alfieri — elegant sports car with Italian flair. Explore the Maserati range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.0L V6 Twin-Turbo Engine",
          "horsepower": "450",
          "torque": null,
          "transmission": null,
          "drivetrain": "Rear-wheel drive and all-wheel drive options",
          "topSpeed": null,
          "acceleration": "0-60 mph in 4.0 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "450 HP 3.0L V6 Twin-Turbo Engine",
          "0-60 mph in 4.0 seconds",
          "Rear-wheel drive and all-wheel drive options"
        ]
      },
      "levante": {
        "name": "Levante",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maserati/Levante/7547/1769508735413/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maserati/Levante/7547/1769508735413/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maserati/Levante/7547/1582365134672/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maserati/Levante/7547/1582365134672/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Maserati/Levante/7547/1582365231997/dashboard-59.jpg"
        ],
        "description": "The Maserati Levante — luxury SUV with sporty performance. Explore the Maserati range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.0L V6 Engine",
          "horsepower": "345",
          "torque": null,
          "transmission": null,
          "drivetrain": "Q4 Intelligent All-Wheel Drive",
          "topSpeed": null,
          "acceleration": "0-60 mph in 5.8 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "345 HP 3.0L V6 Engine",
          "0-60 mph in 5.8 seconds",
          "Q4 Intelligent All-Wheel Drive"
        ]
      },
      "ghibli": {
        "name": "Ghibli",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maserati/Ghibli/8333/1750151548512/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maserati/Ghibli/8333/1750151548512/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maserati/Ghibli/8338/1612512313468/rear-left-view-121.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maserati/Ghibli/8338/1612512313468/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Maserati/Ghibli/8338/1612512396630/dashboard-59.jpg"
        ],
        "description": "The Maserati Ghibli — luxury sports sedan with Italian design. Explore the Maserati range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.0L V6 Engine",
          "horsepower": "345",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 5.5 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "345 HP 3.0L V6 Engine",
          "0-60 mph in 5.5 seconds",
          "Advanced driver assistance systems"
        ]
      },
      "quattroporte": {
        "name": "Quattroporte",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maserati/Quattroporte/7559/1769508897549/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maserati/Quattroporte/7559/1769508897549/front-left-side-47.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Maserati_Quattroporte_Sport_GT_Heck.JPG/1280px-Maserati_Quattroporte_Sport_GT_Heck.JPG",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/2018_Maserati_Quattroporte_VI_S_in_Blu_Pozzi%2C_front_right.jpg/1280px-2018_Maserati_Quattroporte_VI_S_in_Blu_Pozzi%2C_front_right.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Maserati/Quattroporte/7556/1735977049001/dashboard-59.jpg"
        ],
        "description": "The Maserati Quattroporte — luxury sedan with powerful performance. Explore the Maserati range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.0L V6 Engine",
          "horsepower": "424",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 4.6 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "424 HP 3.0L V6 Engine",
          "0-60 mph in 4.6 seconds",
          "Spacious and luxurious interior"
        ]
      },
      "granturismo": {
        "name": "GranTurismo",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Maserati_GranTurismo_0008.jpg/1280px-Maserati_GranTurismo_0008.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Maserati_GranTurismo_0008.jpg/1280px-Maserati_GranTurismo_0008.jpg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/230538/granturismo-exterior-rear-view.jpeg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Maserati_Granturismo_Sport_-_Mondial_de_l%27Automobile_de_Paris_2012_-_012.jpg/1280px-Maserati_Granturismo_Sport_-_Mondial_de_l%27Automobile_de_Paris_2012_-_012.jpg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/230538/granturismo-interior-dashboard.jpeg"
        ],
        "description": "The Maserati GranTurismo — iconic grand tourer with timeless design. Explore the Maserati range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "4.7L V8 Engine",
          "horsepower": "454",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 4.8 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "454 HP 4.7L V8 Engine",
          "0-60 mph in 4.8 seconds",
          "Luxurious interior with advanced technology"
        ]
      },
      "mc20": {
        "name": "MC20",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Maserati_MC20_Auto_Zuerich_2021_IMG_0421.jpg/1280px-Maserati_MC20_Auto_Zuerich_2021_IMG_0421.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Maserati_MC20_Auto_Zuerich_2021_IMG_0421.jpg/1280px-Maserati_MC20_Auto_Zuerich_2021_IMG_0421.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/2023_Maserati_MC20_in_Digital_Mint%2C_rear_right.jpg/1280px-2023_Maserati_MC20_in_Digital_Mint%2C_rear_right.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/2023_Maserati_MC20_in_Digital_Mint%2C_front_right.jpg/1280px-2023_Maserati_MC20_in_Digital_Mint%2C_front_right.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Maserati_MC20_Cielo_IAA_2023_1X7A0052.jpg/1280px-Maserati_MC20_Cielo_IAA_2023_1X7A0052.jpg"
        ],
        "description": "The Maserati MC20 — high-performance super sports car. Explore the Maserati range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.0L V6 Twin-Turbo Engine",
          "horsepower": "621",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 2.9 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "621 HP 3.0L V6 Twin-Turbo Engine",
          "0-60 mph in 2.9 seconds",
          "Lightweight carbon fiber construction"
        ]
      }
    }
  },
  "aston-martin": {
    "name": "Aston Martin",
    "tagline": "Power, Beauty and Soul",
    "logo": "https://hips.hearstapps.com/hmg-prod/images/the-new-aston-martin-db12-09-646d7880a83c3.jpg?crop=0.755xw:1.00xh;0.0308xw,0&resize=360:*",
    "models": {
      "db12": {
        "name": "DB12",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Aston-Martin/DB12/13728/1786091617660/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Aston-Martin/DB12/13728/1786091617660/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Aston-Martin/DB12/13728/1786091617660/rear-left-view-121.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Aston-Martin/DB12/13728/1786091617660/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Aston-Martin/DB12/13728/1786091582062/steering-wheel-54.jpg"
        ],
        "description": "The Aston Martin DB12 — the world's first Super Tourer. Explore the Aston Martin range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "4.0L Twin-Turbo V8 Engine",
          "horsepower": "671",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 3.5 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "671 HP 4.0L Twin-Turbo V8 Engine",
          "0-60 mph in 3.5 seconds",
          "New-generation infotainment system"
        ]
      },
      "vantage": {
        "name": "Vantage",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Aston-Martin/Vantage/13726/1785903831369/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Aston-Martin/Vantage/13726/1785903831369/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Aston-Martin/Vantage/13726/1785919537118/rear-left-view-121.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Aston-Martin/Vantage/13726/1785919537118/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Aston-Martin/Vantage/13726/1785919497769/dashboard-controls-262.jpg"
        ],
        "description": "The Aston Martin Vantage — compact, muscular sports car. Explore the Aston Martin range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "4.0L Twin-Turbo V8 Engine",
          "horsepower": "656",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 3.4 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "656 HP 4.0L Twin-Turbo V8 Engine",
          "0-60 mph in 3.4 seconds",
          "Electronic rear differential"
        ]
      },
      "dbs-770-ultimate": {
        "name": "DBS 770 Ultimate",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Aston_Martin_DBS_-_Flickr_-_Alexandre_Pr%C3%A9vot_%287%29.jpg/1280px-Aston_Martin_DBS_-_Flickr_-_Alexandre_Pr%C3%A9vot_%287%29.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Aston_Martin_DBS_-_Flickr_-_Alexandre_Pr%C3%A9vot_%287%29.jpg/1280px-Aston_Martin_DBS_-_Flickr_-_Alexandre_Pr%C3%A9vot_%287%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Aston_Martin_DBS_Heck.JPG/1280px-Aston_Martin_DBS_Heck.JPG",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/2018_Aston_Martin_DBS_Superleggera_V12_Automatic_5.2_Side.jpg/1280px-2018_Aston_Martin_DBS_Superleggera_V12_Automatic_5.2_Side.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Aston_Martin_DBS_V12_Coupe_interior.jpg/1280px-Aston_Martin_DBS_V12_Coupe_interior.jpg"
        ],
        "description": "The Aston Martin DBS 770 Ultimate — the most powerful series-production Aston Martin. Explore the Aston Martin range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "5.2L Twin-Turbo V12 Engine",
          "horsepower": "759",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 3.0 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "759 HP 5.2L Twin-Turbo V12 Engine",
          "0-60 mph in 3.0 seconds",
          "Carbon fiber bodywork"
        ]
      },
      "dbx707": {
        "name": "DBX707",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Aston-Martin/DBX/13730/1785903549042/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Aston-Martin/DBX/13730/1785903549042/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Aston-Martin/DBX/13730/1785912520044/rear-left-view-121.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Aston-Martin/DBX/13730/1785912520044/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Aston-Martin/DBX/13730/1785918549902/dashboard-59.jpg"
        ],
        "description": "The Aston Martin DBX707 — the world's most powerful luxury SUV. Explore the Aston Martin range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "4.0L Twin-Turbo V8 Engine",
          "horsepower": "697",
          "torque": null,
          "transmission": "Torque-converter 9-speed transmission",
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 3.1 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "697 HP 4.0L Twin-Turbo V8 Engine",
          "0-60 mph in 3.1 seconds",
          "Torque-converter 9-speed transmission"
        ]
      },
      "valkyrie": {
        "name": "Valkyrie",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/2023_Aston_Martin_Valkyrie_14.jpg/1280px-2023_Aston_Martin_Valkyrie_14.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/2023_Aston_Martin_Valkyrie_14.jpg/1280px-2023_Aston_Martin_Valkyrie_14.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/2019_Aston_Martin_Valkyrie_AMR_Pro_6.5_Rear.jpg/1280px-2019_Aston_Martin_Valkyrie_AMR_Pro_6.5_Rear.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/2019_Aston_Martin_Valkyrie_AMR_Pro_6.5_Front.jpg/1280px-2019_Aston_Martin_Valkyrie_AMR_Pro_6.5_Front.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/2019_Aston_Martin_Valkyrie_AMR_Pro_6.5_Interior.jpg/1280px-2019_Aston_Martin_Valkyrie_AMR_Pro_6.5_Interior.jpg"
        ],
        "description": "The Aston Martin Valkyrie — formula 1 technology for the road. Explore the Aston Martin range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "6.5L V12 Hybrid Engine",
          "horsepower": "1,139",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": null,
          "fuelType": "Hybrid",
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "1,139 HP 6.5L V12 Hybrid Engine",
          "0-60 mph in under 2.5 seconds",
          "Formula 1-derived aerodynamics"
        ]
      },
      "vanquish": {
        "name": "Vanquish",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Aston-Martin/Vanquish/13731/1785904027512/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Aston-Martin/Vanquish/13731/1785904027512/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Aston-Martin/Vanquish/13731/1785931022034/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Aston-Martin/Vanquish/13731/1785929966905/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Aston-Martin/Vanquish/13731/1785929927345/dashboard-controls-262.jpg"
        ],
        "description": "The Aston Martin Vanquish — flagship grand tourer reborn. Explore the Aston Martin range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "5.2L Twin-Turbo V12 Engine",
          "horsepower": "835",
          "torque": null,
          "transmission": "Rear transaxle 8-speed transmission",
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 3.2 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "835 HP 5.2L Twin-Turbo V12 Engine",
          "0-60 mph in 3.2 seconds",
          "Rear transaxle 8-speed transmission"
        ]
      }
    }
  },
  "mclaren": {
    "name": "McLaren",
    "tagline": "Experience the thrill of driving a McLaren",
    "logo": "https://en.wikipedia.org/wiki/Special:FilePath/McLaren%20720S%20Orange.jpg",
    "models": {
      "720s": {
        "name": "720S",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mclaren/720S/13698/1784700594799/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mclaren/720S/13698/1784700594799/front-left-side-47.jpg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/95143/720s-exterior-rear-view.jpeg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/2018_McLaren_720S_in_Azores_Orange%2C_front_right.jpg/1280px-2018_McLaren_720S_in_Azores_Orange%2C_front_right.jpg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/135519/mclaren-720s-dashboard11.jpeg"
        ],
        "description": "The McLaren 720S — super lightweight and powerful supercar. Explore the McLaren range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "4.0L V8 Twin-Turbo Engine",
          "horsepower": "710",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 2.7 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "710 HP 4.0L V8 Twin-Turbo Engine",
          "0-60 mph in 2.7 seconds",
          "Advanced aerodynamics and handling"
        ]
      },
      "600lt": {
        "name": "600LT",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/McLaren_600LT_at_MTC.jpg/1280px-McLaren_600LT_at_MTC.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/McLaren_600LT_at_MTC.jpg/1280px-McLaren_600LT_at_MTC.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/2019_McLaren_600LT_V8_S-A_3.8_Rear.jpg/1280px-2019_McLaren_600LT_V8_S-A_3.8_Rear.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/McLaren_600LT_Spider_MSO_Genf_2019_1Y7A5684.jpg/1280px-McLaren_600LT_Spider_MSO_Genf_2019_1Y7A5684.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/McLaren_600LT_IR.jpg/1280px-McLaren_600LT_IR.jpg"
        ],
        "description": "The McLaren 600LT — lightweight and track-focused sports car. Explore the McLaren range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.8L V8 Twin-Turbo Engine",
          "horsepower": "592",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 2.9 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "592 HP 3.8L V8 Twin-Turbo Engine",
          "0-60 mph in 2.9 seconds",
          "Enhanced aerodynamics and performance"
        ]
      },
      "artura": {
        "name": "Artura",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/2023_McLaren_Artura_3.jpg/1280px-2023_McLaren_Artura_3.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/2023_McLaren_Artura_3.jpg/1280px-2023_McLaren_Artura_3.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/2024_McLaren_Artura_McLaren_Orange_rear_three_quarter_at_McLaren_Seattle.jpg/1280px-2024_McLaren_Artura_McLaren_Orange_rear_three_quarter_at_McLaren_Seattle.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/2023_McLaren_Artura_in_Supernova_Silver%2C_front_left.jpg/1280px-2023_McLaren_Artura_in_Supernova_Silver%2C_front_left.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Interior_of_a_McLaren_Artura_%28Japanese_specification%29.jpg/1280px-Interior_of_a_McLaren_Artura_%28Japanese_specification%29.jpg"
        ],
        "description": "The McLaren Artura — revolutionary hybrid supercar. Explore the McLaren range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.0L V6 Twin-Turbo Engine",
          "horsepower": "671",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 3.0 seconds",
          "fuelType": "Hybrid",
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "671 HP 3.0L V6 Twin-Turbo Engine",
          "0-60 mph in 3.0 seconds",
          "Lightweight carbon fiber structure"
        ]
      },
      "p1": {
        "name": "P1",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/McLaren_P1_in_Race_Mode_%2816765249335%29.jpg/1280px-McLaren_P1_in_Race_Mode_%2816765249335%29.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/McLaren_P1_in_Race_Mode_%2816765249335%29.jpg/1280px-McLaren_P1_in_Race_Mode_%2816765249335%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/2014_McLaren_P1_%28Volcano_Orange%2C_rear_left%29%2C_leaving_Greenwich_2018.jpg/1280px-2014_McLaren_P1_%28Volcano_Orange%2C_rear_left%29%2C_leaving_Greenwich_2018.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/2014_McLaren_P1_HDK_Side.jpg/1280px-2014_McLaren_P1_HDK_Side.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/2018_McLaren_P1_GTR_interior.jpg/1280px-2018_McLaren_P1_GTR_interior.jpg"
        ],
        "description": "The McLaren P1 — ultimate hypercar with hybrid technology. Explore the McLaren range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.8L V8 Twin-Turbo Engine",
          "horsepower": "903",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 2.8 seconds",
          "fuelType": "Hybrid",
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "903 HP 3.8L V8 Twin-Turbo Engine",
          "0-60 mph in 2.8 seconds",
          "Limited production and cutting-edge design"
        ]
      },
      "gt": {
        "name": "GT",
        "image": "https://imgd.aeplcdn.com/1056x594/n/cw/ec/95701/gt-exterior-right-front-three-quarter-3.jpeg",
        "gallery": [
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/95701/gt-exterior-right-front-three-quarter-3.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/95701/gt-exterior-rear-view.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/95701/gt-exterior-right-side-view.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/95701/gt-interior-dashboard.jpeg"
        ],
        "description": "The McLaren GT — luxury grand tourer with everyday usability. Explore the McLaren range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "4.0L V8 Twin-Turbo Engine",
          "horsepower": "612",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 3.1 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "612 HP 4.0L V8 Twin-Turbo Engine",
          "0-60 mph in 3.1 seconds",
          "Spacious interior and luggage capacity"
        ]
      },
      "speedtail": {
        "name": "Speedtail",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/McLaren_Speedtail_Genf_2019_1Y7A5298.jpg/1280px-McLaren_Speedtail_Genf_2019_1Y7A5298.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/McLaren_Speedtail_Genf_2019_1Y7A5298.jpg/1280px-McLaren_Speedtail_Genf_2019_1Y7A5298.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/McLaren_Speedtail_Genf_2019_1Y7A5636.jpg/1280px-McLaren_Speedtail_Genf_2019_1Y7A5636.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/2020_McLaren_Speedtail_in_Kilo_Gray%2C_front_left_%28Greenwich_2022%29.jpg/1280px-2020_McLaren_Speedtail_in_Kilo_Gray%2C_front_left_%28Greenwich_2022%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/2020_McLaren_Speedtail_in_Kilo_Gray%2C_rear_left_%28Greenwich_2022%29.jpg/1280px-2020_McLaren_Speedtail_in_Kilo_Gray%2C_rear_left_%28Greenwich_2022%29.jpg"
        ],
        "description": "The McLaren Speedtail — ultimate luxury hyper-GT with hybrid power. Explore the McLaren range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "4.0L V8 Twin-Turbo Engine",
          "horsepower": "1,036",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 2.5 seconds",
          "fuelType": "Hybrid",
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "1,036 HP 4.0L V8 Twin-Turbo Engine",
          "0-60 mph in 2.5 seconds",
          "Aerodynamic design for maximum speed"
        ]
      }
    }
  },
  "bugatti": {
    "name": "Bugatti",
    "tagline": "Experience the pinnacle of performance and luxury with Bugatti",
    "logo": "https://images.drivespark.com/600x400/ph-big/2018/08/bugatti-divo-exterior-2.jpg",
    "models": {
      "chiron": {
        "name": "Chiron",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bugatti/Chiron/8451/1633582433934/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bugatti/Chiron/8451/1633582433934/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bugatti/Chiron/8451/1633582433934/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bugatti/Chiron/8451/1633582433934/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Bugatti/Chiron/8451/1633582508892/dashboard-59.jpg"
        ],
        "description": "The Bugatti Chiron — the ultimate hypercar with unmatched performance. Explore the Bugatti range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "8.0L W16 Quad-Turbo Engine",
          "horsepower": "1,479",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": "261 mph",
          "acceleration": "0-60 mph in 2.4 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "1,479 HP 8.0L W16 Quad-Turbo Engine",
          "0-60 mph in 2.4 seconds",
          "Top speed of 261 mph"
        ]
      },
      "veyron": {
        "name": "Veyron",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bugatti/Bugatti-Veyron/1340/1559125026509/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bugatti/Bugatti-Veyron/1340/1559125026509/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bugatti/Bugatti-Veyron/1340/rear-view-119.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Bugatti_veyron2.jpg/1280px-Bugatti_veyron2.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Bugatti/Bugatti-Veyron/1340/dashboard-59.jpg"
        ],
        "description": "The Bugatti Veyron — iconic hypercar that redefined speed. Explore the Bugatti range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "8.0L W16 Quad-Turbo Engine",
          "horsepower": "1,001",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": "253 mph",
          "acceleration": "0-60 mph in 2.5 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "1,001 HP 8.0L W16 Quad-Turbo Engine",
          "0-60 mph in 2.5 seconds",
          "Top speed of 253 mph"
        ]
      },
      "divo": {
        "name": "Divo",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bugatti/Bugatti-Divo/6528/1550827902051/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bugatti/Bugatti-Divo/6528/1550827902051/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bugatti/Bugatti-Divo/6528/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bugatti/Bugatti-Divo/6528/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Bugatti/Bugatti-Divo/6528/dashboard-59.jpg"
        ],
        "description": "The Bugatti Divo — track-focused hypercar with stunning design. Explore the Bugatti range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "8.0L W16 Quad-Turbo Engine",
          "horsepower": "1,479",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 2.4 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "1,479 HP 8.0L W16 Quad-Turbo Engine",
          "0-60 mph in 2.4 seconds",
          "Limited production with only 40 units"
        ]
      },
      "bolide": {
        "name": "Bolide",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Bugatti_Bolide_in_Tarbfarben.jpg/1280px-Bugatti_Bolide_in_Tarbfarben.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Bugatti_Bolide_in_Tarbfarben.jpg/1280px-Bugatti_Bolide_in_Tarbfarben.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/2025_Bugatti_Bolide_in_Black%2C_rear_right_%28Miller%29.jpg/1280px-2025_Bugatti_Bolide_in_Black%2C_rear_right_%28Miller%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Seitenansicht_des_Bugatti_Bolide_in_Tarnfarben.jpg/1280px-Seitenansicht_des_Bugatti_Bolide_in_Tarnfarben.jpg",
          "https://www.goodwood.com/globalassets/.road--racing/road/news/2023/11-november/bolide-cabin/01-bugatti-bolide-interior.jpg?rxy=0.5,0.5&width=1280&height=720"
        ],
        "description": "The Bugatti Bolide — extreme track-focused hypercar. Explore the Bugatti range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "8.0L W16 Quad-Turbo Engine",
          "horsepower": "1,600",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 2.2 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "1,600 HP 8.0L W16 Quad-Turbo Engine",
          "0-60 mph in 2.2 seconds",
          "Designed for maximum aerodynamics"
        ]
      },
      "chiron-pur-sport": {
        "name": "Chiron Pur Sport",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Bugatti_Chiron_Pur_Sport.jpg/1280px-Bugatti_Chiron_Pur_Sport.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Bugatti_Chiron_Pur_Sport.jpg/1280px-Bugatti_Chiron_Pur_Sport.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/2021_Bugatti_Chiron_Pur_Sport_in_Atlantic_Blue%2C_rear_right.jpg/1280px-2021_Bugatti_Chiron_Pur_Sport_in_Atlantic_Blue%2C_rear_right.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Bugatti_Chiron_Milano_2.jpg/1280px-Bugatti_Chiron_Milano_2.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/2021_Bugatti_Chiron_Pur_Sport_in_Atlantic_Blue%2C_front_left.jpg/1280px-2021_Bugatti_Chiron_Pur_Sport_in_Atlantic_Blue%2C_front_left.jpg"
        ],
        "description": "The Bugatti Chiron Pur Sport — enhanced agility and performance. Explore the Bugatti range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "8.0L W16 Quad-Turbo Engine",
          "horsepower": "1,479",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 2.4 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "1,479 HP 8.0L W16 Quad-Turbo Engine",
          "0-60 mph in 2.4 seconds",
          "Optimized for handling and cornering"
        ]
      },
      "centodieci": {
        "name": "Centodieci",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Bugatti_Centodieci.jpg/1280px-Bugatti_Centodieci.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Bugatti_Centodieci.jpg/1280px-Bugatti_Centodieci.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/2022_Bugatti_Centodieci_in_white_rear.jpg/1280px-2022_Bugatti_Centodieci_in_white_rear.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/2022_Bugatti_Centodieci_in_Grigio_Chiaro%2C_left_side.jpg/1280px-2022_Bugatti_Centodieci_in_Grigio_Chiaro%2C_left_side.jpg",
          "https://www.carscoops.com/wp-content/uploads/2022/05/Bugatti-Centodieci-Interior-4.jpg"
        ],
        "description": "The Bugatti Centodieci — limited edition hypercar celebrating Bugatti's heritage. Explore the Bugatti range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "8.0L W16 Quad-Turbo Engine",
          "horsepower": "1,577",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 2.4 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "1,577 HP 8.0L W16 Quad-Turbo Engine",
          "0-60 mph in 2.4 seconds",
          "Only 10 units produced"
        ]
      }
    }
  },
  "land-rover": {
    "name": "Land Rover",
    "tagline": "Experience the luxury and capability of Land Rover",
    "logo": "https://robbreport.com/wp-content/uploads/2025/02/17367-152-e1740152503900.jpg?w=1024",
    "models": {
      "range-rover": {
        "name": "Range Rover",
        "image": "https://imgd.aeplcdn.com/1056x594/n/cw/ec/107719/range-rover-exterior-right-front-three-quarter-62.jpeg",
        "gallery": [
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/107719/range-rover-exterior-right-front-three-quarter-62.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/107719/range-rover-exterior-rear-view-47.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/107719/range-rover-exterior-right-side-view-46.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/107719/range-rover-interior-dashboard-20.jpeg"
        ],
        "description": "The Land Rover Range Rover — the pinnacle of luxury SUVs. Explore the Land Rover range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.0L Inline-6 Engine",
          "horsepower": "395",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 5.9 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "395 HP 3.0L Inline-6 Engine",
          "0-60 mph in 5.9 seconds",
          "Advanced off-road capability"
        ]
      },
      "discovery": {
        "name": "Discovery",
        "image": "https://imgd.aeplcdn.com/1056x594/n/cw/ec/24806/discovery-exterior-right-front-three-quarter-2.jpeg",
        "gallery": [
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/24806/discovery-exterior-right-front-three-quarter-2.jpeg",
          "https://imgd.aeplcdn.com/1056x594/cw/ec/32077/Land-Rover-Discovery-Rear-view-113693.jpg",
          "https://imgd.aeplcdn.com/1056x594/cw/ec/32077/Land-Rover-Discovery-Left-Side-View-113688.jpg",
          "https://imgd.aeplcdn.com/1056x594/cw/ec/32077/Land-Rover-Discovery-Interior-113652.jpg"
        ],
        "description": "The Land Rover Discovery — versatile luxury SUV with spacious interior. Explore the Land Rover range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.0L Inline-6 Engine",
          "horsepower": "355",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 6.9 seconds",
          "fuelType": null,
          "seating": "7 passengers",
          "dimensions": null
        },
        "highlights": [
          "355 HP 3.0L Inline-6 Engine",
          "0-60 mph in 6.9 seconds",
          "Seating for up to 7 passengers"
        ]
      },
      "discovery-sport": {
        "name": "Discovery Sport",
        "image": "https://imgd.aeplcdn.com/1056x594/n/cw/ec/127321/discovery-sport-exterior-right-front-three-quarter-41.jpeg",
        "gallery": [
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/127321/discovery-sport-exterior-right-front-three-quarter-41.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/127321/discovery-sport-exterior-rear-view-2.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/127321/discovery-sport-exterior-right-side-view-2.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/127321/discovery-sport-interior-dashboard-2.jpeg"
        ],
        "description": "The Land Rover Discovery Sport — compact luxury SUV with dynamic performance. Explore the Land Rover range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.0L Inline-4 Engine",
          "horsepower": "246",
          "torque": null,
          "transmission": null,
          "drivetrain": "Intelligent All-Wheel Drive",
          "topSpeed": null,
          "acceleration": "0-60 mph in 7.7 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "246 HP 2.0L Inline-4 Engine",
          "0-60 mph in 7.7 seconds",
          "Intelligent All-Wheel Drive"
        ]
      },
      "defender": {
        "name": "Defender",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Land-Rover/Defender/9081/1793610505830/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Land-Rover/Defender/9081/1793610505830/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Land-Rover/Defender/9081/1793610505830/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Land-Rover/Defender/9081/1793610505830/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Land-Rover/Defender/9081/1793610572993/dashboard-59.jpg"
        ],
        "description": "The Land Rover Defender — iconic off-road vehicle with modern luxury. Explore the Land Rover range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.0L Inline-4 Engine",
          "horsepower": "296",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 5.7 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "296 HP 2.0L Inline-4 Engine",
          "0-60 mph in 5.7 seconds",
          "Advanced off-road technologies"
        ]
      },
      "range-rover-sport": {
        "name": "Range Rover Sport",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Land-Rover/Range-Rover-Sport/13566/1778735875699/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Land-Rover/Range-Rover-Sport/13566/1778735875699/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Land-Rover/Range-Rover-Sport/13566/1778735603557/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Land-Rover/Range-Rover-Sport/13566/1778735603557/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Land-Rover/Range-Rover-Sport/13566/1778735358824/dashboard-59.jpg"
        ],
        "description": "The Land Rover Range Rover Sport — performance-oriented luxury SUV. Explore the Land Rover range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "5.0L V8 Supercharged Engine",
          "horsepower": "518",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 4.3 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "518 HP 5.0L V8 Supercharged Engine",
          "0-60 mph in 4.3 seconds",
          "Dynamic air suspension"
        ]
      },
      "range-rover-evoque": {
        "name": "Range Rover Evoque",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Land-Rover/Range-Rover-Evoque/12549/1767783202589/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Land-Rover/Range-Rover-Evoque/12549/1767783202589/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Land-Rover/Range-Rover-Evoque/12549/1745923709605/rear-right-side-48.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Land-Rover/Range-Rover-Evoque/12549/1745923709605/side-view-(right)-38.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Land-Rover/Range-Rover-Evoque/12549/1745923674241/dashboard-59.jpg"
        ],
        "description": "The Land Rover Range Rover Evoque — compact luxury SUV with stylish design. Explore the Land Rover range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.0L Inline-4 Engine",
          "horsepower": "246",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 6.6 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "246 HP 2.0L Inline-4 Engine",
          "0-60 mph in 6.6 seconds",
          "All-Terrain Progress Control"
        ]
      }
    }
  },
  "mahindra": {
    "name": "Mahindra",
    "tagline": "Experience the ruggedness and versatility of Mahindra",
    "logo": "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Thar-ROXX/8438/1723692413550/front-left-side-47.jpg",
    "models": {
      "thar": {
        "name": "Thar",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mahindra/Thar/13948/1790589447439/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mahindra/Thar/13948/1790589447439/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mahindra/Thar/13948/1790588115946/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mahindra/Thar/13948/1790588115946/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Mahindra/Thar/13948/1790588210163/dashboard-59.jpg"
        ],
        "description": "The Mahindra Thar — iconic off-roader with modern features. Explore the Mahindra range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.0L Turbo Petrol Engine",
          "horsepower": "150",
          "torque": null,
          "transmission": null,
          "drivetrain": "4x4 capability with rugged design",
          "topSpeed": null,
          "acceleration": "0-60 mph in 6.5 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "150 HP 2.0L Turbo Petrol Engine",
          "0-60 mph in 6.5 seconds",
          "4x4 capability with rugged design"
        ]
      },
      "scorpio": {
        "name": "Scorpio",
        "image": "https://imgd.aeplcdn.com/1056x594/n/cw/ec/130613/mahindra-scorpio-classic-left-front-three-quarter0.jpeg",
        "gallery": [
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/130613/mahindra-scorpio-classic-left-front-three-quarter0.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/128413/scorpio-classic-exterior-rear-view.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/130613/mahindra-scorpio-classic-left-side-view1.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/128413/scorpio-classic-interior-dashboard-switches.jpeg"
        ],
        "description": "The Mahindra Scorpio — powerful SUV with a commanding presence. Explore the Mahindra range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.2L mHawk Diesel Engine",
          "horsepower": "140",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 9.5 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "140 HP 2.2L mHawk Diesel Engine",
          "0-60 mph in 9.5 seconds",
          "Spacious interior with advanced features"
        ]
      },
      "xuv700": {
        "name": "XUV700",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mahindra/XUV700/10794/1762509966753/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mahindra/XUV700/10794/1762509966753/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mahindra/XUV700/10794/1762509966753/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mahindra/XUV700/10794/1762509966753/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Mahindra/XUV700/10794/1762510135403/dashboard-59.jpg"
        ],
        "description": "The Mahindra XUV700 — luxury SUV with cutting-edge technology. Explore the Mahindra range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.0L Turbo Petrol Engine",
          "horsepower": "200",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 8.0 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "200 HP 2.0L Turbo Petrol Engine",
          "0-60 mph in 8.0 seconds",
          "Advanced driver assistance systems"
        ]
      },
      "alturas-g4": {
        "name": "Alturas G4",
        "image": "https://imgd.aeplcdn.com/1056x594/n/cw/ec/33266/alturas-g4-exterior-right-front-three-quarter-2.jpeg",
        "gallery": [
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/33266/alturas-g4-exterior-right-front-three-quarter-2.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/33266/alturas-g4-exterior-rear-view.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/33266/alturas-g4-exterior-right-side-view.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/33266/alturas-g4-interior-dashboard.jpeg"
        ],
        "description": "The Mahindra Alturas G4 — premium SUV with luxury features. Explore the Mahindra range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.2L Diesel Engine",
          "horsepower": "180",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 10.0 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "180 HP 2.2L Diesel Engine",
          "0-60 mph in 10.0 seconds",
          "Spacious and luxurious interior"
        ]
      },
      "kuv100": {
        "name": "KUV100",
        "image": "https://imgd.aeplcdn.com/1056x594/n/cw/ec/21497/kuv100-nxt-exterior-right-front-three-quarter-64047.jpeg",
        "gallery": [
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/21497/kuv100-nxt-exterior-right-front-three-quarter-64047.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/21497/kuv100-nxt-exterior-rear-view.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/21497/kuv100-nxt-exterior-right-side-view.jpeg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/21497/kuv100-nxt-interior-dashboard.jpeg"
        ],
        "description": "The Mahindra KUV100 — compact SUV with a bold design. Explore the Mahindra range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "1.2L Petrol Engine",
          "horsepower": "82",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 12.5 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "82 HP 1.2L Petrol Engine",
          "0-60 mph in 12.5 seconds",
          "Smart and spacious interior"
        ]
      },
      "bolero": {
        "name": "Bolero",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mahindra/Bolero/10754/1782910868699/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mahindra/Bolero/10754/1782910868699/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mahindra/Bolero/10754/1782910868699/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mahindra/Bolero/10754/1782910868699/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Mahindra/Bolero/10754/1782910769724/dashboard-59.jpg"
        ],
        "description": "The Mahindra Bolero — rugged SUV designed for tough terrains. Explore the Mahindra range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.5L Diesel Engine",
          "horsepower": "75",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 14.0 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "75 HP 2.5L Diesel Engine",
          "0-60 mph in 14.0 seconds",
          "High ground clearance and durability"
        ]
      }
    }
  },
  "toyota": {
    "name": "Toyota",
    "tagline": "Power, Luxury, Performance",
    "logo": "https://hips.hearstapps.com/hmg-prod/images/2024-toyota-land-cruiser-1958-001-64c92cea42d23.jpg?crop=0.389xw:0.538xh;0.326xw,0.223xh&resize=640:*",
    "models": {
      "land-cruiser": {
        "name": "Land Cruiser",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Toyota/Land-Cruiser-300/8448/1761916741176/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Toyota/Land-Cruiser-300/8448/1761916741176/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Toyota/Land-Cruiser-300/8448/1761916741176/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Toyota/Land-Cruiser-300/8448/1761916741176/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Toyota/Land-Cruiser-300/8448/1761916560570/dashboard-59.jpg"
        ],
        "description": "The Toyota Land Cruiser — legendary off-road capability, refined for the road. Explore the Toyota range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.4L Turbo Hybrid Engine",
          "horsepower": "326",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": null,
          "fuelType": "Hybrid",
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "326 HP 2.4L Turbo Hybrid Engine",
          "Multi-Terrain Select system",
          "Locking center differential"
        ]
      },
      "gr-supra": {
        "name": "GR Supra",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Toyota/Supra/9574/1673950511987/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Toyota/Supra/9574/1673950511987/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Toyota/Supra/9574/1673950511987/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Toyota/Supra/9574/1673950511987/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Toyota/Supra/9574/1673950577274/dashboard-59.jpg"
        ],
        "description": "The Toyota GR Supra — iconic sports coupe reborn. Explore the Toyota range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.0L Turbo Inline-6 Engine",
          "horsepower": "382",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 3.9 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "382 HP 3.0L Turbo Inline-6 Engine",
          "0-60 mph in 3.9 seconds",
          "Adaptive Variable Suspension"
        ]
      },
      "gr86": {
        "name": "GR86",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Suzuka_Fan_Thanksgiving_Day_2022_%2863%29_-_Toyota_GR86_%283BA-ZN8%29_used_as_a_BRIDE_demonstration_car.jpg/1280px-Suzuka_Fan_Thanksgiving_Day_2022_%2863%29_-_Toyota_GR86_%283BA-ZN8%29_used_as_a_BRIDE_demonstration_car.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Suzuka_Fan_Thanksgiving_Day_2022_%2863%29_-_Toyota_GR86_%283BA-ZN8%29_used_as_a_BRIDE_demonstration_car.jpg/1280px-Suzuka_Fan_Thanksgiving_Day_2022_%2863%29_-_Toyota_GR86_%283BA-ZN8%29_used_as_a_BRIDE_demonstration_car.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Toyota_GT86_Detail_Heck.JPG/1280px-Toyota_GT86_Detail_Heck.JPG",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/2022_Toyota_GR86_Premium_in_Halo%2C_Front_Right%2C_04-10-2022.jpg/1280px-2022_Toyota_GR86_Premium_in_Halo%2C_Front_Right%2C_04-10-2022.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/The_interior_of_Toyota_GR86_RZ_%283BA-ZN8-A2F7%29_ver.GR_Garage_CHAUPY_Nara_Tomigaoka_demonstration_car.jpg/1280px-The_interior_of_Toyota_GR86_RZ_%283BA-ZN8-A2F7%29_ver.GR_Garage_CHAUPY_Nara_Tomigaoka_demonstration_car.jpg"
        ],
        "description": "The Toyota GR86 — lightweight, driver-focused sports car. Explore the Toyota range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.4L Flat-4 Engine",
          "horsepower": "228",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 6.1 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "228 HP 2.4L Flat-4 Engine",
          "0-60 mph in 6.1 seconds",
          "Near-perfect 53:47 weight distribution"
        ]
      },
      "camry": {
        "name": "Camry",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Toyota/Camry/11344/1773396920075/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Toyota/Camry/11344/1773396920075/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Toyota/Camry/11344/1773396920075/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Toyota/Camry/11344/1773396920075/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Toyota/Camry/11344/1773397360089/dashboard-59.jpg"
        ],
        "description": "The Toyota Camry — refined midsize sedan with hybrid efficiency. Explore the Toyota range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.5L Hybrid Engine",
          "horsepower": "225",
          "torque": null,
          "transmission": null,
          "drivetrain": "Standard all-wheel drive availability",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": "Hybrid",
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "225 HP 2.5L Hybrid Engine",
          "Toyota Safety Sense 3.0",
          "Standard all-wheel drive availability"
        ]
      },
      "rav4": {
        "name": "RAV4",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/06-07_Toyota_RAV4.jpg/1280px-06-07_Toyota_RAV4.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/06-07_Toyota_RAV4.jpg/1280px-06-07_Toyota_RAV4.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Toyota_RAV4_Facelift_Heck.JPG/1280px-Toyota_RAV4_Facelift_Heck.JPG",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Toyota_RAV4_%28III%2C_Facelift%29_%E2%80%93_Seitenansicht%2C_13._Februar_2011%2C_Mettmann.jpg/1280px-Toyota_RAV4_%28III%2C_Facelift%29_%E2%80%93_Seitenansicht%2C_13._Februar_2011%2C_Mettmann.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Toyota_RAV4_XA40_interior.jpg/1280px-Toyota_RAV4_XA40_interior.jpg"
        ],
        "description": "The Toyota RAV4 — best-selling SUV with rugged versatility. Explore the Toyota range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.5L Hybrid Engine",
          "horsepower": "219",
          "torque": null,
          "transmission": null,
          "drivetrain": "Dynamic Torque Vectoring AWD",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": "Hybrid",
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "219 HP 2.5L Hybrid Engine",
          "Dynamic Torque Vectoring AWD",
          "Multi-Terrain Select"
        ]
      },
      "corolla": {
        "name": "Corolla",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Toyota/Toyota-Corolla/4538/1544534285920/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Toyota/Toyota-Corolla/4538/1544534285920/front-left-side-47.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Toyota_Corolla_Dreit%C3%BCrer_XLi_Heck.JPG/1280px-Toyota_Corolla_Dreit%C3%BCrer_XLi_Heck.JPG",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Toyota_Corolla_Concept_%28side_view%29_at_Japan_Mobility_Show_Kansai_2025.jpg/1280px-Toyota_Corolla_Concept_%28side_view%29_at_Japan_Mobility_Show_Kansai_2025.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Toyota_Corolla_DX_%28KE70%29_Dashboard_01.jpg/1280px-Toyota_Corolla_DX_%28KE70%29_Dashboard_01.jpg"
        ],
        "description": "The Toyota Corolla — efficient, reliable compact sedan. Explore the Toyota range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.0L Dynamic Force Engine",
          "horsepower": "169",
          "torque": null,
          "transmission": null,
          "drivetrain": "Available all-wheel drive",
          "topSpeed": null,
          "acceleration": null,
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "169 HP 2.0L Dynamic Force Engine",
          "Toyota Safety Sense 3.0",
          "Available all-wheel drive"
        ]
      }
    }
  },
  "nissan": {
    "name": "Nissan",
    "tagline": "Experience innovation and performance with Nissan",
    "logo": "https://hips.hearstapps.com/hmg-prod/images/2024-nissan-gt-r-102-1673621282.jpg?crop=1xw:1xh;center,top&resize=980:*",
    "models": {
      "gt-r": {
        "name": "GT-R",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/2009-2010_Nissan_GT-R_%28R35%29_coupe_01.jpg/1280px-2009-2010_Nissan_GT-R_%28R35%29_coupe_01.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/2009-2010_Nissan_GT-R_%28R35%29_coupe_01.jpg/1280px-2009-2010_Nissan_GT-R_%28R35%29_coupe_01.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Nissan_GT-R_Brilliantwhite_Heck.JPG/1280px-Nissan_GT-R_Brilliantwhite_Heck.JPG",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Nissan_GT-R_%28Facelift%29_%E2%80%93_Frontansicht%2C_2._April_2011%2C_D%C3%BCsseldorf.jpg/1280px-Nissan_GT-R_%28Facelift%29_%E2%80%93_Frontansicht%2C_2._April_2011%2C_D%C3%BCsseldorf.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/2012_Nissan_GT-R_Egoist_interior.jpg/1280px-2012_Nissan_GT-R_Egoist_interior.jpg"
        ],
        "description": "The Nissan GT-R — legendary supercar with track-ready performance. Explore the Nissan range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.8L V6 Twin-Turbo Engine",
          "horsepower": "565",
          "torque": null,
          "transmission": null,
          "drivetrain": "Advanced all-wheel drive system",
          "topSpeed": null,
          "acceleration": "0-60 mph in 2.9 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "565 HP 3.8L V6 Twin-Turbo Engine",
          "0-60 mph in 2.9 seconds",
          "Advanced all-wheel drive system"
        ]
      },
      "370z": {
        "name": "370Z",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Nissan/Nissan-370Z/741/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Nissan/Nissan-370Z/741/front-left-side-47.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Nissan_370Z_Heck.JPG/1280px-Nissan_370Z_Heck.JPG",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/2015_Nissan_370Z.jpg/1280px-2015_Nissan_370Z.jpg",
          "https://imgd.aeplcdn.com/1056x594/ec/9728/img/l/Nissan-370Z-Dashboard-14987.jpg"
        ],
        "description": "The Nissan 370Z — iconic sports car with a powerful engine. Explore the Nissan range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.0L V6 Engine",
          "horsepower": "332",
          "torque": null,
          "transmission": null,
          "drivetrain": "Rear-wheel drive for dynamic handling",
          "topSpeed": null,
          "acceleration": "0-60 mph in 5.1 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "332 HP 3.0L V6 Engine",
          "0-60 mph in 5.1 seconds",
          "Rear-wheel drive for dynamic handling"
        ]
      },
      "altima": {
        "name": "Altima",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/2007-Nissan-Altima-3.5SE.jpg/1280px-2007-Nissan-Altima-3.5SE.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/2007-Nissan-Altima-3.5SE.jpg/1280px-2007-Nissan-Altima-3.5SE.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Nissan_Altima_2.5_SL_rear_view.jpg/1280px-Nissan_Altima_2.5_SL_rear_view.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/2023_Nissan_Altima_SR_in_Brilliant_Silver_Metallic%2C_front_right.jpg/1280px-2023_Nissan_Altima_SR_in_Brilliant_Silver_Metallic%2C_front_right.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Nissan_Altima_2.5SV_interior.jpg/1280px-Nissan_Altima_2.5SV_interior.jpg"
        ],
        "description": "The Nissan Altima — stylish midsize sedan with advanced technology. Explore the Nissan range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.5L 4-Cylinder Engine",
          "horsepower": "188",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 6.5 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "188 HP 2.5L 4-Cylinder Engine",
          "0-60 mph in 6.5 seconds",
          "ProPILOT Assist technology"
        ]
      },
      "rogue": {
        "name": "Rogue",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/2008-Nissan-Rogue.jpg/1280px-2008-Nissan-Rogue.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/2008-Nissan-Rogue.jpg/1280px-2008-Nissan-Rogue.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/2014_Nissan_Rogue_S_AWD_rear_left.jpg/1280px-2014_Nissan_Rogue_S_AWD_rear_left.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/2014_Nissan_Rogue_S_AWD_front_left.jpg/1280px-2014_Nissan_Rogue_S_AWD_front_left.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/NISSAN_ROGUE_interior.jpg/1280px-NISSAN_ROGUE_interior.jpg"
        ],
        "description": "The Nissan Rogue — versatile compact SUV with spacious interior. Explore the Nissan range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.5L 4-Cylinder Engine",
          "horsepower": "201",
          "torque": null,
          "transmission": null,
          "drivetrain": "Intelligent All-Wheel Drive available",
          "topSpeed": null,
          "acceleration": "0-60 mph in 8.0 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "201 HP 2.5L 4-Cylinder Engine",
          "0-60 mph in 8.0 seconds",
          "Intelligent All-Wheel Drive available"
        ]
      },
      "pathfinder": {
        "name": "Pathfinder",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/%2705-%2707_Nissan_Pathfinder.JPG/1280px-%2705-%2707_Nissan_Pathfinder.JPG",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/%2705-%2707_Nissan_Pathfinder.JPG/1280px-%2705-%2707_Nissan_Pathfinder.JPG",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Nissan_Pathfinder_rear_20070518.jpg/1280px-Nissan_Pathfinder_rear_20070518.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/2005_Nissan_Pathfinder_%28R51%29_ST-L_wagon_%282015-04-05%29_02.jpg/1280px-2005_Nissan_Pathfinder_%28R51%29_ST-L_wagon_%282015-04-05%29_02.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/2001_Nissan_Pathfinder_interior.jpg/1280px-2001_Nissan_Pathfinder_interior.jpg"
        ],
        "description": "The Nissan Pathfinder — spacious SUV designed for families. Explore the Nissan range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "3.5L V6 Engine",
          "horsepower": "284",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 6.7 seconds",
          "fuelType": null,
          "seating": "8 passengers",
          "dimensions": null
        },
        "highlights": [
          "284 HP 3.5L V6 Engine",
          "0-60 mph in 6.7 seconds",
          "Seating for up to 8 passengers"
        ]
      },
      "sentra": {
        "name": "Sentra",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/99-Nissan-Sentra.jpg/1280px-99-Nissan-Sentra.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/99-Nissan-Sentra.jpg/1280px-99-Nissan-Sentra.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Nissan_Sentra_%28N16%29_%28first_generation%2C_first_facelift%29_%28rear%29%2C_Serdang.jpg/1280px-Nissan_Sentra_%28N16%29_%28first_generation%2C_first_facelift%29_%28rear%29%2C_Serdang.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/2013_Nissan_Sentra_SR_front_left.jpg/1280px-2013_Nissan_Sentra_SR_front_left.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Nissan_Sentra_B18_interior.jpg/1280px-Nissan_Sentra_B18_interior.jpg"
        ],
        "description": "The Nissan Sentra — compact sedan with modern design and features. Explore the Nissan range for more models built around the same pursuit of engineering excellence.",
        "specifications": {
          "engine": "2.0L 4-Cylinder Engine",
          "horsepower": "149",
          "torque": null,
          "transmission": null,
          "drivetrain": null,
          "topSpeed": null,
          "acceleration": "0-60 mph in 8.0 seconds",
          "fuelType": null,
          "seating": null,
          "dimensions": null
        },
        "highlights": [
          "149 HP 2.0L 4-Cylinder Engine",
          "0-60 mph in 8.0 seconds",
          "Nissan Safety Shield 360 technology"
        ]
      }
    }
  },
  "koenigsegg": {
    "name": "Koenigsegg",
    "tagline": "Engineering beyond imagination",
    "logo": "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200",
    "models": {
      "jesko": {
        "name": "Jesko",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Koenigsegg_Jesko_Auto_Zuerich_2023_1X7A0924.jpg/1280px-Koenigsegg_Jesko_Auto_Zuerich_2023_1X7A0924.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Koenigsegg_Jesko_Auto_Zuerich_2023_1X7A0924.jpg/1280px-Koenigsegg_Jesko_Auto_Zuerich_2023_1X7A0924.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/2023_Koenigsegg_Jesko_Rear_LC24.jpg/1280px-2023_Koenigsegg_Jesko_Rear_LC24.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Koenigsegg_Jesko_Auto_Zuerich_2023_1X7A0925.jpg/1280px-Koenigsegg_Jesko_Auto_Zuerich_2023_1X7A0925.jpg",
          "https://koenigsegg-cdn-g7eehhd6f0ewcaff.z02.azurefd.net/drupal/styles/autox720/azure/2023-07/KenoZache_IMG_9147.jpg"
        ],
        "description": "The Koenigsegg Jesko — an uncompromising hypercar built for extreme speed.",
        "specifications": {
          "engine": "5.0L V8 Twin-Turbo",
          "horsepower": "1600",
          "transmission": "9-speed Light Speed Transmission",
          "drivetrain": "Rear-wheel drive"
        },
        "highlights": [
          "1600 HP V8 Engine",
          "Extreme aerodynamic design",
          "Carbon-fiber construction"
        ]
      },
      "gemera": {
        "name": "Gemera",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/2020_Koenigsegg_Gemera_2.0.jpg/1280px-2020_Koenigsegg_Gemera_2.0.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/2020_Koenigsegg_Gemera_2.0.jpg/1280px-2020_Koenigsegg_Gemera_2.0.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Koenigsegg_Gemera.jpg/1280px-Koenigsegg_Gemera.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Koenigsegg_Gemera_%2852561200208%29.jpg/1280px-Koenigsegg_Gemera_%2852561200208%29.jpg",
          "https://koenigsegg-cdn-g7eehhd6f0ewcaff.z02.azurefd.net/drupal/styles/autox720/azure/2023-07/studio_23.386%20%281%29.png"
        ],
        "description": "The Koenigsegg Gemera — a powerful grand tourer combining hypercar speed with four-seat comfort.",
        "specifications": {
          "engine": "2.0L Three-Cylinder Hybrid",
          "horsepower": "1400",
          "transmission": "HydraCoup direct drive",
          "drivetrain": "All-wheel drive"
        },
        "highlights": [
          "1400 HP Hybrid Powertrain",
          "Four-seat grand tourer",
          "All-wheel steering"
        ]
      },
      "regera": {
        "name": "Regera",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Koenigsegg_Regera_White.jpg/1280px-Koenigsegg_Regera_White.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Koenigsegg_Regera_White.jpg/1280px-Koenigsegg_Regera_White.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Koenigsegg_Regera_Back_Genf_2018.jpg/1280px-Koenigsegg_Regera_Back_Genf_2018.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Swedish_Blue_Koenigsegg_Regera_d%E2%80%99Elegance_at_GIMS_2018_%28Ank_Kumar%2C_Infosys%29_05.jpg/1280px-Swedish_Blue_Koenigsegg_Regera_d%E2%80%99Elegance_at_GIMS_2018_%28Ank_Kumar%2C_Infosys%29_05.jpg",
          "https://koenigsegg-cdn-g7eehhd6f0ewcaff.z02.azurefd.net/drupal/styles/575x825/azure/2022-01/Interior.jpg"
        ],
        "description": "The Koenigsegg Regera — a grand touring hypercar with seamless hybrid power.",
        "specifications": {
          "engine": "5.0L V8 Hybrid",
          "horsepower": "1500",
          "transmission": "Direct drive",
          "drivetrain": "Rear-wheel drive"
        },
        "highlights": [
          "1500 HP Hybrid Powertrain",
          "Direct-drive transmission",
          "Luxury grand touring cabin"
        ]
      },
      "agera-rs": {
        "name": "Agera RS",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Koenigsegg/Agera/5158/1685962578163/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Koenigsegg/Agera/5158/1685962578163/front-left-side-47.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/2015-03-03_Geneva_Motor_Show_3290.JPG/1280px-2015-03-03_Geneva_Motor_Show_3290.JPG",
          "https://upload.wikimedia.org/wikipedia/commons/6/6e/Koenigsegg_agera.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/KoenigseggAgeraR-interior.jpg/1280px-KoenigseggAgeraR-interior.jpg"
        ],
        "description": "The Koenigsegg Agera RS — a lightweight hypercar built for record-setting performance.",
        "specifications": {
          "engine": "5.0L V8 Twin-Turbo",
          "horsepower": "1160",
          "transmission": "7-speed automated manual",
          "drivetrain": "Rear-wheel drive"
        },
        "highlights": [
          "1160 HP V8 Engine",
          "Carbon-fiber monocoque",
          "Active aerodynamic package"
        ]
      },
      "cc850": {
        "name": "CC850",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Koenigsegg_CC850_%282022%29_%2852570943277%29.jpg/1280px-Koenigsegg_CC850_%282022%29_%2852570943277%29.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Koenigsegg_CC850_%282022%29_%2852570943277%29.jpg/1280px-Koenigsegg_CC850_%282022%29_%2852570943277%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Koenigsegg_CC850.jpg/1280px-Koenigsegg_CC850.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Koenigsegg_CC850_%282022%29_%2852571686849%29.jpg/1280px-Koenigsegg_CC850_%282022%29_%2852571686849%29.jpg",
          "https://koenigsegg-cdn-g7eehhd6f0ewcaff.z02.azurefd.net/drupal/styles/575x825/azure/2022-08/Interior5%20copy.jpg"
        ],
        "description": "The Koenigsegg CC850 — a limited celebration of driver-focused engineering.",
        "specifications": {
          "engine": "5.0L V8 Twin-Turbo",
          "horsepower": "1385",
          "transmission": "Engage Shift System",
          "drivetrain": "Rear-wheel drive"
        },
        "highlights": [
          "1385 HP V8 Engine",
          "Selectable manual-style shifting",
          "Limited production"
        ]
      },
      "one-1": {
        "name": "One:1",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Koenigsegg_One-1_-_Gen%C3%A8ve_2014_-_01.jpg/1280px-Koenigsegg_One-1_-_Gen%C3%A8ve_2014_-_01.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Koenigsegg_One-1_-_Gen%C3%A8ve_2014_-_01.jpg/1280px-Koenigsegg_One-1_-_Gen%C3%A8ve_2014_-_01.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Salon_de_l%27auto_de_Gen%C3%A8ve_2014_-_20140305_-_Koenigsegg_One-1.jpg/1280px-Salon_de_l%27auto_de_Gen%C3%A8ve_2014_-_20140305_-_Koenigsegg_One-1.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Koenigsegg_One-1_02_Auto_China_2014-04-23.jpg/1280px-Koenigsegg_One-1_02_Auto_China_2014-04-23.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/KoenigseggAgeraR-interior.jpg/1280px-KoenigseggAgeraR-interior.jpg"
        ],
        "description": "The Koenigsegg One:1 — an iconic megacar defined by its perfect power-to-weight ratio.",
        "specifications": {
          "engine": "5.0L V8 Twin-Turbo",
          "horsepower": "1360",
          "transmission": "7-speed automated manual",
          "drivetrain": "Rear-wheel drive"
        },
        "highlights": [
          "1360 HP V8 Engine",
          "One-to-one power-to-weight ratio",
          "Track-focused chassis"
        ]
      }
    }
  },
  "pagani": {
    "name": "Pagani",
    "tagline": "Art, passion and performance",
    "logo": "https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&q=80&w=1200",
    "models": {
      "huayra": {
        "name": "Huayra",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Pagani_Huayra_-_Flickr_-_andrewbasterfield.jpg/1280px-Pagani_Huayra_-_Flickr_-_andrewbasterfield.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Pagani_Huayra_-_Flickr_-_andrewbasterfield.jpg/1280px-Pagani_Huayra_-_Flickr_-_andrewbasterfield.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Pagani_Huayra_in_London_-_February_2014_-_rear_view.JPG/1280px-Pagani_Huayra_in_London_-_February_2014_-_rear_view.JPG",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Pagani_Huayra_in_London_-_February_2014_-_front_view.JPG/1280px-Pagani_Huayra_in_London_-_February_2014_-_front_view.JPG",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Pagani_Huayra_%285488844742%29.jpg/1280px-Pagani_Huayra_%285488844742%29.jpg"
        ],
        "description": "The Pagani Huayra — handcrafted Italian artistry shaped by aerodynamic performance.",
        "specifications": {
          "engine": "6.0L V12 Twin-Turbo",
          "horsepower": "827",
          "transmission": "7-speed automated manual",
          "drivetrain": "Rear-wheel drive"
        },
        "highlights": [
          "827 HP V12 Engine",
          "Handcrafted Italian design",
          "Active aerodynamics"
        ]
      },
      "utopia": {
        "name": "Utopia",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Pagani_Utopia_%2853048317354%29.jpg/1280px-Pagani_Utopia_%2853048317354%29.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Pagani_Utopia_%2853048317354%29.jpg/1280px-Pagani_Utopia_%2853048317354%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/2024_Pagani_Utopia_%28no._26%29_in_Yellow_and_Black%2C_rear_left.jpg/1280px-2024_Pagani_Utopia_%28no._26%29_in_Yellow_and_Black%2C_rear_left.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/2024_Pagani_Utopia_%28no._26%29_in_Yellow_and_Black%2C_front_right.jpg/1280px-2024_Pagani_Utopia_%28no._26%29_in_Yellow_and_Black%2C_front_right.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Pagani_Utopia_Auto_Zuerich_2023_1X7A1451.jpg/1280px-Pagani_Utopia_Auto_Zuerich_2023_1X7A1451.jpg"
        ],
        "description": "The Pagani Utopia — a hand-built V12 grand tourer shaped by purity and craftsmanship.",
        "specifications": {
          "engine": "6.0L V12 Twin-Turbo",
          "horsepower": "852",
          "transmission": "7-speed manual",
          "drivetrain": "Rear-wheel drive"
        },
        "highlights": [
          "852 HP V12 Engine",
          "Hand-built carbon-titanium chassis",
          "Seven-speed manual gearbox"
        ]
      },
      "zonda": {
        "name": "Zonda",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Pagani_Zonda_Cinque_-_Flickr_-_David_Villarreal_Fern%C3%A1ndez_%283%29.jpg/1280px-Pagani_Zonda_Cinque_-_Flickr_-_David_Villarreal_Fern%C3%A1ndez_%283%29.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Pagani_Zonda_Cinque_-_Flickr_-_David_Villarreal_Fern%C3%A1ndez_%283%29.jpg/1280px-Pagani_Zonda_Cinque_-_Flickr_-_David_Villarreal_Fern%C3%A1ndez_%283%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Pagani_Zonda_Uno_rear.jpg/1280px-Pagani_Zonda_Uno_rear.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/PaganiZondaAbsolute.jpg/1280px-PaganiZondaAbsolute.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Pagani_Zonda_F_interior.jpg/1280px-Pagani_Zonda_F_interior.jpg"
        ],
        "description": "The Pagani Zonda — the legendary beginning of Pagani hypercar craftsmanship.",
        "specifications": {
          "engine": "7.3L V12",
          "horsepower": "547",
          "transmission": "6-speed manual",
          "drivetrain": "Rear-wheel drive"
        },
        "highlights": [
          "547 HP V12 Engine",
          "Hand-finished interior",
          "Carbon-fiber bodywork"
        ]
      },
      "huayra-roadster": {
        "name": "Huayra Roadster",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Pagani_Huayra_Roadster.jpg/1280px-Pagani_Huayra_Roadster.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Pagani_Huayra_Roadster.jpg/1280px-Pagani_Huayra_Roadster.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Pagani_Huayra_Back.jpg/1280px-Pagani_Huayra_Back.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/2018_Pagani_Huayra_Roadster%2C_rear_right%2C_Greenwich_2018.jpg/1280px-2018_Pagani_Huayra_Roadster%2C_rear_right%2C_Greenwich_2018.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Geneva_MotorShow_2013_-_Pagani_Huayra_steering_wheel_2.jpg/1280px-Geneva_MotorShow_2013_-_Pagani_Huayra_steering_wheel_2.jpg"
        ],
        "description": "The Pagani Huayra Roadster — open-air performance with sculptural Italian design.",
        "specifications": {
          "engine": "6.0L V12 Twin-Turbo",
          "horsepower": "764",
          "transmission": "7-speed automated manual",
          "drivetrain": "Rear-wheel drive"
        },
        "highlights": [
          "764 HP V12 Engine",
          "Active aerodynamic flaps",
          "Removable roof panels"
        ]
      },
      "imola": {
        "name": "Imola",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Pagani_Huayra_Imola.jpg/1280px-Pagani_Huayra_Imola.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Pagani_Huayra_Imola.jpg/1280px-Pagani_Huayra_Imola.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Pagani_Huayra_Imola_Milano_1.jpg/1280px-Pagani_Huayra_Imola_Milano_1.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Pagani_Huayra_Imola_MIMO_2022.jpg/1280px-Pagani_Huayra_Imola_MIMO_2022.jpg",
          "https://www.carscoops.com/wp-content/uploads/2020/02/Pagani-Imola-10.jpg"
        ],
        "description": "The Pagani Imola — a rare track-inspired hypercar with uncompromising aerodynamics.",
        "specifications": {
          "engine": "6.0L V12 Twin-Turbo",
          "horsepower": "827",
          "transmission": "7-speed automated manual",
          "drivetrain": "Rear-wheel drive"
        },
        "highlights": [
          "827 HP V12 Engine",
          "Advanced carbon-fiber body",
          "Track-developed aerodynamics"
        ]
      },
      "utopia-roadster": {
        "name": "Utopia Roadster",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Pagani_Utopia_Roadster_Auto_Zuerich_2024_DSC_6397.jpg/1280px-Pagani_Utopia_Roadster_Auto_Zuerich_2024_DSC_6397.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Pagani_Utopia_Roadster_Auto_Zuerich_2024_DSC_6397.jpg/1280px-Pagani_Utopia_Roadster_Auto_Zuerich_2024_DSC_6397.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Pagani_Utopia_Roadster%2C_Auto_2024%2C_Zurich_%28PANA0733%29.jpg/1280px-Pagani_Utopia_Roadster%2C_Auto_2024%2C_Zurich_%28PANA0733%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Pagani_Utopia_Roadster_Auto_Zuerich_2024_DSC_6399.jpg/1280px-Pagani_Utopia_Roadster_Auto_Zuerich_2024_DSC_6399.jpg",
          "https://www.topgear.com/sites/default/files/2024/04/DSC03435.jpg?w=1280&h=720"
        ],
        "description": "The Pagani Utopia Roadster — an open-top expression of handcrafted performance.",
        "specifications": {
          "engine": "6.0L V12 Twin-Turbo",
          "horsepower": "852",
          "transmission": "7-speed manual",
          "drivetrain": "Rear-wheel drive"
        },
        "highlights": [
          "852 HP V12 Engine",
          "Open-top grand touring",
          "Handcrafted carbon-titanium structure"
        ]
      }
    }
  },
  "lotus": {
    "name": "Lotus",
    "tagline": "For the drivers who dare",
    "logo": "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&q=80&w=1200",
    "models": {
      "emira": {
        "name": "Emira",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lotus/Emira/11341/1769506242684/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lotus/Emira/11341/1769506242684/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lotus/Emira/11341/1699519775641/rear-view-119.jpg",
          "https://imgd.aeplcdn.com/1056x594/n/cw/ec/196543/emira-exterior-right-side-view.jpeg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Lotus/Emira/11341/1699519692225/steering-wheel-54.jpg"
        ],
        "description": "The Lotus Emira — a focused sports car with lightweight handling and timeless design.",
        "specifications": {
          "engine": "3.5L V6 Supercharged",
          "horsepower": "400",
          "transmission": "6-speed manual",
          "drivetrain": "Rear-wheel drive"
        },
        "highlights": [
          "400 HP Supercharged V6",
          "Lightweight chassis",
          "Driver-focused handling"
        ]
      },
      "evija": {
        "name": "Evija",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Lotus_Evija_001.jpg/1280px-Lotus_Evija_001.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Lotus_Evija_001.jpg/1280px-Lotus_Evija_001.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/2020_Lotus_Evija_Rear.jpg/1280px-2020_Lotus_Evija_Rear.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/2020_Lotus_Evija_Front_Wheel.jpg/1280px-2020_Lotus_Evija_Front_Wheel.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Lotus_Evija_interior.jpg/1280px-Lotus_Evija_interior.jpg"
        ],
        "description": "The Lotus Evija — an all-electric hypercar built around lightness, speed, and precision.",
        "specifications": {
          "engine": "Four-Motor Electric Powertrain",
          "horsepower": "1972",
          "transmission": "Single-speed automatic",
          "drivetrain": "All-wheel drive"
        },
        "highlights": [
          "1972 HP Electric Powertrain",
          "Carbon-fiber monocoque",
          "Advanced active aerodynamics"
        ]
      },
      "elise": {
        "name": "Elise",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Lotus_Elise_Front.jpg/1280px-Lotus_Elise_Front.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Lotus_Elise_Front.jpg/1280px-Lotus_Elise_Front.jpg",
          "https://upload.wikimedia.org/wikipedia/commons/e/e1/Lotus_Elise_Heck.jpg",
          "https://upload.wikimedia.org/wikipedia/commons/2/2b/Lotus_Elise_S2_Seite.JPG",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Lotus_Elise_Club_Racer_interior.jpg/1280px-Lotus_Elise_Club_Racer_interior.jpg"
        ],
        "description": "The Lotus Elise — a lightweight sports car celebrated for pure responsive handling.",
        "specifications": {
          "engine": "1.8L Supercharged Four-Cylinder",
          "horsepower": "217",
          "transmission": "6-speed manual",
          "drivetrain": "Rear-wheel drive"
        },
        "highlights": [
          "217 HP Supercharged Engine",
          "Ultra-lightweight construction",
          "Pure sports-car handling"
        ]
      },
      "exige": {
        "name": "Exige",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Lotus_Exige_001.JPG/1280px-Lotus_Exige_001.JPG",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Lotus_Exige_001.JPG/1280px-Lotus_Exige_001.JPG",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Lotus_Exige_rear_20070912.jpg/1280px-Lotus_Exige_rear_20070912.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Lotus_Exige_%288680590734%29.jpg/1280px-Lotus_Exige_%288680590734%29.jpg",
          "https://www.topgear.com/sites/default/files/cars-car/carousel/2018/05/lotus_exige_sport_410_interior_2.jpg"
        ],
        "description": "The Lotus Exige — a focused road and track car with sharp aerodynamic balance.",
        "specifications": {
          "engine": "3.5L V6 Supercharged",
          "horsepower": "430",
          "transmission": "6-speed manual",
          "drivetrain": "Rear-wheel drive"
        },
        "highlights": [
          "430 HP Supercharged V6",
          "Motorsport-inspired chassis",
          "Lightweight performance"
        ]
      },
      "esprit": {
        "name": "Emira GT4",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lotus/Emira/11341/1769506242684/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lotus/Emira/11341/1769506242684/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lotus/Emira/11341/1699519775641/rear-view-119.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/2024_Lotus_Emira_First_Edition_in_Mist_White%2C_front_right.jpg/1280px-2024_Lotus_Emira_First_Edition_in_Mist_White%2C_front_right.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Lotus/Emira/11341/1699519692225/steering-wheel-54.jpg"
        ],
        "description": "The Lotus Emira GT4 — a competition-bred expression of modern Lotus performance.",
        "specifications": {
          "engine": "3.5L V6 Supercharged",
          "horsepower": "400",
          "transmission": "6-speed sequential",
          "drivetrain": "Rear-wheel drive"
        },
        "highlights": [
          "400 HP V6 Engine",
          "GT4 racing specification",
          "Competition aerodynamics"
        ]
      },
      "eletre": {
        "name": "Eletre",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lotus/Eletre/11338/1769506334083/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lotus/Eletre/11338/1769506334083/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lotus/Eletre/11338/1699529448244/rear-view-119.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lotus/Eletre/11338/1699529448244/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Lotus/Eletre/11339/1750053106935/interior-image-208.jpg"
        ],
        "description": "The Lotus Eletre — an electric hyper-SUV blending everyday space with Lotus agility.",
        "specifications": {
          "engine": "Dual-Motor Electric Powertrain",
          "horsepower": "603",
          "transmission": "Single-speed automatic",
          "drivetrain": "All-wheel drive"
        },
        "highlights": [
          "603 HP Electric Powertrain",
          "Performance SUV design",
          "Intelligent all-wheel drive"
        ]
      }
    }
  },
  "genesis": {
    "name": "Genesis",
    "tagline": "A new standard of luxury",
    "logo": "https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&q=80&w=1200",
    "models": {
      "g90": {
        "name": "G90",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Genesis_G90_RS4_Vik_Black_%28147%29.jpg/1280px-Genesis_G90_RS4_Vik_Black_%28147%29.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Genesis_G90_RS4_Vik_Black_%28147%29.jpg/1280px-Genesis_G90_RS4_Vik_Black_%28147%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/2017_Genesis_G90_3.3T_Premium_in_Black%2C_rear_left.jpg/1280px-2017_Genesis_G90_3.3T_Premium_in_Black%2C_rear_left.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/2021_Genesis_G90_5.0_Ultimate_AWD%2C_rear_left%2C_07-13-2023-without-shopping-cart-left.jpg/1280px-2021_Genesis_G90_5.0_Ultimate_AWD%2C_rear_left%2C_07-13-2023-without-shopping-cart-left.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/2021_Genesis_%28Hyundai%29_G90_3.3T_white_interior_view_in_Brunei.jpg/1280px-2021_Genesis_%28Hyundai%29_G90_3.3T_white_interior_view_in_Brunei.jpg"
        ],
        "description": "The Genesis G90 — refined executive luxury with effortless power and comfort.",
        "specifications": {
          "engine": "3.5L V6 Twin-Turbo",
          "horsepower": "409",
          "transmission": "8-speed automatic",
          "drivetrain": "All-wheel drive"
        },
        "highlights": [
          "409 HP Twin-Turbo V6",
          "Executive cabin comfort",
          "Advanced driver assistance"
        ]
      },
      "gv80": {
        "name": "GV80",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Genesis/GV80/12993/1760526947480/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Genesis/GV80/12993/1760526947480/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Genesis/GV80/12993/1760526869422/rear-left-view-121.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Genesis/GV80/12993/1760526869422/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Genesis/GV80/12993/1760526901718/dashboard-59.jpg"
        ],
        "description": "The Genesis GV80 — a refined luxury SUV with confident performance and elegant design.",
        "specifications": {
          "engine": "3.5L V6 Twin-Turbo",
          "horsepower": "375",
          "transmission": "8-speed automatic",
          "drivetrain": "All-wheel drive"
        },
        "highlights": [
          "375 HP Twin-Turbo V6",
          "Premium SUV comfort",
          "Intelligent all-wheel drive"
        ]
      },
      "g80": {
        "name": "G80",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Genesis_G80_RG3_white_%283%29.jpg/1280px-Genesis_G80_RG3_white_%283%29.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Genesis_G80_RG3_white_%283%29.jpg/1280px-Genesis_G80_RG3_white_%283%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Genesis_G80_Back_P4250855.jpg/1280px-Genesis_G80_Back_P4250855.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Genesis_G80_Diesel_Front-Side.jpg/1280px-Genesis_G80_Diesel_Front-Side.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Genesis_Electrified_G80_rg3_EV_interior_%282%29.jpg/1280px-Genesis_Electrified_G80_rg3_EV_interior_%282%29.jpg"
        ],
        "description": "The Genesis G80 — a sophisticated sports sedan with effortless executive comfort.",
        "specifications": {
          "engine": "3.5L V6 Twin-Turbo",
          "horsepower": "375",
          "transmission": "8-speed automatic",
          "drivetrain": "All-wheel drive"
        },
        "highlights": [
          "375 HP Twin-Turbo V6",
          "Elegant sports sedan",
          "Premium technology suite"
        ]
      },
      "gv70": {
        "name": "GV70",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Genesis/GV70/12994/1760600376596/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Genesis/GV70/12994/1760600376596/front-left-side-47.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/2022_Genesis_GV70_AWD%2C_rear_12.15.21.jpg/1280px-2022_Genesis_GV70_AWD%2C_rear_12.15.21.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/2023_Genesis_GV70_Advance_2.5T_in_Vik_Black%2C_Front_Right%2C_09-04-2022.jpg/1280px-2023_Genesis_GV70_Advance_2.5T_in_Vik_Black%2C_Front_Right%2C_09-04-2022.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Genesis/GV70/12994/1760600256295/dashboard-59.jpg"
        ],
        "description": "The Genesis GV70 — a compact luxury SUV with confident performance and comfort.",
        "specifications": {
          "engine": "3.5L V6 Twin-Turbo",
          "horsepower": "375",
          "transmission": "8-speed automatic",
          "drivetrain": "All-wheel drive"
        },
        "highlights": [
          "375 HP Twin-Turbo V6",
          "Compact luxury SUV",
          "Adaptive suspension"
        ]
      },
      "electrified-g80": {
        "name": "Electrified G80",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Genesis_G80_RG3_white_%283%29.jpg/1280px-Genesis_G80_RG3_white_%283%29.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Genesis_G80_RG3_white_%283%29.jpg/1280px-Genesis_G80_RG3_white_%283%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Genesis_G80_Back_P4250855.jpg/1280px-Genesis_G80_Back_P4250855.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Genesis_G80_Diesel_Front-Side.jpg/1280px-Genesis_G80_Diesel_Front-Side.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Genesis_Electrified_G80_rg3_EV_interior_%282%29.jpg/1280px-Genesis_Electrified_G80_rg3_EV_interior_%282%29.jpg"
        ],
        "description": "The Electrified G80 — silent electric performance with signature Genesis refinement.",
        "specifications": {
          "engine": "Dual-Motor Electric Powertrain",
          "horsepower": "365",
          "transmission": "Single-speed automatic",
          "drivetrain": "All-wheel drive"
        },
        "highlights": [
          "365 HP Electric Powertrain",
          "Luxury electric sedan",
          "Fast charging capability"
        ]
      },
      "gv60": {
        "name": "GV60",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Genesis/GV60/12995/1760601275671/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Genesis/GV60/12995/1760601275671/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Genesis/GV60/12995/1760601230339/rear-left-view-121.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Genesis/GV60/12995/1760601230339/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Genesis/GV60/12995/1760601204448/paddle-shifter-up-265.jpg"
        ],
        "description": "The Genesis GV60 — an expressive electric crossover with agile performance.",
        "specifications": {
          "engine": "Dual-Motor Electric Powertrain",
          "horsepower": "483",
          "transmission": "Single-speed automatic",
          "drivetrain": "All-wheel drive"
        },
        "highlights": [
          "483 HP Electric Powertrain",
          "Performance electric crossover",
          "Advanced digital cockpit"
        ]
      }
    }
  },
  "ford": {
    "name": "Ford",
    "tagline": "Bold performance and heritage",
    "logo": "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=1200",
    "models": {
      "mustang": {
        "name": "Mustang GT",
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ford/Mustang-2024/7939/1663750110692/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ford/Mustang-2024/7939/1663750110692/front-left-side-47.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ford/Mustang-2024/7939/1663750110692/rear-left-view-121.jpg",
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ford/Mustang-2024/7939/1663750110692/side-view-(left)-90.jpg",
          "https://stimg.cardekho.com/images/carinteriorimages/930x620/Ford/Mustang-2024/7939/1663749911591/interior-image-207.jpg"
        ],
        "description": "The Ford Mustang GT — an iconic performance coupe with unmistakable character.",
        "specifications": {
          "engine": "5.0L V8",
          "horsepower": "480",
          "transmission": "6-speed manual",
          "drivetrain": "Rear-wheel drive"
        },
        "highlights": [
          "480 HP V8 Engine",
          "Iconic Mustang design",
          "Track-ready performance"
        ]
      },
      "raptor": {
        "name": "F-150 Raptor",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Ford_F-150_SVT_Raptor_6.2L_2012_%2814154910367%29.jpg/1280px-Ford_F-150_SVT_Raptor_6.2L_2012_%2814154910367%29.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Ford_F-150_SVT_Raptor_6.2L_2012_%2814154910367%29.jpg/1280px-Ford_F-150_SVT_Raptor_6.2L_2012_%2814154910367%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/2018_Ford_F-150_Raptor_Super_Crew_Cab_in_Lead_Foot%2C_rear_right.jpg/1280px-2018_Ford_F-150_Raptor_Super_Crew_Cab_in_Lead_Foot%2C_rear_right.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/2011_Ford_F-150_crew_cab_--_NHTSA.jpg/1280px-2011_Ford_F-150_crew_cab_--_NHTSA.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/FORD_F-150_SVT_RAPTOR_CHINA_SPECIFICATION_INTERIOR.jpg/1280px-FORD_F-150_SVT_RAPTOR_CHINA_SPECIFICATION_INTERIOR.jpg"
        ],
        "description": "The Ford F-150 Raptor — high-performance off-road capability with everyday versatility.",
        "specifications": {
          "engine": "3.5L V6 Twin-Turbo",
          "horsepower": "450",
          "transmission": "10-speed automatic",
          "drivetrain": "Four-wheel drive"
        },
        "highlights": [
          "450 HP Twin-Turbo V6",
          "FOX off-road suspension",
          "Terrain management system"
        ]
      },
      "bronco": {
        "name": "Bronco",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Ford_Bronco_II.jpg/1280px-Ford_Bronco_II.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Ford_Bronco_II.jpg/1280px-Ford_Bronco_II.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Ford_Bronco_U725_Wildtrak_4dr_Shadow_Black_-_rear.jpg/1280px-Ford_Bronco_U725_Wildtrak_4dr_Shadow_Black_-_rear.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Milwaukee_%28WIS%29_Near_South_Side%2C_S_5th_St._Ford_Bronco_%284722070639%29.jpg/1280px-Milwaukee_%28WIS%29_Near_South_Side%2C_S_5th_St._Ford_Bronco_%284722070639%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/FordBronco-interior.jpg/1280px-FordBronco-interior.jpg"
        ],
        "description": "The Ford Bronco — a legendary off-road SUV built for open-air adventure.",
        "specifications": {
          "engine": "2.7L V6 Twin-Turbo",
          "horsepower": "330",
          "transmission": "10-speed automatic",
          "drivetrain": "Four-wheel drive"
        },
        "highlights": [
          "330 HP Twin-Turbo V6",
          "G.O.A.T. terrain modes",
          "Removable roof and doors"
        ]
      },
      "mach-e": {
        "name": "Mustang Mach-E",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/2021_Ford_Mustang_Mach-E.jpg/1280px-2021_Ford_Mustang_Mach-E.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/2021_Ford_Mustang_Mach-E.jpg/1280px-2021_Ford_Mustang_Mach-E.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/2021_Ford_Mustang_Mach-E_Standard_Range_Rear.jpg/1280px-2021_Ford_Mustang_Mach-E_Standard_Range_Rear.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Ford_Mustang_Mach_E%2C_England%2C_Right_Hand_Drive_2.jpg/1280px-Ford_Mustang_Mach_E%2C_England%2C_Right_Hand_Drive_2.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/2021_Ford_Mustang_Mach-E_Standard_Range_Interior.jpg/1280px-2021_Ford_Mustang_Mach-E_Standard_Range_Interior.jpg"
        ],
        "description": "The Mustang Mach-E — an electric performance SUV with unmistakable Mustang spirit.",
        "specifications": {
          "engine": "Extended-Range Electric Motor",
          "horsepower": "480",
          "transmission": "Single-speed automatic",
          "drivetrain": "All-wheel drive"
        },
        "highlights": [
          "480 HP Electric Performance",
          "Extended driving range",
          "Mustang-inspired design"
        ]
      },
      "gt": {
        "name": "Ford GT",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/2005_Ford_GT.jpg/1280px-2005_Ford_GT.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/2005_Ford_GT.jpg/1280px-2005_Ford_GT.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/2005_red_Ford_GT_rear.JPG/1280px-2005_red_Ford_GT_rear.JPG",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Fordgt_GB3000.jpg/1280px-Fordgt_GB3000.jpg",
          "https://upload.wikimedia.org/wikipedia/commons/1/10/Ford_GT_interior.jpg"
        ],
        "description": "The Ford GT — a Le Mans-inspired supercar shaped by racing technology.",
        "specifications": {
          "engine": "3.5L V6 EcoBoost Twin-Turbo",
          "horsepower": "660",
          "transmission": "7-speed dual-clutch",
          "drivetrain": "Rear-wheel drive"
        },
        "highlights": [
          "660 HP Twin-Turbo V6",
          "Carbon-fiber construction",
          "Le Mans-inspired aerodynamics"
        ]
      },
      "explorer": {
        "name": "Explorer ST",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/FORD_EXPLORER_%28U625%29_China_%283%29.jpg/1280px-FORD_EXPLORER_%28U625%29_China_%283%29.jpg",
        "gallery": [
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/FORD_EXPLORER_%28U625%29_China_%283%29.jpg/1280px-FORD_EXPLORER_%28U625%29_China_%283%29.jpg",
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/2002_Ford_Explorer_Sport_Trac_rear.jpg/1280px-2002_Ford_Explorer_Sport_Trac_rear.jpg",
          "https://upload.wikimedia.org/wikipedia/commons/a/ab/Side_View_of_Engine_of_2011_Ford_Explorer_%286615650593%29.jpg",
          "https://upload.wikimedia.org/wikipedia/commons/4/4b/Steering_Wheel_of_2011_Ford_Explorer_%286615647825%29.jpg"
        ],
        "description": "The Ford Explorer ST — a sporty SUV combining family practicality with strong performance.",
        "specifications": {
          "engine": "3.0L V6 Twin-Turbo",
          "horsepower": "400",
          "transmission": "10-speed automatic",
          "drivetrain": "All-wheel drive"
        },
        "highlights": [
          "400 HP Twin-Turbo V6",
          "Three-row versatility",
          "Sport-tuned suspension"
        ]
      }
    }
  }
};
