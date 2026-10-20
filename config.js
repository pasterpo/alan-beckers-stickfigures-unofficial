const STICKMAN_CONFIG = {
  "meta": {
    "sourceActions": "conf/actions.xml",
    "sourceBehaviors": "conf/behaviors.xml"
  },
  "actionsXml": {
    "tag": "Mascot",
    "attrs": {
      "schemaLocation": "http://www.group-finity.com/Mascot Mascot.xsd"
    },
    "children": [
      {
        "tag": "ActionList",
        "children": [
          {
            "tag": "Action",
            "attrs": {
              "Name": "Look",
              "Type": "Embedded",
              "Class": "com.group_finity.mascot.action.Look"
            }
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Offset",
              "Type": "Embedded",
              "Class": "com.group_finity.mascot.action.Offset"
            }
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Stand",
              "Type": "Stay",
              "BorderType": "Floor"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime1.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "250"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Walk",
              "Type": "Move",
              "BorderType": "Floor"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime1.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-2,0",
                      "Duration": "6"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime2.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-2,0",
                      "Duration": "6"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime1.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-2,0",
                      "Duration": "6"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime3.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-2,0",
                      "Duration": "6"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Run",
              "Type": "Move",
              "BorderType": "Floor"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime1.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-4,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime2.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-4,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime1.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-4,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime3.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-4,0",
                      "Duration": "2"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Dash",
              "Type": "Move",
              "BorderType": "Floor"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime1.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-8,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime2.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-8,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime1.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-8,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime3.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-8,0",
                      "Duration": "2"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Sit",
              "Type": "Stay",
              "BorderType": "Floor"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime11.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "250"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "SitAndLookUp",
              "Type": "Stay",
              "BorderType": "Floor"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime26.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "250"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "SitAndLookAtMouse",
              "Type": "Stay",
              "BorderType": "Floor"
            },
            "children": [
              {
                "tag": "Animation",
                "attrs": {
                  "Condition": "#{mascot.environment.cursor.y < mascot.environment.screen.height/2}"
                },
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime26.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "250"
                    }
                  }
                ]
              },
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime11.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "250"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "SitAndSpinHeadAction",
              "Type": "Animate",
              "BorderType": "Floor"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime26.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime15.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime27.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime16.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime28.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime17.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime29.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime11.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "SitWithLegsUp",
              "Type": "Stay",
              "BorderType": "Floor"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime30.png",
                      "ImageAnchor": "64,112",
                      "Velocity": "0,0",
                      "Duration": "250"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "SitWithLegsDown",
              "Type": "Stay",
              "BorderType": "Floor"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime31.png",
                      "ImageAnchor": "64,112",
                      "Velocity": "0,0",
                      "Duration": "250"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "SitAndDangleLegs",
              "Type": "Stay",
              "BorderType": "Floor"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime31.png",
                      "ImageAnchor": "64,112",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime32.png",
                      "ImageAnchor": "64,112",
                      "Velocity": "0,0",
                      "Duration": "15"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime31.png",
                      "ImageAnchor": "64,112",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime33.png",
                      "ImageAnchor": "64,112",
                      "Velocity": "0,0",
                      "Duration": "15"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Sprawl",
              "Type": "Stay",
              "BorderType": "Floor"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime21.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "250"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Creep",
              "Type": "Move",
              "BorderType": "Floor"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime20.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "28"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime20.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-2,0",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime21.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-2,0",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime21.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-1,0",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime21.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "24"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "GrabCeiling",
              "Type": "Stay",
              "BorderType": "Ceiling"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime23.png",
                      "ImageAnchor": "64,48",
                      "Velocity": "0,0",
                      "Duration": "250"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "ClimbCeiling",
              "Type": "Move",
              "BorderType": "Ceiling"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime25.png",
                      "ImageAnchor": "64,48",
                      "Velocity": "0,0",
                      "Duration": "16"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime25.png",
                      "ImageAnchor": "64,48",
                      "Velocity": "-1,0",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime23.png",
                      "ImageAnchor": "64,48",
                      "Velocity": "-1,0",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime24.png",
                      "ImageAnchor": "64,48",
                      "Velocity": "-1,0",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime24.png",
                      "ImageAnchor": "64,48",
                      "Velocity": "0,0",
                      "Duration": "16"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime24.png",
                      "ImageAnchor": "64,48",
                      "Velocity": "-2,0",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime23.png",
                      "ImageAnchor": "64,48",
                      "Velocity": "-2,0",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime25.png",
                      "ImageAnchor": "64,48",
                      "Velocity": "-2,0",
                      "Duration": "4"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "GrabWall",
              "Type": "Stay",
              "BorderType": "Wall"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime13.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "250"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "ClimbWall",
              "Type": "Move",
              "BorderType": "Wall"
            },
            "children": [
              {
                "tag": "Animation",
                "attrs": {
                  "Condition": "#{TargetY < mascot.anchor.y}"
                },
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime14.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "16"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime14.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,-1",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime12.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,-1",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime13.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,-1",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime13.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "16"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime13.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,-2",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime12.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,-2",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime14.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,-2",
                      "Duration": "4"
                    }
                  }
                ]
              },
              {
                "tag": "Animation",
                "attrs": {
                  "Condition": "#{TargetY >= mascot.anchor.y}"
                },
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime14.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "16"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime14.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,2",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime12.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,2",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime13.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,2",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime13.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "16"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime13.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,1",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime12.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,1",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime14.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,1",
                      "Duration": "4"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "FallWithIe",
              "Type": "Embedded",
              "Class": "com.group_finity.mascot.action.FallWithIE",
              "IeOffsetX": "0",
              "IeOffsetY": "-64"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime36.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "250"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "WalkWithIe",
              "BorderType": "Floor",
              "Type": "Embedded",
              "Class": "com.group_finity.mascot.action.WalkWithIE",
              "IeOffsetX": "0",
              "IeOffsetY": "-64"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime34.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-2,0",
                      "Duration": "6"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime35.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-2,0",
                      "Duration": "6"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime34.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-2,0",
                      "Duration": "6"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime36.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-2,0",
                      "Duration": "6"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "RunWithIe",
              "BorderType": "Floor",
              "Type": "Embedded",
              "Class": "com.group_finity.mascot.action.WalkWithIE",
              "IeOffsetX": "0",
              "IeOffsetY": "-64"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime34.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-8,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime35.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-8,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime34.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-8,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime36.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-8,0",
                      "Duration": "2"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "ThrowIe",
              "BorderType": "Floor",
              "Type": "Embedded",
              "Class": "com.group_finity.mascot.action.ThrowIE",
              "InitialVX": "32",
              "InitialVY": "-10",
              "Gravity": "0.5"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime37.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "40"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Jumping",
              "Type": "Embedded",
              "Class": "com.group_finity.mascot.action.Jump",
              "VelocityParam": "20"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime22.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "250"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Falling",
              "Type": "Embedded",
              "Class": "com.group_finity.mascot.action.Fall",
              "RegistanceX": "0.05",
              "RegistanceY": "0.1",
              "Gravity": "2"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime4.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "250"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Bouncing",
              "Type": "Animate",
              "BorderType": "Floor"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime18.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime19.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "4"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Tripping",
              "Type": "Animate",
              "BorderType": "Floor"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime19.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-8,0",
                      "Duration": "8"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime18.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-4,0",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime20.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "-2,0",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime20.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "10"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime19.png",
                      "ImageAnchor": "64,104",
                      "Velocity": "-4,0",
                      "Duration": "4"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Pinched",
              "Type": "Embedded",
              "Class": "com.group_finity.mascot.action.Dragged"
            },
            "children": [
              {
                "tag": "Animation",
                "attrs": {
                  "Condition": "#{FootX < mascot.environment.cursor.x-50}"
                },
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime9.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  }
                ]
              },
              {
                "tag": "Animation",
                "attrs": {
                  "Condition": "#{FootX < mascot.environment.cursor.x-30}"
                },
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime7.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  }
                ]
              },
              {
                "tag": "Animation",
                "attrs": {
                  "Condition": "#{FootX < mascot.environment.cursor.x}"
                },
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime5.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  }
                ]
              },
              {
                "tag": "Animation",
                "attrs": {
                  "Condition": "#{FootX > mascot.environment.cursor.x-10 && FootX < mascot.environment.cursor.x+10}"
                },
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime1.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  }
                ]
              },
              {
                "tag": "Animation",
                "attrs": {
                  "Condition": "#{FootX < mascot.environment.cursor.x+30}"
                },
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime6.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  }
                ]
              },
              {
                "tag": "Animation",
                "attrs": {
                  "Condition": "#{FootX < mascot.environment.cursor.x+50}"
                },
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime8.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  }
                ]
              },
              {
                "tag": "Animation",
                "attrs": {
                  "Condition": "#{FootX >= mascot.environment.cursor.x+30}"
                },
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime10.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Resisting",
              "Type": "Embedded",
              "Class": "com.group_finity.mascot.action.Regist"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime5.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime6.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime5.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime6.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime1.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "50"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime5.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime6.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime5.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime6.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime5.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime6.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime5.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime6.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime1.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "100"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime5.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime6.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime5.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime6.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime5.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime6.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime5.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime6.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime5.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime6.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime5.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime6.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime5.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime6.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime5.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime6.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "2"
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "tag": "ActionList",
        "children": [
          {
            "tag": "Action",
            "attrs": {
              "Name": "Fall",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Falling"
                }
              },
              {
                "tag": "Action",
                "attrs": {
                  "Type": "Select"
                },
                "children": [
                  {
                    "tag": "Action",
                    "attrs": {
                      "Type": "Sequence",
                      "Condition": "${mascot.environment.floor.isOn(mascot.anchor) ||      mascot.environment.activeIE.topBorder.isOn(mascot.anchor) }"
                    },
                    "children": [
                      {
                        "tag": "ActionReference",
                        "attrs": {
                          "Name": "Bouncing"
                        }
                      },
                      {
                        "tag": "ActionReference",
                        "attrs": {
                          "Name": "Stand",
                          "Duration": "${100+Math.random()*100}"
                        }
                      }
                    ]
                  },
                  {
                    "tag": "ActionReference",
                    "attrs": {
                      "Name": "GrabWall",
                      "Duration": "100"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Dragged",
              "Type": "Sequence",
              "Loop": "true"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Pinched"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Resisting"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Thrown",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Falling",
                  "InitialVX": "${mascot.environment.cursor.dx}",
                  "InitialVY": "${mascot.environment.cursor.dy}"
                }
              },
              {
                "tag": "Action",
                "attrs": {
                  "Type": "Select"
                },
                "children": [
                  {
                    "tag": "Action",
                    "attrs": {
                      "Type": "Sequence",
                      "Condition": "${mascot.environment.floor.isOn(mascot.anchor) || mascot.environment.activeIE.topBorder.isOn(mascot.anchor) }"
                    },
                    "children": [
                      {
                        "tag": "ActionReference",
                        "attrs": {
                          "Name": "Bouncing"
                        }
                      },
                      {
                        "tag": "ActionReference",
                        "attrs": {
                          "Name": "Stand",
                          "Duration": "${100+Math.random()*100}"
                        }
                      }
                    ]
                  },
                  {
                    "tag": "ActionReference",
                    "attrs": {
                      "Name": "GrabWall",
                      "Duration": "100"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "StandUp",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${500+Math.random()*1000}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "SitDown",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Sit",
                  "Duration": "${500+Math.random()*1000}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "LieDown",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Sprawl",
                  "Duration": "${500+Math.random()*1000}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "SitWhileDanglingLegs",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "SitWithLegsUp",
                  "Duration": "10"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "SitWithLegsDown",
                  "Duration": "${100+Math.random()*100}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "SitAndDangleLegs",
                  "Duration": "${500+Math.random()*100}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "SitWithLegsDown",
                  "Duration": "${100+Math.random()*100}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "SitWithLegsUp",
                  "Duration": "10"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "HoldOntoWall",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "GrabWall",
                  "Duration": "${500+Math.random()*1000}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "FallFromWall",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Offset",
                  "X": "${mascot.lookRight ? -1 : 1}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "HoldOntoCeiling",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "GrabCeiling",
                  "Duration": "${500+Math.random()*1000}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "FallFromCeiling",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Offset",
                  "Y": "1"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "WalkAlongWorkAreaFloor",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Walk",
                  "TargetX": "${mascot.environment.workArea.left+64+Math.random()*(mascot.environment.workArea.width-128)}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "RunAlongWorkAreaFloor",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Run",
                  "TargetX": "${mascot.environment.workArea.left+64+Math.random()*(mascot.environment.workArea.width-128)}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "CrawlAlongWorkAreaFloor",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Creep",
                  "TargetX": "${mascot.environment.workArea.left+64+Math.random()*(mascot.environment.workArea.width-128)}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "WalkLeftAlongFloorAndSit",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Walk",
                  "TargetX": "${mascot.environment.workArea.left+100+Math.random()*300}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${20+Math.random()*20}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look",
                  "LookRight": "true"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${20+Math.random()*20}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Sit",
                  "Duration": "${500+Math.random()*1000}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "WalkRightAlongFloorAndSit",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Walk",
                  "TargetX": "${mascot.environment.workArea.right-100-Math.random()*300}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${20+Math.random()*20}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look",
                  "LookRight": "false"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${20+Math.random()*20}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Sit",
                  "Duration": "${500+Math.random()*1000}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "GrabWorkAreaBottomLeftWall",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Walk",
                  "TargetX": "#{mascot.environment.workArea.left}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ClimbWall",
                  "TargetY": "#{mascot.environment.workArea.bottom-64}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "GrabWorkAreaBottomRightWall",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Walk",
                  "TargetX": "#{mascot.environment.workArea.right}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ClimbWall",
                  "TargetY": "#{mascot.environment.workArea.bottom-64}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "WalkLeftAndSit",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Run",
                  "TargetX": "${mascot.environment.workArea.left+100+Math.random()*300}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${20+Math.random()*20}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look",
                  "LookRight": "true"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${20+Math.random()*20}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Sit",
                  "Duration": "${500+Math.random()*1000}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "WalkRightAndSit",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Run",
                  "TargetX": "${mascot.environment.workArea.right-100-Math.random()*300}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${20+Math.random()*20}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look",
                  "LookRight": "false"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${20+Math.random()*20}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Sit",
                  "Duration": "${500+Math.random()*1000}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "WalkAndGrabBottomLeftWall",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Run",
                  "TargetX": "#{mascot.environment.workArea.left}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ClimbWall",
                  "TargetY": "#{mascot.environment.workArea.bottom-64}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "WalkAndGrabBottomRightWall",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Run",
                  "TargetX": "#{mascot.environment.workArea.right}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ClimbWall",
                  "TargetY": "#{mascot.environment.workArea.bottom-64}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "JumpFromBottomOfIE",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Jumping",
                  "TargetX": "${(mascot.anchor.x*3+mascot.environment.activeIE.left+Math.random()*mascot.environment.activeIE.width)/4}",
                  "TargetY": "${mascot.environment.activeIE.bottom}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "GrabCeiling",
                  "Duration": "${100+Math.random()*100}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "ClimbHalfwayAlongWall",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ClimbWall",
                  "TargetY": "${mascot.environment.workArea.top+64 + Math.random()*(mascot.environment.workArea.height-128)}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "ClimbAlongWall",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ClimbWall",
                  "TargetY": "#{mascot.environment.workArea.top+64}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Offset",
                  "Y": "-64"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ClimbCeiling",
                  "TargetX": "${mascot.lookRight ? mascot.environment.workArea.left+Math.random()*100 : mascot.environment.workArea.right-Math.random*100}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "ClimbAlongCeiling",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ClimbCeiling",
                  "TargetX": "${mascot.environment.workArea.left+64+Math.random()*(mascot.environment.workArea.width-128)}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "WalkAlongIECeiling",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Walk",
                  "TargetX": "${mascot.environment.activeIE.left+64+Math.random()*(mascot.environment.activeIE.width-128)}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "RunAlongIECeiling",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Run",
                  "TargetX": "${mascot.environment.activeIE.left+64+Math.random()*(mascot.environment.activeIE.width-128)}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "CrawlAlongIECeiling",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Creep",
                  "TargetX": "${mascot.environment.activeIE.left+64+Math.random()*(mascot.environment.activeIE.width-128)}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "SitOnTheLeftEdgeOfIE",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Walk",
                  "TargetX": "${mascot.environment.activeIE.left+100+Math.random()*300}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${100+Math.random()*100}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Sit",
                  "Duration": "${500+Math.random()*1000}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "SitOnTheRightEdgeOfIE",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Walk",
                  "TargetX": "${mascot.environment.activeIE.right-100-Math.random()*300}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${100+Math.random()*100}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Sit",
                  "Duration": "${500+Math.random()*1000}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "JumpFromLeftEdgeOfIE",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Walk",
                  "TargetX": "${mascot.environment.activeIE.left+Math.random()*50}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${50+Math.random()*50}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Falling",
                  "InitialVX": "${-15-Math.random()*5}",
                  "InitialVY": "${-20-Math.random()*5}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Bouncing"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "JumpFromRightEdgeOfIE",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Walk",
                  "TargetX": "${mascot.environment.activeIE.right-Math.random()*50}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${50+Math.random()*50}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Falling",
                  "InitialVX": "${15+Math.random()*5}",
                  "InitialVY": "${-20-Math.random()*5}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Bouncing"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "WalkLeftAlongIEAndSit",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Run",
                  "TargetX": "${mascot.environment.activeIE.left+100+Math.random()*300}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${100+Math.random()*100}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Sit",
                  "Duration": "${500+Math.random()*1000}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "WalkRightAlongIEAndSit",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Run",
                  "TargetX": "${mascot.environment.activeIE.right-100-Math.random()*300}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${100+Math.random()*100}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Sit",
                  "Duration": "${500+Math.random()*1000}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "WalkLeftAlongIEAndJump",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Run",
                  "TargetX": "${mascot.environment.activeIE.left+Math.random()*50}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Falling",
                  "InitialVX": "${-15-Math.random()*5}",
                  "InitialVY": "${-20-Math.random()*5}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Bouncing"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "WalkRightAlongIEAndJump",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Run",
                  "TargetX": "${mascot.environment.activeIE.right-Math.random()*50}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Falling",
                  "InitialVX": "${15+Math.random()*5}",
                  "InitialVY": "${-20-Math.random()*5}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Bouncing"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "DashIeCeilingLeftEdgeFromJump",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Dash",
                  "TargetX": "${mascot.environment.activeIE.left+Math.random()*20+20}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Falling",
                  "InitialVX": "${-5-Math.random()*2}",
                  "InitialVY": "${-20-Math.random()*5}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Bouncing"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "DashIeCeilingRightEdgeFromJump",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Dash",
                  "TargetX": "${mascot.environment.activeIE.right-Math.random()*20-20}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Falling",
                  "InitialVX": "${5+Math.random()*2}",
                  "InitialVY": "${-20-Math.random()*5}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Bouncing"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "HoldOntoIEWall",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ClimbWall",
                  "TargetY": "${mascot.environment.activeIE.top+64 + Math.random()*(mascot.environment.activeIE.height-128)}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "ClimbIEWall",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ClimbWall",
                  "TargetY": "#{mascot.environment.activeIE.top+64}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Offset",
                  "Y": "-64"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Sit",
                  "Duration": "5"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${10+Math.random()*10}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Walk",
                  "TargetX": "${mascot.lookRight ? mascot.environment.activeIE.left+Math.random()*100 : mascot.environment.activeIE.right-Math.random*100}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "ClimbIEBottom",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ClimbCeiling",
                  "TargetX": "${mascot.environment.activeIE.left+64+(Math.random()*mascot.environment.activeIE.width-128)}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "GrabIEBottomLeftWall",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ClimbCeiling",
                  "TargetX": "#{mascot.environment.activeIE.left}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ClimbWall",
                  "TargetY": "#{mascot.environment.activeIE.bottom-64}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "GrabIEBottomRightWall",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ClimbCeiling",
                  "TargetX": "#{mascot.environment.activeIE.right}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ClimbWall",
                  "TargetY": "#{mascot.environment.activeIE.bottom-64}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "JumpFromLeftWall",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Jumping",
                  "TargetX": "${mascot.environment.workArea.left}",
                  "TargetY": "${mascot.environment.workArea.bottom-Math.random()*mascot.environment.workArea.height/4}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "GrabWall",
                  "Duration": "${100+Math.random()*100}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "JumpFromRightWall",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Jumping",
                  "TargetX": "${mascot.environment.workArea.right}",
                  "TargetY": "${mascot.environment.workArea.bottom-Math.random()*mascot.environment.workArea.height/4}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "GrabWall",
                  "Duration": "${100+Math.random()*100}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "JumpOnIELeftWall",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Jumping",
                  "TargetX": "${mascot.environment.activeIE.left}",
                  "TargetY": "${mascot.environment.activeIE.bottom-Math.random()*mascot.environment.activeIE.height/4}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "GrabWall",
                  "Duration": "${100+Math.random()*100}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "JumpOnIERightWall",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Jumping",
                  "TargetX": "${mascot.environment.activeIE.right}",
                  "TargetY": "${mascot.environment.activeIE.bottom-Math.random()*mascot.environment.activeIE.height/4}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "GrabWall",
                  "Duration": "${100+Math.random()*100}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "ThrowIEFromLeft",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Jumping",
                  "TargetX": "${mascot.environment.activeIE.left}",
                  "TargetY": "${mascot.environment.activeIE.bottom+64}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "FallWithIe"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "WalkWithIe",
                  "TargetX": "#{mascot.environment.workArea.right-400}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ThrowIe"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${50+Math.random()*50}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${50+Math.random()*50}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "ThrowIEFromRight",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Jumping",
                  "TargetX": "${mascot.environment.activeIE.right}",
                  "TargetY": "${mascot.environment.activeIE.bottom+64}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "FallWithIe"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "WalkWithIe",
                  "TargetX": "#{mascot.environment.workArea.left+400}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ThrowIe"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${50+Math.random()*50}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${50+Math.random()*50}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "WalkAndThrowIEFromRight",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Jumping",
                  "TargetX": "${mascot.environment.activeIE.left}",
                  "TargetY": "${mascot.environment.activeIE.bottom+64}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "FallWithIe"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "RunWithIe",
                  "TargetX": "#{mascot.environment.workArea.right-400}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ThrowIe"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${50+Math.random()*50}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${50+Math.random()*50}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "WalkAndThrowIEFromLeft",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Jumping",
                  "TargetX": "${mascot.environment.activeIE.right}",
                  "TargetY": "${mascot.environment.activeIE.bottom+64}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "FallWithIe"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "RunWithIe",
                  "TargetX": "#{mascot.environment.workArea.left+400}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "ThrowIe"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${50+Math.random()*50}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Stand",
                  "Duration": "${50+Math.random()*50}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "ChaseMouse",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "Action",
                "attrs": {
                  "Type": "Sequence",
                  "Condition": "${mascot.environment.ceiling.isOn(mascot.anchor) || mascot.environment.activeIE.bottomBorder.isOn(mascot.anchor)}"
                },
                "children": [
                  {
                    "tag": "ActionReference",
                    "attrs": {
                      "Name": "Offset",
                      "Y": "1"
                    }
                  },
                  {
                    "tag": "ActionReference",
                    "attrs": {
                      "Name": "Falling"
                    }
                  },
                  {
                    "tag": "ActionReference",
                    "attrs": {
                      "Name": "Bouncing"
                    }
                  }
                ]
              },
              {
                "tag": "Action",
                "attrs": {
                  "Type": "Sequence",
                  "Condition": "${mascot.environment.workArea.leftBorder.isOn(mascot.anchor) || mascot.environment.activeIE.rightBorder.isOn(mascot.anchor)}"
                },
                "children": [
                  {
                    "tag": "ActionReference",
                    "attrs": {
                      "Name": "Offset",
                      "X": "1"
                    }
                  },
                  {
                    "tag": "ActionReference",
                    "attrs": {
                      "Name": "Falling"
                    }
                  },
                  {
                    "tag": "ActionReference",
                    "attrs": {
                      "Name": "Bouncing"
                    }
                  }
                ]
              },
              {
                "tag": "Action",
                "attrs": {
                  "Type": "Sequence",
                  "Condition": "${mascot.environment.workArea.rightBorder.isOn(mascot.anchor) || mascot.environment.activeIE.leftBorder.isOn(mascot.anchor)}"
                },
                "children": [
                  {
                    "tag": "ActionReference",
                    "attrs": {
                      "Name": "Offset",
                      "X": "-1"
                    }
                  },
                  {
                    "tag": "ActionReference",
                    "attrs": {
                      "Name": "Falling"
                    }
                  },
                  {
                    "tag": "ActionReference",
                    "attrs": {
                      "Name": "Bouncing"
                    }
                  }
                ]
              },
              {
                "tag": "Action",
                "attrs": {
                  "Type": "Select"
                },
                "children": [
                  {
                    "tag": "ActionReference",
                    "attrs": {
                      "Name": "DashIeCeilingLeftEdgeFromJump",
                      "Condition": "${mascot.environment.activeIE.topBorder.isOn(mascot.anchor) &&      mascot.anchor.x < (mascot.environment.activeIE.left+mascot.environment.activeIE.right)/2}"
                    }
                  },
                  {
                    "tag": "ActionReference",
                    "attrs": {
                      "Name": "DashIeCeilingRightEdgeFromJump",
                      "Condition": "${mascot.environment.activeIE.topBorder.isOn(mascot.anchor) &&      mascot.anchor.x >= (mascot.environment.activeIE.left+mascot.environment.activeIE.right)/2}"
                    }
                  }
                ]
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Dash",
                  "TargetX": "${ mascot.anchor.x+(mascot.environment.cursor.x-mascot.anchor.x)*Math.random()/2 }"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Tripping",
                  "Condition": "${Math.random() < 0.05}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Dash",
                  "TargetX": "${ mascot.anchor.x+(mascot.environment.cursor.x-mascot.anchor.x)*Math.random() }"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Tripping",
                  "Condition": "${Math.random() < 0.05}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Dash",
                  "TargetX": "#{mascot.environment.cursor.x+Gap}",
                  "Gap": "${ mascot.anchor.x < mascot.environment.cursor.x ?      -Math.min( mascot.environment.cursor.x-mascot.anchor.x, Math.random()*200) :      Math.min( mascot.anchor.x-mascot.environment.cursor.x, Math.random()*200 ) }"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look",
                  "LookRight": "${mascot.anchor.x < mascot.environment.cursor.x}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "SitAndFaceMouse",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "SitAndLookAtMouse",
                  "Duration": "${10+Math.random()*10}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look",
                  "LookRight": "${mascot.anchor.x < mascot.environment.cursor.x}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "SitAndLookAtMouse",
                  "Duration": "${10+Math.random()*10}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look",
                  "LookRight": "${mascot.anchor.x < mascot.environment.cursor.x}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "SitAndLookAtMouse",
                  "Duration": "${10+Math.random()*10}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look",
                  "LookRight": "${mascot.anchor.x < mascot.environment.cursor.x}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "SitAndLookAtMouse",
                  "Duration": "${10+Math.random()*10}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look",
                  "LookRight": "${mascot.anchor.x < mascot.environment.cursor.x}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "SitAndLookAtMouse",
                  "Duration": "${10+Math.random()*10}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look",
                  "LookRight": "${mascot.anchor.x < mascot.environment.cursor.x}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "SitAndLookAtMouse",
                  "Duration": "${10+Math.random()*10}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look",
                  "LookRight": "${mascot.anchor.x < mascot.environment.cursor.x}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "SitAndLookAtMouse",
                  "Duration": "${10+Math.random()*10}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look",
                  "LookRight": "${mascot.anchor.x < mascot.environment.cursor.x}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "SitAndLookAtMouse",
                  "Duration": "${10+Math.random()*10}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look",
                  "LookRight": "${mascot.anchor.x < mascot.environment.cursor.x}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "SitAndLookAtMouse",
                  "Duration": "${10+Math.random()*10}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look",
                  "LookRight": "${mascot.anchor.x < mascot.environment.cursor.x}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "SitAndLookAtMouse",
                  "Duration": "${10+Math.random()*10}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look",
                  "LookRight": "${mascot.anchor.x < mascot.environment.cursor.x}"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "SitAndSpinHead",
              "Type": "Sequence",
              "Loop": "false"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "SitAndSpinHeadAction"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "PullUpShimeji1",
              "Type": "Embedded",
              "Class": "com.group_finity.mascot.action.Breed",
              "BornX": "-32",
              "BornY": "96",
              "BornBehavior": "PullUp"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime1.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "16"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime38.png",
                      "ImageAnchor": "96,128",
                      "Velocity": "0,0",
                      "Duration": "4"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime39.png",
                      "ImageAnchor": "96,128",
                      "Velocity": "0,0",
                      "Duration": "40"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime40.png",
                      "ImageAnchor": "96,128",
                      "Velocity": "0,0",
                      "Duration": "40"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime41.png",
                      "ImageAnchor": "96,128",
                      "Velocity": "0,0",
                      "Duration": "40"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "PullUpShimeji2",
              "Type": "Animate"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime9.png",
                      "ImageAnchor": "32,128",
                      "Velocity": "20,-20",
                      "Duration": "1"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime9.png",
                      "ImageAnchor": "32,128",
                      "Velocity": "20,-10",
                      "Duration": "1"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime9.png",
                      "ImageAnchor": "32,128",
                      "Velocity": "20,-5",
                      "Duration": "1"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "PullUpShimeji",
              "Type": "Sequence"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "PullUpShimeji1"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "PullUpShimeji2"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Falling",
                  "InitialVX": "${mascot.lookRight ? -20 : 20}"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Bouncing"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Sprawl",
                  "Duration": "40"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "PullUp",
              "Type": "Sequence"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Falling",
                  "InitialVX": "${mascot.lookRight ? 10 : -10}",
                  "InitialVY": "-40"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Bouncing"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Divide1",
              "Type": "Embedded",
              "Class": "com.group_finity.mascot.action.Breed",
              "BornX": "-16",
              "BornY": "0",
              "BornBehavior": "Divided"
            },
            "children": [
              {
                "tag": "Animation",
                "children": [
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime42.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime43.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime44.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "2"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime45.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "5"
                    }
                  },
                  {
                    "tag": "Pose",
                    "attrs": {
                      "Image": "/shime46.png",
                      "ImageAnchor": "64,128",
                      "Velocity": "0,0",
                      "Duration": "20"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "SplitIntoTwo",
              "Type": "Sequence"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Divide1"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Offset",
                  "X": "16"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Look"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Divided"
                }
              }
            ]
          },
          {
            "tag": "Action",
            "attrs": {
              "Name": "Divided",
              "Type": "Sequence"
            },
            "children": [
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Falling",
                  "InitialVX": "${mascot.lookRight ? 10 : -10}",
                  "InitialVY": "-5"
                }
              },
              {
                "tag": "ActionReference",
                "attrs": {
                  "Name": "Bouncing"
                }
              }
            ]
          }
        ]
      }
    ]
  },
  "behaviorsXml": {
    "tag": "Mascot",
    "attrs": {
      "schemaLocation": "http://www.group-finity.com/Mascot Mascot.xsd"
    },
    "children": [
      {
        "tag": "BehaviorList",
        "children": [
          {
            "tag": "Behavior",
            "attrs": {
              "Name": "ChaseMouse",
              "Frequency": "50",
              "Hidden": "true"
            },
            "children": [
              {
                "tag": "NextBehavior",
                "attrs": {
                  "Add": "false"
                },
                "children": [
                  {
                    "tag": "BehaviorReference",
                    "attrs": {
                      "Name": "SitAndFaceMouse",
                      "Frequency": "1"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Behavior",
            "attrs": {
              "Name": "SitAndFaceMouse",
              "Frequency": "0"
            },
            "children": [
              {
                "tag": "NextBehavior",
                "attrs": {
                  "Add": "false"
                },
                "children": [
                  {
                    "tag": "BehaviorReference",
                    "attrs": {
                      "Name": "SitAndFaceMouse",
                      "Frequency": "100"
                    }
                  },
                  {
                    "tag": "BehaviorReference",
                    "attrs": {
                      "Name": "SitAndSpinHead",
                      "Frequency": "1"
                    }
                  },
                  {
                    "tag": "BehaviorReference",
                    "attrs": {
                      "Name": "SitWhileDanglingLegs",
                      "Frequency": "1"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Behavior",
            "attrs": {
              "Name": "SitAndSpinHead",
              "Frequency": "0"
            },
            "children": [
              {
                "tag": "NextBehavior",
                "attrs": {
                  "Add": "false"
                },
                "children": [
                  {
                    "tag": "BehaviorReference",
                    "attrs": {
                      "Name": "SitAndFaceMouse",
                      "Frequency": "1"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "Behavior",
            "attrs": {
              "Name": "Fall",
              "Frequency": "0",
              "Hidden": "true"
            }
          },
          {
            "tag": "Behavior",
            "attrs": {
              "Name": "Dragged",
              "Frequency": "0",
              "Hidden": "true"
            }
          },
          {
            "tag": "Behavior",
            "attrs": {
              "Name": "Thrown",
              "Frequency": "0",
              "Hidden": "true"
            }
          },
          {
            "tag": "Behavior",
            "attrs": {
              "Name": "PullUp",
              "Frequency": "0",
              "Hidden": "true"
            }
          },
          {
            "tag": "Behavior",
            "attrs": {
              "Name": "Divided",
              "Frequency": "0",
              "Hidden": "true"
            }
          },
          {
            "tag": "Condition",
            "attrs": {
              "Condition": "#{mascot.environment.floor.isOn(mascot.anchor) || mascot.environment.activeIE.topBorder.isOn(mascot.anchor)}"
            },
            "children": [
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "StandUp",
                  "Frequency": "200",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "SitDown",
                  "Frequency": "200"
                },
                "children": [
                  {
                    "tag": "NextBehavior",
                    "attrs": {
                      "Add": "true"
                    },
                    "children": [
                      {
                        "tag": "BehaviorReference",
                        "attrs": {
                          "Name": "SitWhileDanglingLegs",
                          "Frequency": "100"
                        }
                      },
                      {
                        "tag": "BehaviorReference",
                        "attrs": {
                          "Name": "LieDown",
                          "Frequency": "100"
                        }
                      }
                    ]
                  }
                ]
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "SitWhileDanglingLegs",
                  "Frequency": "0"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "LieDown",
                  "Frequency": "0"
                },
                "children": [
                  {
                    "tag": "NextBehavior",
                    "attrs": {
                      "Add": "false"
                    },
                    "children": [
                      {
                        "tag": "BehaviorReference",
                        "attrs": {
                          "Name": "SitDown",
                          "Frequency": "100"
                        }
                      },
                      {
                        "tag": "BehaviorReference",
                        "attrs": {
                          "Name": "CrawlAlongIECeiling",
                          "Frequency": "100",
                          "Condition": "${mascot.environment.activeIE.topBorder.isOn(mascot.anchor)}",
                          "Hidden": "true"
                        }
                      },
                      {
                        "tag": "BehaviorReference",
                        "attrs": {
                          "Name": "CrawlAlongWorkAreaFloor",
                          "Frequency": "100",
                          "Condition": "${mascot.environment.floor.isOn(mascot.anchor)}"
                        }
                      }
                    ]
                  }
                ]
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "SplitIntoTwo",
                  "Frequency": "50",
                  "Condition": "#{mascot.totalCount < 50}"
                }
              }
            ]
          },
          {
            "tag": "Condition",
            "attrs": {
              "Condition": "#{ mascot.lookRight ? (      mascot.environment.workArea.rightBorder.isOn(mascot.anchor) ||       mascot.environment.activeIE.leftBorder.isOn(mascot.anchor) ) : (      mascot.environment.workArea.leftBorder.isOn(mascot.anchor) ||       mascot.environment.activeIE.rightBorder.isOn(mascot.anchor) ) }"
            },
            "children": [
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "HoldOntoWall",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "FallFromWall",
                  "Frequency": "50",
                  "Condition": "${!mascot.environment.floor.isOn(mascot.anchor)}",
                  "Hidden": "true"
                }
              }
            ]
          },
          {
            "tag": "Condition",
            "attrs": {
              "Condition": "#{mascot.environment.ceiling.isOn(mascot.anchor) || mascot.environment.activeIE.bottomBorder.isOn(mascot.anchor)}"
            },
            "children": [
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "HoldOntoCeiling",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "FallFromCeiling",
                  "Frequency": "50",
                  "Hidden": "true"
                }
              }
            ]
          },
          {
            "tag": "Condition",
            "attrs": {
              "Condition": "#{mascot.environment.floor.isOn(mascot.anchor)}"
            },
            "children": [
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "WalkAlongWorkAreaFloor",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "RunAlongWorkAreaFloor",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "CrawlAlongWorkAreaFloor",
                  "Frequency": "10"
                },
                "children": [
                  {
                    "tag": "NextBehavior",
                    "attrs": {
                      "Add": "false"
                    },
                    "children": [
                      {
                        "tag": "BehaviorReference",
                        "attrs": {
                          "Name": "LieDown",
                          "Frequency": "1"
                        }
                      }
                    ]
                  }
                ]
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "WalkLeftAlongFloorAndSit",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "WalkRightAlongFloorAndSit",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "GrabWorkAreaBottomLeftWall",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "GrabWorkAreaBottomRightWall",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "WalkLeftAndSit",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "WalkRightAndSit",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "WalkAndGrabBottomLeftWall",
                  "Frequency": "100"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "WalkAndGrabBottomRightWall",
                  "Frequency": "100"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "JumpFromBottomOfIE",
                  "Frequency": "50",
                  "Condition": "#{mascot.anchor.x >= mascot.environment.activeIE.left &&     mascot.anchor.x < mascot.environment.activeIE.right}"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "PullUpShimeji",
                  "Frequency": "0",
                  "Condition": "#{mascot.totalCount < 50}"
                }
              }
            ]
          },
          {
            "tag": "Condition",
            "attrs": {
              "Condition": "#{mascot.lookRight ? mascot.environment.workArea.rightBorder.isOn(mascot.anchor) :      mascot.environment.workArea.leftBorder.isOn(mascot.anchor)}"
            },
            "children": [
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "ClimbHalfwayAlongWall",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "ClimbAlongWall",
                  "Frequency": "100"
                }
              }
            ]
          },
          {
            "tag": "Condition",
            "attrs": {
              "Condition": "#{mascot.environment.ceiling.isOn(mascot.anchor)}"
            },
            "children": [
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "ClimbAlongCeiling",
                  "Frequency": "100"
                }
              }
            ]
          },
          {
            "tag": "Condition",
            "attrs": {
              "Condition": "#{mascot.environment.activeIE.topBorder.isOn(mascot.anchor)}"
            },
            "children": [
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "WalkAlongIECeiling",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "RunAlongIECeiling",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "CrawlAlongIECeiling",
                  "Frequency": "10",
                  "Hidden": "true"
                },
                "children": [
                  {
                    "tag": "NextBehavior",
                    "attrs": {
                      "Add": "false"
                    },
                    "children": [
                      {
                        "tag": "BehaviorReference",
                        "attrs": {
                          "Name": "LieDown",
                          "Frequency": "1"
                        }
                      }
                    ]
                  }
                ]
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "SitOnTheLeftEdgeOfIE",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "SitOnTheRightEdgeOfIE",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "JumpFromLeftEdgeOfIE",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "JumpFromRightEdgeOfIE",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "WalkLeftAlongIEAndSit",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "WalkRightAlongIEAndSit",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "WalkLeftAlongIEAndJump",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "WalkRightAlongIEAndJump",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              }
            ]
          },
          {
            "tag": "Condition",
            "attrs": {
              "Condition": "#{mascot.lookRight ? mascot.environment.activeIE.leftBorder.isOn(mascot.anchor) :      mascot.environment.activeIE.rightBorder.isOn(mascot.anchor)}"
            },
            "children": [
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "HoldOntoIEWall",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "ClimbIEWall",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              }
            ]
          },
          {
            "tag": "Condition",
            "attrs": {
              "Condition": "#{mascot.environment.activeIE.bottomBorder.isOn(mascot.anchor)}"
            },
            "children": [
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "ClimbIEBottom",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "GrabIEBottomLeftWall",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "GrabIEBottomRightWall",
                  "Frequency": "100",
                  "Hidden": "true"
                }
              }
            ]
          },
          {
            "tag": "Behavior",
            "attrs": {
              "Name": "JumpFromLeftWall",
              "Frequency": "50",
              "Condition": "#{!mascot.environment.workArea.leftBorder.isOn(mascot.anchor) &&    mascot.anchor.x < mascot.environment.workArea.left+400 &&    Math.abs(mascot.environment.workArea.bottom-mascot.anchor.y) <mascot.environment.workArea.height/4}",
              "Hidden": "true"
            }
          },
          {
            "tag": "Behavior",
            "attrs": {
              "Name": "JumpFromRightWall",
              "Frequency": "50",
              "Condition": "#{!mascot.environment.workArea.rightBorder.isOn(mascot.anchor) &&    mascot.anchor.x >= mascot.environment.workArea.right-400 &&    Math.abs(mascot.environment.workArea.bottom-mascot.anchor.y) <mascot.environment.workArea.height/4}",
              "Hidden": "true"
            }
          },
          {
            "tag": "Condition",
            "attrs": {
              "Condition": "#{mascot.environment.activeIE.visible}"
            },
            "children": [
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "JumpOnIELeftWall",
                  "Frequency": "50",
                  "Condition": "#{mascot.anchor.x < mascot.environment.activeIE.left &&     Math.abs(mascot.environment.activeIE.bottom-mascot.anchor.y) <mascot.environment.activeIE.height/4}",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "JumpOnIERightWall",
                  "Frequency": "50",
                  "Condition": "#{mascot.anchor.x > mascot.environment.activeIE.right &&     Math.abs(mascot.environment.activeIE.bottom-mascot.anchor.y) <mascot.environment.activeIE.height/4}",
                  "Hidden": "true"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "ThrowIEFromLeft",
                  "Frequency": "20",
                  "Condition": "#{mascot.environment.activeIE.bottom < mascot.anchor.y-64 &&     mascot.anchor.x < mascot.environment.activeIE.left}"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "ThrowIEFromRight",
                  "Frequency": "20",
                  "Condition": "#{mascot.environment.activeIE.bottom < mascot.anchor.y-64 &&     mascot.anchor.x > mascot.environment.activeIE.right}"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "WalkAndThrowIEFromRight",
                  "Frequency": "20",
                  "Condition": "#{mascot.environment.activeIE.bottom < mascot.anchor.y-64 &&     mascot.anchor.x < mascot.environment.activeIE.left}"
                }
              },
              {
                "tag": "Behavior",
                "attrs": {
                  "Name": "WalkAndThrowIEFromLeft",
                  "Frequency": "20",
                  "Condition": "#{mascot.environment.activeIE.bottom < mascot.anchor.y-64 &&     mascot.anchor.x > mascot.environment.activeIE.right}"
                }
              }
            ]
          }
        ]
      }
    ]
  }
};

if (typeof window !== "undefined") {
  window.STICKMAN_CONFIG = STICKMAN_CONFIG;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = STICKMAN_CONFIG;
}
