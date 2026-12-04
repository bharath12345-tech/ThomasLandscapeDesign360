var APP_DATA = {
  "scenes": [
    {
      "id": "0-entry",
      "name": "ENTRY",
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
          "yaw": 0.08172093317485718,
          "pitch": 0.03937184394666993,
          "rotation": 0,
          "target": "1-security-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-security-",
      "name": "SECURITY ",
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
          "yaw": -2.838922413955352,
          "pitch": 0.2807063154158911,
          "rotation": 0,
          "target": "0-entry"
        },
        {
          "yaw": 0.7640614074669596,
          "pitch": 0.023862951421568468,
          "rotation": 0,
          "target": "2-ramp-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-ramp-1",
      "name": "RAMP 1",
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
          "yaw": 1.3492697565995844,
          "pitch": 0.2882394358350595,
          "rotation": 0,
          "target": "1-security-"
        },
        {
          "yaw": 0.05323648536383452,
          "pitch": -0.031444610745843704,
          "rotation": 0,
          "target": "3-ramp-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-ramp-2",
      "name": "RAMP 2",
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
          "yaw": -0.17724192562489982,
          "pitch": -0.13358597293750663,
          "rotation": 0,
          "target": "4-cascade-step-1"
        },
        {
          "yaw": 0.6864552197011875,
          "pitch": 0.034338719957453634,
          "rotation": 0,
          "target": "12-ramp-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-cascade-step-1",
      "name": "CASCADE STEP 1",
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
          "yaw": -2.7099803338022603,
          "pitch": 0.5316494152186557,
          "rotation": 0,
          "target": "3-ramp-2"
        },
        {
          "yaw": -0.29833594564566823,
          "pitch": 0.004619070853415508,
          "rotation": 0,
          "target": "5-cascade-step-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-cascade-step-2",
      "name": "CASCADE STEP 2",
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
          "yaw": 1.9728828321399448,
          "pitch": 0.6341766984939579,
          "rotation": 0,
          "target": "4-cascade-step-1"
        },
        {
          "yaw": 0,
          "pitch": 0,
          "rotation": 0,
          "target": "6-cascade"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-cascade",
      "name": "CASCADE",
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
          "yaw": 2.052398313054529,
          "pitch": 0.5375424096787604,
          "rotation": 0,
          "target": "5-cascade-step-2"
        },
        {
          "yaw": 0.19083937176363364,
          "pitch": 0.25997261650240944,
          "rotation": 0,
          "target": "7-cascade-step-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-cascade-step-3",
      "name": "CASCADE STEP 3",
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
        "yaw": -1.0859942906884967,
        "pitch": -0.04203575523967551,
        "fov": 1.35820747241737
      },
      "linkHotspots": [
        {
          "yaw": -2.8430927336814413,
          "pitch": 0.14642487077310662,
          "rotation": 0,
          "target": "6-cascade"
        },
        {
          "yaw": -1.2818495988127623,
          "pitch": -0.11083306298031737,
          "rotation": 0,
          "target": "8-cascade-step-4"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-cascade-step-4",
      "name": "CASCADE STEP 4",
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
          "yaw": -0.9812017882219806,
          "pitch": 0.6906981980508071,
          "rotation": 0,
          "target": "7-cascade-step-3"
        },
        {
          "yaw": 2.1833996697791846,
          "pitch": -0.06912752069763073,
          "rotation": 0,
          "target": "9-parking-landing"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-parking-landing",
      "name": "PARKING LANDING",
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
          "yaw": -0.3322844304704766,
          "pitch": 0.6688917448241121,
          "rotation": 0,
          "target": "8-cascade-step-4"
        },
        {
          "yaw": -2.625611994612605,
          "pitch": 0.26204209620004626,
          "rotation": 0,
          "target": "10-parking"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-parking",
      "name": "PARKING",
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
          "yaw": 1.1610111419257265,
          "pitch": 0.15003859072749393,
          "rotation": 0,
          "target": "9-parking-landing"
        },
        {
          "yaw": -1.3485524184251982,
          "pitch": 0.22598495281006947,
          "rotation": 0,
          "target": "11-residence"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-residence",
      "name": "RESIDENCE",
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
          "yaw": 1.0147242699659778,
          "pitch": 0.13575671092371522,
          "rotation": 0,
          "target": "10-parking"
        },
        {
          "yaw": -0.15203770901064928,
          "pitch": 0.3552141641918123,
          "rotation": 0,
          "target": "12-ramp-3"
        },
        {
          "yaw": 2.0125135751240553,
          "pitch": -0.2741520895673215,
          "rotation": 0,
          "target": "13-pool"
        },
        {
          "yaw": 2.7603198453158546,
          "pitch": -0.36175960330810497,
          "rotation": 0,
          "target": "14-ground-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-ramp-3",
      "name": "RAMP 3",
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
          "yaw": 0.05102895930949458,
          "pitch": -0.13663983526857493,
          "rotation": 0,
          "target": "11-residence"
        },
        {
          "yaw": 3.1351897838345035,
          "pitch": 0.3452378056925056,
          "rotation": 0,
          "target": "3-ramp-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-pool",
      "name": "POOL",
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
          "yaw": 0.040832877863675066,
          "pitch": 0.5051003681420312,
          "rotation": 0,
          "target": "11-residence"
        },
        {
          "yaw": -1.1699853795722923,
          "pitch": 0.12032740888956184,
          "rotation": 0,
          "target": "14-ground-floor"
        },
        {
          "yaw": -2.228422777352625,
          "pitch": 0.14133155293909283,
          "rotation": 0,
          "target": "15-backside"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-ground-floor",
      "name": "GROUND FLOOR",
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
          "yaw": 1.6764761317326755,
          "pitch": 0.12720787974000913,
          "rotation": 0,
          "target": "15-backside"
        },
        {
          "yaw": -0.3409223208753023,
          "pitch": 0.5117180362497393,
          "rotation": 0,
          "target": "11-residence"
        },
        {
          "yaw": 0.5605206988592748,
          "pitch": 0.13078299683400552,
          "rotation": 0,
          "target": "13-pool"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-backside",
      "name": "BACKSIDE",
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
          "yaw": -1.0541625730363506,
          "pitch": 0.33207882470076555,
          "rotation": 0,
          "target": "14-ground-floor"
        },
        {
          "yaw": 0.10344461185784937,
          "pitch": -0.10157371416886818,
          "rotation": 0,
          "target": "16-backside-step-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-backside-step-1",
      "name": "BACKSIDE STEP 1",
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
          "yaw": -2.84280307789175,
          "pitch": 0.45780855014817234,
          "rotation": 0,
          "target": "15-backside"
        },
        {
          "yaw": 0.21899840744409538,
          "pitch": -0.020374810668048582,
          "rotation": 0,
          "target": "17-backside-landing"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "17-backside-landing",
      "name": "BACKSIDE LANDING",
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
          "yaw": 0.00008017285943218155,
          "pitch": 0.5238979842478688,
          "rotation": 0,
          "target": "16-backside-step-1"
        },
        {
          "yaw": 1.9680908227303657,
          "pitch": 0.03484296262561948,
          "rotation": 0,
          "target": "18-backside-step-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "18-backside-step-2",
      "name": "BACKSIDE STEP 2",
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
          "yaw": -1.0501510415836908,
          "pitch": 0.4427144117701207,
          "rotation": 0,
          "target": "17-backside-landing"
        },
        {
          "yaw": -3.1378968951521635,
          "pitch": -0.24870667775740252,
          "rotation": 0,
          "target": "19-backside-step-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "19-backside-step-3",
      "name": "BACKSIDE STEP 3",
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
          "yaw": 0.11967590157127717,
          "pitch": 0.6005928874695456,
          "rotation": 0,
          "target": "18-backside-step-2"
        },
        {
          "yaw": -2.425626751514317,
          "pitch": 0.1584920422372047,
          "rotation": 0,
          "target": "0-entry"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "THOMAD VAGAMON",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
