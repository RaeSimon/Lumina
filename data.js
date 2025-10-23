var APP_DATA = {
  "scenes": [
    {
      "id": "0-front-exterior",
      "name": "Front Exterior",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.2168267203335379,
          "pitch": 0.0959476426268111,
          "rotation": 0,
          "target": "1-porch"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-porch",
      "name": "Porch",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.1293879779024003,
          "pitch": 0.20816460502443235,
          "rotation": 0,
          "target": "2-foyer"
        },
        {
          "yaw": 1.6810188684948146,
          "pitch": 0.4004677863837678,
          "rotation": 0,
          "target": "0-front-exterior"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-foyer",
      "name": "Foyer",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.042685204073386274,
          "pitch": 0.2592311001858292,
          "rotation": 0,
          "target": "3-living"
        },
        {
          "yaw": 0.7818905589981924,
          "pitch": 0.38412686250596195,
          "rotation": 1.5707963267948966,
          "target": "1-porch"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-living",
      "name": "Living",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.005332137680632343,
          "pitch": 0.4748847908045768,
          "rotation": 0,
          "target": "6-dining"
        },
        {
          "yaw": -1.6595334392231855,
          "pitch": 0.08534817058280098,
          "rotation": 0,
          "target": "2-foyer"
        },
        {
          "yaw": -2.064474918884466,
          "pitch": 0.1563136409661503,
          "rotation": 4.71238898038469,
          "target": "1-porch"
        },
        {
          "yaw": -0.5890198567931559,
          "pitch": 0.31367606721950203,
          "rotation": 4.71238898038469,
          "target": "4-bedroom-view-00"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-bedroom-view-00",
      "name": "Bedroom View 00",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.33036791365976015,
          "pitch": 0.648274266254317,
          "rotation": 0,
          "target": "5-bedroom-view-01"
        },
        {
          "yaw": 2.6532754334853745,
          "pitch": 0.47869366033099325,
          "rotation": 0,
          "target": "6-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-bedroom-view-01",
      "name": "Bedroom View 01",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.17094074840440854,
          "pitch": 0.37129403444982323,
          "rotation": 0,
          "target": "4-bedroom-view-00"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-dining",
      "name": "Dining",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.023184080518214856,
          "pitch": 0.2551169435023404,
          "rotation": 0,
          "target": "7-kitchen"
        },
        {
          "yaw": 3.054476887573972,
          "pitch": 0.47407599787600674,
          "rotation": 0,
          "target": "3-living"
        },
        {
          "yaw": -2.3869124371735797,
          "pitch": 0.2195778960926802,
          "rotation": 1.5707963267948966,
          "target": "4-bedroom-view-00"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-kitchen",
      "name": "Kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.0128227760675816,
          "pitch": 0.5157733584682607,
          "rotation": 0,
          "target": "6-dining"
        },
        {
          "yaw": -3.0356805695353497,
          "pitch": 0.026174917495033867,
          "rotation": 1.5707963267948966,
          "target": "2-foyer"
        },
        {
          "yaw": -1.9548577671300862,
          "pitch": 0.0683546189821822,
          "rotation": 1.5707963267948966,
          "target": "8-bathroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-bathroom",
      "name": "Bathroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.7969262371740236,
          "pitch": -0.18575507781234535,
          "rotation": 0,
          "target": "7-kitchen"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
