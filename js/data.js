// CarElite — centralized car & brand data
// Every image URL below is preserved exactly from the original per-brand /
// per-model HTML files. No URLs were invented, downloaded, or replaced.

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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/E-Class/9790/1728652931654/front-left-side-47.jpg?imwidth=890&impolicy=resize",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/E-Class/9790/1728652931654/front-left-side-47.jpg?imwidth=890&impolicy=resize"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/S-Class/10853/1690451611932/front-left-side-47.jpg?imwidth=890&impolicy=resize",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/S-Class/10853/1690451611932/front-left-side-47.jpg?imwidth=890&impolicy=resize"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/GLE/11927/1724843429681/front-left-side-47.jpg?imwidth=890&impolicy=resize",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/GLE/11927/1724843429681/front-left-side-47.jpg?imwidth=890&impolicy=resize"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mercedes-Benz/GLC/9132/1691570604368/front-left-side-47.jpg?tr=w-664",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mercedes-Benz/GLC/9132/1691570604368/front-left-side-47.jpg?tr=w-664"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/Maybach-S-Class/10866/1690453886358/front-left-side-47.jpg?imwidth=890&impolicy=resize",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/Maybach-S-Class/10866/1690453886358/front-left-side-47.jpg?imwidth=890&impolicy=resize"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/M5-2025/11821/1719462197562/front-left-side-47.jpg?tr=w-664",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/M5-2025/11821/1719462197562/front-left-side-47.jpg?tr=w-664"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/M3/8048/1601034227530/front-left-side-47.jpg?tr=w-664",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/M3/8048/1601034227530/front-left-side-47.jpg?tr=w-664"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/X5-2023/10452/1688992642182/front-left-side-47.jpg?tr=w-664",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/X5-2023/10452/1688992642182/front-left-side-47.jpg?tr=w-664"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/Z4/10183/1685003672330/front-left-side-47.jpg?tr=w-664",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/Z4/10183/1685003672330/front-left-side-47.jpg?tr=w-664"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/7-Series/10575/1689671971561/front-left-side-47.jpg?tr=w-664",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/7-Series/10575/1689671971561/front-left-side-47.jpg?tr=w-664"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/X3/11819/1737265651680/front-left-side-47.jpg?tr=w-664",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/X3/11819/1737265651680/front-left-side-47.jpg?tr=w-664"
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
        "image": "https://nar.media.audi.com/is/image/audinar/nemo/us/models/R8/R8-Heritage/1920x1080_8-2017AudiR8V10plusexclusiveedition.jpg?width=1440",
        "gallery": [
          "https://nar.media.audi.com/is/image/audinar/nemo/us/models/R8/R8-Heritage/1920x1080_8-2017AudiR8V10plusexclusiveedition.jpg?width=1440"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/Audi/Q5/10556/1689594416925/front-left-side-47.jpg?tr=w-664",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/Audi/Q5/10556/1689594416925/front-left-side-47.jpg?tr=w-664"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/Audi/A6/10552/1708935437947/front-left-side-47.jpg?tr=w-664",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/Audi/A6/10552/1708935437947/front-left-side-47.jpg?tr=w-664"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/Audi/Q7/12198/1732789850926/front-left-side-47.jpg?tr=w-664",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/Audi/Q7/12198/1732789850926/front-left-side-47.jpg?tr=w-664"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/Audi/Q8/11087/1724325511830/front-left-side-47.jpg?tr=w-664",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/Audi/Q8/11087/1724325511830/front-left-side-47.jpg?tr=w-664"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/360x240/Audi/Audi-TT-2019/6515/1565674044206/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/360x240/Audi/Audi-TT-2019/6515/1565674044206/front-left-side-47.jpg"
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
        "image": "https://pictures.porsche.com/rtt/iris?COSY-EU-100-1711coMvsi60AAt5FwcmBEgA4qP8iBUDxPE3Cb9pNXkBuNYdMGF4tl3U0%25z8rMHIspMBvMZq6G5OtgSv31nBJaA4qh4NSEGewirQ91wRmWBi2Ch7gVdcQT3UlhDfluNspAnPpw2iZJyNZcsctBvoT%25Ff8dXFyg%25PED6uvqMN9nReRv%25o4y7z9V6F%25vUqJbspAnPT05iZJyNKA9ctBvoqwUf8dXFOcvPED6u%25bSN9jZsVu57Zx5%259BkWwDLFRfH438nhVEeZk",
        "gallery": [
          "https://pictures.porsche.com/rtt/iris?COSY-EU-100-1711coMvsi60AAt5FwcmBEgA4qP8iBUDxPE3Cb9pNXkBuNYdMGF4tl3U0%25z8rMHIspMBvMZq6G5OtgSv31nBJaA4qh4NSEGewirQ91wRmWBi2Ch7gVdcQT3UlhDfluNspAnPpw2iZJyNZcsctBvoT%25Ff8dXFyg%25PED6uvqMN9nReRv%25o4y7z9V6F%25vUqJbspAnPT05iZJyNKA9ctBvoqwUf8dXFOcvPED6u%25bSN9jZsVu57Zx5%259BkWwDLFRfH438nhVEeZk"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/Porsche/Cayenne-2024/9903/Porsche-Cayenne-2024-/1681882894783/front-left-side-47.jpg?tr=w-664",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/Porsche/Cayenne-2024/9903/Porsche-Cayenne-2024-/1681882894783/front-left-side-47.jpg?tr=w-664"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/Macan/10974/1690871596474/front-left-side-47.jpg?imwidth=890&impolicy=resize",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Porsche/Macan/10974/1690871596474/front-left-side-47.jpg?imwidth=890&impolicy=resize"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/Porsche/Taycan-2024/11515/1707404051019/front-left-side-47.jpg?tr=w-664",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/Porsche/Taycan-2024/11515/1707404051019/front-left-side-47.jpg?tr=w-664"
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
        "image": "https://pictures.porsche.com/rtt/iris?COSY-EU-100-1711coMvsi60AAt5FwcmBEgA4qP8iBUDxPE3Cb9pNXkBuNYdMGF4tl3U0%25z8rMHIspbWvanYb%255y%25oq%25vSTmjMXD4qAZeoNBPUSfUx4RmHlCgI7lu2dioCx3hQDcFGDZuWXsOWbteV6iTVSizhRc2sgCqA7fQi%25GOJUPYVgWTBsN5JUm2dioCOpWQDcFGuLuWgEfJqriE0rhWd3oYHcn7wZSgA9ElP5",
        "gallery": [
          "https://pictures.porsche.com/rtt/iris?COSY-EU-100-1711coMvsi60AAt5FwcmBEgA4qP8iBUDxPE3Cb9pNXkBuNYdMGF4tl3U0%25z8rMHIspbWvanYb%255y%25oq%25vSTmjMXD4qAZeoNBPUSfUx4RmHlCgI7lu2dioCx3hQDcFGDZuWXsOWbteV6iTVSizhRc2sgCqA7fQi%25GOJUPYVgWTBsN5JUm2dioCOpWQDcFGuLuWgEfJqriE0rhWd3oYHcn7wZSgA9ElP5"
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
        "image": "https://pictures.porsche.com/rtt/iris?COSY-EU-100-1711coMvsi60AAt5FwcmBEgA4qP8iBUDxPE3Cb9pNXkBuNYdMGF4tl3U0%25z8rMHIspbWvanYb%255y%25oq%25vSTmjMXD4qAZeoNBPUSfUx4RmHlCgI7Mg2dioC0OSQDcFGNxOYnfurMt95yPewlotCvNzxKEnGXoq1OaOJUPYDImTB8VuyY0oVk0DBRlqvzpQNqjdtAsvyJ5I",
        "gallery": [
          "https://pictures.porsche.com/rtt/iris?COSY-EU-100-1711coMvsi60AAt5FwcmBEgA4qP8iBUDxPE3Cb9pNXkBuNYdMGF4tl3U0%25z8rMHIspbWvanYb%255y%25oq%25vSTmjMXD4qAZeoNBPUSfUx4RmHlCgI7Mg2dioC0OSQDcFGNxOYnfurMt95yPewlotCvNzxKEnGXoq1OaOJUPYDImTB8VuyY0oVk0DBRlqvzpQNqjdtAsvyJ5I"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/Roma/7857/1591619120027/front-left-side-47.jpg?imwidth=890&impolicy=resize",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/Roma/7857/1591619120027/front-left-side-47.jpg?imwidth=890&impolicy=resize"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/F8-Tributo/7945/1598599471404/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/F8-Tributo/7945/1598599471404/front-left-side-47.jpg"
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
        "image": "https://imgd.aeplcdn.com/370x208/cw/ec/21101/Ferrari-488-Left-Front-Three-Quarter-61999.jpg?v=201711021421&q=80",
        "gallery": [
          "https://imgd.aeplcdn.com/370x208/cw/ec/21101/Ferrari-488-Left-Front-Three-Quarter-61999.jpg?v=201711021421&q=80"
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
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/Ferrari-Portofino/6172/1550828910903/front-left-side-47.jpg"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/812/7859/1591619494883/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/812/7859/1591619494883/front-left-side-47.jpg"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/SF90-Stradale/7858/1591619661237/front-left-side-47.jpg?imwidth=890&impolicy=resize",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Ferrari/SF90-Stradale/7858/1591619661237/front-left-side-47.jpg?imwidth=890&impolicy=resize"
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
          "https://stimg.cardekho.com/images/carexteriorimages/930x620/Lamborghini/Aventador/9170/1676530772968/front-left-side-47.jpg"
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
        "image": "https://images.hgmsites.net/hug/lamborghini-huracn-sterrato_100867221_h.jpg",
        "gallery": [
          "https://images.hgmsites.net/hug/lamborghini-huracn-sterrato_100867221_h.jpg"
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
        "image": "https://images.hgmsites.net/hug/2025-lamborghini-urus-se_100926980_h.webp",
        "gallery": [
          "https://images.hgmsites.net/hug/2025-lamborghini-urus-se_100926980_h.webp"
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
        "image": "https://images.hgmsites.net/hug/lamborghini_100714420_h.jpg",
        "gallery": [
          "https://images.hgmsites.net/hug/lamborghini_100714420_h.jpg"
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
        "image": "https://images.hgmsites.net/hug/lamborghini-countach-lpi-800-4_100802448_h.jpg",
        "gallery": [
          "https://images.hgmsites.net/hug/lamborghini-countach-lpi-800-4_100802448_h.jpg"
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
        "image": "https://images.hgmsites.net/lrg/lamborghini_100351006_l.jpg",
        "gallery": [
          "https://images.hgmsites.net/lrg/lamborghini_100351006_l.jpg"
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
        "image": "https://images.hgmsites.net/hug/2025-rolls-royce-phantom-dragon--china_100954503_h.webp",
        "gallery": [
          "https://images.hgmsites.net/hug/2025-rolls-royce-phantom-dragon--china_100954503_h.webp"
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
        "image": "https://images.hgmsites.net/hug/rolls-royce-ghost-series-ii_100944052_h.webp",
        "gallery": [
          "https://images.hgmsites.net/hug/rolls-royce-ghost-series-ii_100944052_h.webp"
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
        "image": "https://images.hgmsites.net/hug/2023-rolls-royce-black-badge-wraith-black-arrow_100878252_h.jpg",
        "gallery": [
          "https://images.hgmsites.net/hug/2023-rolls-royce-black-badge-wraith-black-arrow_100878252_h.jpg"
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
        "image": "https://images.hgmsites.net/hug/2020-rolls-royce-dawn-black-badge_100760951_h.jpg",
        "gallery": [
          "https://images.hgmsites.net/hug/2020-rolls-royce-dawn-black-badge_100760951_h.jpg"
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
        "image": "https://images.hgmsites.net/hug/2019-rolls-royce-cullinan_100674018_h.jpg",
        "gallery": [
          "https://images.hgmsites.net/hug/2019-rolls-royce-cullinan_100674018_h.jpg"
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
        "image": "https://images.hgmsites.net/hug/rolls-royce-droptail-arcadia_100919113_h.webp",
        "gallery": [
          "https://images.hgmsites.net/hug/rolls-royce-droptail-arcadia_100919113_h.webp"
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
        "image": "https://images.hgmsites.net/hug/2022-bentley-continental-gt-speed-at-comiso_100806352_h.jpg",
        "gallery": [
          "https://images.hgmsites.net/hug/2022-bentley-continental-gt-speed-at-comiso_100806352_h.jpg"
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
        "image": "https://images.hgmsites.net/hug/2022-bentley-flying-spur-hybrid-x-the-surgeon_100867771_h.jpg",
        "gallery": [
          "https://images.hgmsites.net/hug/2022-bentley-flying-spur-hybrid-x-the-surgeon_100867771_h.jpg"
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
        "image": "https://images.hgmsites.net/hug/new-bentley-bentayga-s_100792825_h.jpg",
        "gallery": [
          "https://images.hgmsites.net/hug/new-bentley-bentayga-s_100792825_h.jpg"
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
        "image": "https://images.hgmsites.net/hug/bentley-mulsanne-production-comes-to-an-end--june-2020_100750052_h.jpg",
        "gallery": [
          "https://images.hgmsites.net/hug/bentley-mulsanne-production-comes-to-an-end--june-2020_100750052_h.jpg"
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
        "image": "https://images.hgmsites.net/hug/teaser-for-updated-bentley-continental-gt-debuting-in-june-2024_100929846_h.webp",
        "gallery": [
          "https://images.hgmsites.net/hug/teaser-for-updated-bentley-continental-gt-debuting-in-june-2024_100929846_h.webp"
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
        "image": "https://images.hgmsites.net/hug/2021-bentley-bentayga-speed_100755854_h.jpg",
        "gallery": [
          "https://images.hgmsites.net/hug/2021-bentley-bentayga-speed_100755854_h.jpg"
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
        "image": "https://www.maserati.com/content/dam/maserati/2021/alfieri/hero/alfieri-hero.jpg",
        "gallery": [
          "https://www.maserati.com/content/dam/maserati/2021/alfieri/hero/alfieri-hero.jpg"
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
        "image": "https://www.maserati.com/content/dam/maserati/2021/levante/hero/levante-hero.jpg",
        "gallery": [
          "https://www.maserati.com/content/dam/maserati/2021/levante/hero/levante-hero.jpg"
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
        "image": "https://www.maserati.com/content/dam/maserati/2021/ghibli/hero/ghibli-hero.jpg",
        "gallery": [
          "https://www.maserati.com/content/dam/maserati/2021/ghibli/hero/ghibli-hero.jpg"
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
        "image": "https://www.maserati.com/content/dam/maserati/2021/quattroporte/hero/quattroporte-hero.jpg",
        "gallery": [
          "https://www.maserati.com/content/dam/maserati/2021/quattroporte/hero/quattroporte-hero.jpg"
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
        "image": "https://www.maserati.com/content/dam/maserati/2021/granturismo/hero/granturismo-hero.jpg",
        "gallery": [
          "https://www.maserati.com/content/dam/maserati/2021/granturismo/hero/granturismo-hero.jpg"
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
        "image": "https://www.maserati.com/content/dam/maserati/2021/mc20/hero/mc20-hero.jpg",
        "gallery": [
          "https://www.maserati.com/content/dam/maserati/2021/mc20/hero/mc20-hero.jpg"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/the-new-aston-martin-db12-09-646d7880a83c3.jpg?crop=0.755xw:1.00xh;0.0308xw,0&resize=768:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/the-new-aston-martin-db12-09-646d7880a83c3.jpg?crop=0.755xw:1.00xh;0.0308xw,0&resize=768:*"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/the-new-aston-martin-db12-09-646d7880a83c3.jpg?crop=0.755xw:1.00xh;0.0308xw,0&resize=768:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/the-new-aston-martin-db12-09-646d7880a83c3.jpg?crop=0.755xw:1.00xh;0.0308xw,0&resize=768:*"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/the-new-aston-martin-db12-09-646d7880a83c3.jpg?crop=0.755xw:1.00xh;0.0308xw,0&resize=768:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/the-new-aston-martin-db12-09-646d7880a83c3.jpg?crop=0.755xw:1.00xh;0.0308xw,0&resize=768:*"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/the-new-aston-martin-db12-09-646d7880a83c3.jpg?crop=0.755xw:1.00xh;0.0308xw,0&resize=768:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/the-new-aston-martin-db12-09-646d7880a83c3.jpg?crop=0.755xw:1.00xh;0.0308xw,0&resize=768:*"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/the-new-aston-martin-db12-09-646d7880a83c3.jpg?crop=0.755xw:1.00xh;0.0308xw,0&resize=768:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/the-new-aston-martin-db12-09-646d7880a83c3.jpg?crop=0.755xw:1.00xh;0.0308xw,0&resize=768:*"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/the-new-aston-martin-db12-09-646d7880a83c3.jpg?crop=0.755xw:1.00xh;0.0308xw,0&resize=768:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/the-new-aston-martin-db12-09-646d7880a83c3.jpg?crop=0.755xw:1.00xh;0.0308xw,0&resize=768:*"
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
        "image": "https://en.wikipedia.org/wiki/Special:FilePath/McLaren%20720S%20Orange.jpg",
        "gallery": [
          "https://en.wikipedia.org/wiki/Special:FilePath/McLaren%20720S%20Orange.jpg"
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
        "image": "https://en.wikipedia.org/wiki/Special:FilePath/McLaren%20720S%20Orange.jpg",
        "gallery": [
          "https://en.wikipedia.org/wiki/Special:FilePath/McLaren%20720S%20Orange.jpg"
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
        "image": "https://en.wikipedia.org/wiki/Special:FilePath/McLaren%20720S%20Orange.jpg",
        "gallery": [
          "https://en.wikipedia.org/wiki/Special:FilePath/McLaren%20720S%20Orange.jpg"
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
        "image": "https://en.wikipedia.org/wiki/Special:FilePath/McLaren%20720S%20Orange.jpg",
        "gallery": [
          "https://en.wikipedia.org/wiki/Special:FilePath/McLaren%20720S%20Orange.jpg"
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
        "image": "https://en.wikipedia.org/wiki/Special:FilePath/McLaren%20720S%20Orange.jpg",
        "gallery": [
          "https://en.wikipedia.org/wiki/Special:FilePath/McLaren%20720S%20Orange.jpg"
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
        "image": "https://en.wikipedia.org/wiki/Special:FilePath/McLaren%20720S%20Orange.jpg",
        "gallery": [
          "https://en.wikipedia.org/wiki/Special:FilePath/McLaren%20720S%20Orange.jpg"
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
        "image": "https://en.wikipedia.org/wiki/Special:FilePath/Bugatti%20Chiron%202017.jpg",
        "gallery": [
          "https://en.wikipedia.org/wiki/Special:FilePath/Bugatti%20Chiron%202017.jpg"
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
        "image": "https://images.drivespark.com/600x400/ph-big/2018/08/bugatti-divo-exterior-2.jpg",
        "gallery": [
          "https://images.drivespark.com/600x400/ph-big/2018/08/bugatti-divo-exterior-2.jpg"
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
        "image": "https://images.drivespark.com/600x400/ph-big/2018/08/bugatti-divo-exterior-2.jpg",
        "gallery": [
          "https://images.drivespark.com/600x400/ph-big/2018/08/bugatti-divo-exterior-2.jpg"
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
        "image": "https://images.drivespark.com/600x400/ph-big/2018/08/bugatti-divo-exterior-2.jpg",
        "gallery": [
          "https://images.drivespark.com/600x400/ph-big/2018/08/bugatti-divo-exterior-2.jpg"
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
        "image": "https://en.wikipedia.org/wiki/Special:FilePath/Bugatti%20Chiron%20Pur%20Sport.jpg",
        "gallery": [
          "https://en.wikipedia.org/wiki/Special:FilePath/Bugatti%20Chiron%20Pur%20Sport.jpg"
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
        "image": "https://images.drivespark.com/600x400/ph-big/2018/08/bugatti-divo-exterior-2.jpg",
        "gallery": [
          "https://images.drivespark.com/600x400/ph-big/2018/08/bugatti-divo-exterior-2.jpg"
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
        "image": "https://robbreport.com/wp-content/uploads/2025/02/17367-152-e1740152503900.jpg?w=1024",
        "gallery": [
          "https://robbreport.com/wp-content/uploads/2025/02/17367-152-e1740152503900.jpg?w=1024"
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
        "image": "https://robbreport.com/wp-content/uploads/2025/02/17367-152-e1740152503900.jpg?w=1024",
        "gallery": [
          "https://robbreport.com/wp-content/uploads/2025/02/17367-152-e1740152503900.jpg?w=1024"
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
        "image": "https://robbreport.com/wp-content/uploads/2025/02/17367-152-e1740152503900.jpg?w=1024",
        "gallery": [
          "https://robbreport.com/wp-content/uploads/2025/02/17367-152-e1740152503900.jpg?w=1024"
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
        "image": "https://en.wikipedia.org/wiki/Special:FilePath/2012%20Land%20Rover%20Defender%2090%20%28L316%20MY12%29%203-door%20wagon%20%2816084089836%29.jpg",
        "gallery": [
          "https://en.wikipedia.org/wiki/Special:FilePath/2012%20Land%20Rover%20Defender%2090%20%28L316%20MY12%29%203-door%20wagon%20%2816084089836%29.jpg"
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
        "image": "https://robbreport.com/wp-content/uploads/2025/02/17367-152-e1740152503900.jpg?w=1024",
        "gallery": [
          "https://robbreport.com/wp-content/uploads/2025/02/17367-152-e1740152503900.jpg?w=1024"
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
        "image": "https://en.wikipedia.org/wiki/Special:FilePath/Range%20Rover%20Evoque%20%28L551%29%201X7A1765.jpg",
        "gallery": [
          "https://en.wikipedia.org/wiki/Special:FilePath/Range%20Rover%20Evoque%20%28L551%29%201X7A1765.jpg"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Thar-ROXX/8438/1723692413550/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Thar-ROXX/8438/1723692413550/front-left-side-47.jpg"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Thar-ROXX/8438/1723692413550/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Thar-ROXX/8438/1723692413550/front-left-side-47.jpg"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Thar-ROXX/8438/1723692413550/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Thar-ROXX/8438/1723692413550/front-left-side-47.jpg"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Thar-ROXX/8438/1723692413550/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Thar-ROXX/8438/1723692413550/front-left-side-47.jpg"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Thar-ROXX/8438/1723692413550/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Thar-ROXX/8438/1723692413550/front-left-side-47.jpg"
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
        "image": "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Thar-ROXX/8438/1723692413550/front-left-side-47.jpg",
        "gallery": [
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Thar-ROXX/8438/1723692413550/front-left-side-47.jpg"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/2024-toyota-land-cruiser-1958-001-64c92cea42d23.jpg?crop=0.389xw:0.538xh;0.326xw,0.223xh&resize=640:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/2024-toyota-land-cruiser-1958-001-64c92cea42d23.jpg?crop=0.389xw:0.538xh;0.326xw,0.223xh&resize=640:*"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/2024-toyota-land-cruiser-1958-001-64c92cea42d23.jpg?crop=0.389xw:0.538xh;0.326xw,0.223xh&resize=640:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/2024-toyota-land-cruiser-1958-001-64c92cea42d23.jpg?crop=0.389xw:0.538xh;0.326xw,0.223xh&resize=640:*"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/2024-toyota-land-cruiser-1958-001-64c92cea42d23.jpg?crop=0.389xw:0.538xh;0.326xw,0.223xh&resize=640:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/2024-toyota-land-cruiser-1958-001-64c92cea42d23.jpg?crop=0.389xw:0.538xh;0.326xw,0.223xh&resize=640:*"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/2024-toyota-land-cruiser-1958-001-64c92cea42d23.jpg?crop=0.389xw:0.538xh;0.326xw,0.223xh&resize=640:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/2024-toyota-land-cruiser-1958-001-64c92cea42d23.jpg?crop=0.389xw:0.538xh;0.326xw,0.223xh&resize=640:*"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/2024-toyota-land-cruiser-1958-001-64c92cea42d23.jpg?crop=0.389xw:0.538xh;0.326xw,0.223xh&resize=640:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/2024-toyota-land-cruiser-1958-001-64c92cea42d23.jpg?crop=0.389xw:0.538xh;0.326xw,0.223xh&resize=640:*"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/2024-toyota-land-cruiser-1958-001-64c92cea42d23.jpg?crop=0.389xw:0.538xh;0.326xw,0.223xh&resize=640:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/2024-toyota-land-cruiser-1958-001-64c92cea42d23.jpg?crop=0.389xw:0.538xh;0.326xw,0.223xh&resize=640:*"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/2024-nissan-gt-r-102-1673621282.jpg?crop=1xw:1xh;center,top&resize=980:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/2024-nissan-gt-r-102-1673621282.jpg?crop=1xw:1xh;center,top&resize=980:*"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/2024-nissan-gt-r-102-1673621282.jpg?crop=1xw:1xh;center,top&resize=980:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/2024-nissan-gt-r-102-1673621282.jpg?crop=1xw:1xh;center,top&resize=980:*"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/2024-nissan-gt-r-102-1673621282.jpg?crop=1xw:1xh;center,top&resize=980:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/2024-nissan-gt-r-102-1673621282.jpg?crop=1xw:1xh;center,top&resize=980:*"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/2024-nissan-gt-r-102-1673621282.jpg?crop=1xw:1xh;center,top&resize=980:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/2024-nissan-gt-r-102-1673621282.jpg?crop=1xw:1xh;center,top&resize=980:*"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/2024-nissan-gt-r-102-1673621282.jpg?crop=1xw:1xh;center,top&resize=980:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/2024-nissan-gt-r-102-1673621282.jpg?crop=1xw:1xh;center,top&resize=980:*"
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
        "image": "https://hips.hearstapps.com/hmg-prod/images/2024-nissan-gt-r-102-1673621282.jpg?crop=1xw:1xh;center,top&resize=980:*",
        "gallery": [
          "https://hips.hearstapps.com/hmg-prod/images/2024-nissan-gt-r-102-1673621282.jpg?crop=1xw:1xh;center,top&resize=980:*"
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
        "image": "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Koenigsegg Jesko — an uncompromising hypercar built for extreme speed.",
        "specifications": { "engine": "5.0L V8 Twin-Turbo", "horsepower": "1600", "transmission": "9-speed Light Speed Transmission", "drivetrain": "Rear-wheel drive" },
        "highlights": ["1600 HP V8 Engine", "Extreme aerodynamic design", "Carbon-fiber construction"]
      },
      "gemera": {
        "name": "Gemera",
        "image": "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Koenigsegg Gemera — a powerful grand tourer combining hypercar speed with four-seat comfort.",
        "specifications": { "engine": "2.0L Three-Cylinder Hybrid", "horsepower": "1400", "transmission": "HydraCoup direct drive", "drivetrain": "All-wheel drive" },
        "highlights": ["1400 HP Hybrid Powertrain", "Four-seat grand tourer", "All-wheel steering"]
      },
      "regera": {
        "name": "Regera",
        "image": "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Koenigsegg Regera — a grand touring hypercar with seamless hybrid power.",
        "specifications": { "engine": "5.0L V8 Hybrid", "horsepower": "1500", "transmission": "Direct drive", "drivetrain": "Rear-wheel drive" },
        "highlights": ["1500 HP Hybrid Powertrain", "Direct-drive transmission", "Luxury grand touring cabin"]
      },
      "agera-rs": {
        "name": "Agera RS",
        "image": "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Koenigsegg Agera RS — a lightweight hypercar built for record-setting performance.",
        "specifications": { "engine": "5.0L V8 Twin-Turbo", "horsepower": "1160", "transmission": "7-speed automated manual", "drivetrain": "Rear-wheel drive" },
        "highlights": ["1160 HP V8 Engine", "Carbon-fiber monocoque", "Active aerodynamic package"]
      },
      "cc850": {
        "name": "CC850",
        "image": "https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Koenigsegg CC850 — a limited celebration of driver-focused engineering.",
        "specifications": { "engine": "5.0L V8 Twin-Turbo", "horsepower": "1385", "transmission": "Engage Shift System", "drivetrain": "Rear-wheel drive" },
        "highlights": ["1385 HP V8 Engine", "Selectable manual-style shifting", "Limited production"]
      },
      "one-1": {
        "name": "One:1",
        "image": "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Koenigsegg One:1 — an iconic megacar defined by its perfect power-to-weight ratio.",
        "specifications": { "engine": "5.0L V8 Twin-Turbo", "horsepower": "1360", "transmission": "7-speed automated manual", "drivetrain": "Rear-wheel drive" },
        "highlights": ["1360 HP V8 Engine", "One-to-one power-to-weight ratio", "Track-focused chassis"]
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
        "image": "https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Pagani Huayra — handcrafted Italian artistry shaped by aerodynamic performance.",
        "specifications": { "engine": "6.0L V12 Twin-Turbo", "horsepower": "827", "transmission": "7-speed automated manual", "drivetrain": "Rear-wheel drive" },
        "highlights": ["827 HP V12 Engine", "Handcrafted Italian design", "Active aerodynamics"]
      },
      "utopia": {
        "name": "Utopia",
        "image": "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Pagani Utopia — a hand-built V12 grand tourer shaped by purity and craftsmanship.",
        "specifications": { "engine": "6.0L V12 Twin-Turbo", "horsepower": "852", "transmission": "7-speed manual", "drivetrain": "Rear-wheel drive" },
        "highlights": ["852 HP V12 Engine", "Hand-built carbon-titanium chassis", "Seven-speed manual gearbox"]
      },
      "zonda": {
        "name": "Zonda",
        "image": "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Pagani Zonda — the legendary beginning of Pagani hypercar craftsmanship.",
        "specifications": { "engine": "7.3L V12", "horsepower": "547", "transmission": "6-speed manual", "drivetrain": "Rear-wheel drive" },
        "highlights": ["547 HP V12 Engine", "Hand-finished interior", "Carbon-fiber bodywork"]
      },
      "huayra-roadster": {
        "name": "Huayra Roadster",
        "image": "https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Pagani Huayra Roadster — open-air performance with sculptural Italian design.",
        "specifications": { "engine": "6.0L V12 Twin-Turbo", "horsepower": "764", "transmission": "7-speed automated manual", "drivetrain": "Rear-wheel drive" },
        "highlights": ["764 HP V12 Engine", "Active aerodynamic flaps", "Removable roof panels"]
      },
      "imola": {
        "name": "Imola",
        "image": "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Pagani Imola — a rare track-inspired hypercar with uncompromising aerodynamics.",
        "specifications": { "engine": "6.0L V12 Twin-Turbo", "horsepower": "827", "transmission": "7-speed automated manual", "drivetrain": "Rear-wheel drive" },
        "highlights": ["827 HP V12 Engine", "Advanced carbon-fiber body", "Track-developed aerodynamics"]
      },
      "utopia-roadster": {
        "name": "Utopia Roadster",
        "image": "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Pagani Utopia Roadster — an open-top expression of handcrafted performance.",
        "specifications": { "engine": "6.0L V12 Twin-Turbo", "horsepower": "852", "transmission": "7-speed manual", "drivetrain": "Rear-wheel drive" },
        "highlights": ["852 HP V12 Engine", "Open-top grand touring", "Handcrafted carbon-titanium structure"]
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
        "image": "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Lotus Emira — a focused sports car with lightweight handling and timeless design.",
        "specifications": { "engine": "3.5L V6 Supercharged", "horsepower": "400", "transmission": "6-speed manual", "drivetrain": "Rear-wheel drive" },
        "highlights": ["400 HP Supercharged V6", "Lightweight chassis", "Driver-focused handling"]
      },
      "evija": {
        "name": "Evija",
        "image": "https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Lotus Evija — an all-electric hypercar built around lightness, speed, and precision.",
        "specifications": { "engine": "Four-Motor Electric Powertrain", "horsepower": "1972", "transmission": "Single-speed automatic", "drivetrain": "All-wheel drive" },
        "highlights": ["1972 HP Electric Powertrain", "Carbon-fiber monocoque", "Advanced active aerodynamics"]
      },
      "elise": {
        "name": "Elise",
        "image": "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Lotus Elise — a lightweight sports car celebrated for pure responsive handling.",
        "specifications": { "engine": "1.8L Supercharged Four-Cylinder", "horsepower": "217", "transmission": "6-speed manual", "drivetrain": "Rear-wheel drive" },
        "highlights": ["217 HP Supercharged Engine", "Ultra-lightweight construction", "Pure sports-car handling"]
      },
      "exige": {
        "name": "Exige",
        "image": "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Lotus Exige — a focused road and track car with sharp aerodynamic balance.",
        "specifications": { "engine": "3.5L V6 Supercharged", "horsepower": "430", "transmission": "6-speed manual", "drivetrain": "Rear-wheel drive" },
        "highlights": ["430 HP Supercharged V6", "Motorsport-inspired chassis", "Lightweight performance"]
      },
      "esprit": {
        "name": "Emira GT4",
        "image": "https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Lotus Emira GT4 — a competition-bred expression of modern Lotus performance.",
        "specifications": { "engine": "3.5L V6 Supercharged", "horsepower": "400", "transmission": "6-speed sequential", "drivetrain": "Rear-wheel drive" },
        "highlights": ["400 HP V6 Engine", "GT4 racing specification", "Competition aerodynamics"]
      },
      "eletre": {
        "name": "Eletre",
        "image": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Lotus Eletre — an electric hyper-SUV blending everyday space with Lotus agility.",
        "specifications": { "engine": "Dual-Motor Electric Powertrain", "horsepower": "603", "transmission": "Single-speed automatic", "drivetrain": "All-wheel drive" },
        "highlights": ["603 HP Electric Powertrain", "Performance SUV design", "Intelligent all-wheel drive"]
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
        "image": "https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Genesis G90 — refined executive luxury with effortless power and comfort.",
        "specifications": { "engine": "3.5L V6 Twin-Turbo", "horsepower": "409", "transmission": "8-speed automatic", "drivetrain": "All-wheel drive" },
        "highlights": ["409 HP Twin-Turbo V6", "Executive cabin comfort", "Advanced driver assistance"]
      },
      "gv80": {
        "name": "GV80",
        "image": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Genesis GV80 — a refined luxury SUV with confident performance and elegant design.",
        "specifications": { "engine": "3.5L V6 Twin-Turbo", "horsepower": "375", "transmission": "8-speed automatic", "drivetrain": "All-wheel drive" },
        "highlights": ["375 HP Twin-Turbo V6", "Premium SUV comfort", "Intelligent all-wheel drive"]
      },
      "g80": {
        "name": "G80",
        "image": "https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Genesis G80 — a sophisticated sports sedan with effortless executive comfort.",
        "specifications": { "engine": "3.5L V6 Twin-Turbo", "horsepower": "375", "transmission": "8-speed automatic", "drivetrain": "All-wheel drive" },
        "highlights": ["375 HP Twin-Turbo V6", "Elegant sports sedan", "Premium technology suite"]
      },
      "gv70": {
        "name": "GV70",
        "image": "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Genesis GV70 — a compact luxury SUV with confident performance and comfort.",
        "specifications": { "engine": "3.5L V6 Twin-Turbo", "horsepower": "375", "transmission": "8-speed automatic", "drivetrain": "All-wheel drive" },
        "highlights": ["375 HP Twin-Turbo V6", "Compact luxury SUV", "Adaptive suspension"]
      },
      "electrified-g80": {
        "name": "Electrified G80",
        "image": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Electrified G80 — silent electric performance with signature Genesis refinement.",
        "specifications": { "engine": "Dual-Motor Electric Powertrain", "horsepower": "365", "transmission": "Single-speed automatic", "drivetrain": "All-wheel drive" },
        "highlights": ["365 HP Electric Powertrain", "Luxury electric sedan", "Fast charging capability"]
      },
      "gv60": {
        "name": "GV60",
        "image": "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Genesis GV60 — an expressive electric crossover with agile performance.",
        "specifications": { "engine": "Dual-Motor Electric Powertrain", "horsepower": "483", "transmission": "Single-speed automatic", "drivetrain": "All-wheel drive" },
        "highlights": ["483 HP Electric Powertrain", "Performance electric crossover", "Advanced digital cockpit"]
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
        "image": "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Ford Mustang GT — an iconic performance coupe with unmistakable character.",
        "specifications": { "engine": "5.0L V8", "horsepower": "480", "transmission": "6-speed manual", "drivetrain": "Rear-wheel drive" },
        "highlights": ["480 HP V8 Engine", "Iconic Mustang design", "Track-ready performance"]
      },
      "raptor": {
        "name": "F-150 Raptor",
        "image": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Ford F-150 Raptor — high-performance off-road capability with everyday versatility.",
        "specifications": { "engine": "3.5L V6 Twin-Turbo", "horsepower": "450", "transmission": "10-speed automatic", "drivetrain": "Four-wheel drive" },
        "highlights": ["450 HP Twin-Turbo V6", "FOX off-road suspension", "Terrain management system"]
      },
      "bronco": {
        "name": "Bronco",
        "image": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Ford Bronco — a legendary off-road SUV built for open-air adventure.",
        "specifications": { "engine": "2.7L V6 Twin-Turbo", "horsepower": "330", "transmission": "10-speed automatic", "drivetrain": "Four-wheel drive" },
        "highlights": ["330 HP Twin-Turbo V6", "G.O.A.T. terrain modes", "Removable roof and doors"]
      },
      "mach-e": {
        "name": "Mustang Mach-E",
        "image": "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Mustang Mach-E — an electric performance SUV with unmistakable Mustang spirit.",
        "specifications": { "engine": "Extended-Range Electric Motor", "horsepower": "480", "transmission": "Single-speed automatic", "drivetrain": "All-wheel drive" },
        "highlights": ["480 HP Electric Performance", "Extended driving range", "Mustang-inspired design"]
      },
      "gt": {
        "name": "Ford GT",
        "image": "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Ford GT — a Le Mans-inspired supercar shaped by racing technology.",
        "specifications": { "engine": "3.5L V6 EcoBoost Twin-Turbo", "horsepower": "660", "transmission": "7-speed dual-clutch", "drivetrain": "Rear-wheel drive" },
        "highlights": ["660 HP Twin-Turbo V6", "Carbon-fiber construction", "Le Mans-inspired aerodynamics"]
      },
      "explorer": {
        "name": "Explorer ST",
        "image": "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&q=80&w=1200",
        "gallery": ["https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&q=80&w=1200"],
        "description": "The Ford Explorer ST — a sporty SUV combining family practicality with strong performance.",
        "specifications": { "engine": "3.0L V6 Twin-Turbo", "horsepower": "400", "transmission": "10-speed automatic", "drivetrain": "All-wheel drive" },
        "highlights": ["400 HP Twin-Turbo V6", "Three-row versatility", "Sport-tuned suspension"]
      }
    }
  }
};
