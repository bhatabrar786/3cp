/**
 * Real IUST academic catalogue (schools, departments/centres, programmes).
 *
 * Sources (official iust.ac.in pages, checked 18 Dec 2026):
 *   - https://www.iust.ac.in/schools.aspx
 *   - https://www.iust.ac.in/all-departments.aspx
 *   - https://www.iust.ac.in/university-centres.aspx
 *   - https://www.iust.ac.in/all-programmes.aspx
 *
 * The current official pages list 9 schools, 25 department rows,
 * 26 university centres and 100 programme rows (85 distinct programme
 * names excluding lateral-entry variants). Earlier prototype figures
 * (24/8/72) could not be verified against current official pages and
 * are not used. A few school assignments are unconfirmed on official
 * pages and are grouped transparently at the end — confirm with IUST
 * before official launch and each admission cycle.
 */

export interface Programme {
  name: string;
  level?: 'UG' | 'PG' | 'PhD' | 'Diploma' | 'Integrated';
}

export interface Department {
  name: string;
  programmes: Programme[];
}

export interface School {
  name: string;
  departments: Department[];
}

export const catalogueSourceNote =
  'Compiled from official IUST pages (schools, departments, centres and programmes at iust.ac.in, checked December 2026). A few centre-to-school assignments are unconfirmed on official pages and are grouped transparently — please re-verify with the university each admission cycle.';

export const catalogue: School[] = [
  {
    "name": "School of Engineering and Technology",
    "departments": [
      {
        "name": "Department of Civil Engineering",
        "programmes": [
          {
            "name": "B.Tech. Civil Engineering",
            "level": "UG"
          },
          {
            "name": "Ph.D. in Civil Engineering",
            "level": "PhD"
          },
          {
            "name": "Diploma in Civil Engineering",
            "level": "Diploma"
          }
        ]
      },
      {
        "name": "Department of Computer Science and Engineering",
        "programmes": [
          {
            "name": "B.Tech. Computer Science & Engineering",
            "level": "UG"
          },
          {
            "name": "M.Tech. Computer Science & Engineering",
            "level": "PG"
          },
          {
            "name": "Ph.D. in Computer Science and Engineering",
            "level": "PhD"
          },
          {
            "name": "Diploma in Computer Science Engineering",
            "level": "Diploma"
          }
        ]
      },
      {
        "name": "Department of Computer Science",
        "programmes": [
          {
            "name": "B.Sc. Computer Science (FYUGP)",
            "level": "UG"
          },
          {
            "name": "Master of Computer Applications (MCA)",
            "level": "PG"
          },
          {
            "name": "M.Sc. Information Technology",
            "level": "PG"
          },
          {
            "name": "Ph.D. in Computer Science",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Department of Electrical Engineering",
        "programmes": [
          {
            "name": "B.Tech. Electrical Engineering",
            "level": "UG"
          },
          {
            "name": "M.Tech. Electrical Engineering",
            "level": "PG"
          },
          {
            "name": "Ph.D. in Electrical Engineering",
            "level": "PhD"
          },
          {
            "name": "Diploma in Electrical Engineering",
            "level": "Diploma"
          }
        ]
      },
      {
        "name": "Department of Electronics and Communication Engineering",
        "programmes": [
          {
            "name": "B.Tech. Electronics & Communication Engineering",
            "level": "UG"
          },
          {
            "name": "Ph.D. in Electronics and Communication Engineering",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Department of Mechanical Engineering",
        "programmes": [
          {
            "name": "B.Tech. Mechanical Engineering",
            "level": "UG"
          },
          {
            "name": "B.Tech. Robotics and Automation",
            "level": "UG"
          },
          {
            "name": "Ph.D. in Mechanical Engineering",
            "level": "PhD"
          },
          {
            "name": "Diploma in Mechanical Engineering",
            "level": "Diploma"
          }
        ]
      },
      {
        "name": "Department of Food Technology",
        "programmes": [
          {
            "name": "B.Tech. Food Technology",
            "level": "UG"
          },
          {
            "name": "M.Sc. Food Science & Technology",
            "level": "PG"
          },
          {
            "name": "M.Tech. Food Technology",
            "level": "PG"
          },
          {
            "name": "Ph.D. in Food Technology",
            "level": "PhD"
          }
        ]
      }
    ]
  },
  {
    "name": "School of Business Studies",
    "departments": [
      {
        "name": "Department of Management Studies",
        "programmes": [
          {
            "name": "Master of Business Administration (MBA)",
            "level": "PG"
          },
          {
            "name": "MBA (1-Year)",
            "level": "PG"
          },
          {
            "name": "MBA (International Business)",
            "level": "PG"
          },
          {
            "name": "MBA (5-Year Integrated)",
            "level": "Integrated"
          },
          {
            "name": "B.Voc. Tourism and Hospitality Management",
            "level": "UG"
          },
          {
            "name": "Ph.D. in Management Studies",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Department of Economics",
        "programmes": [
          {
            "name": "B.A. Economics (FYUGP)",
            "level": "UG"
          },
          {
            "name": "M.A. Economics",
            "level": "PG"
          },
          {
            "name": "Ph.D. in Economics",
            "level": "PhD"
          }
        ]
      }
    ]
  },
  {
    "name": "School of Humanities and Social Sciences",
    "departments": [
      {
        "name": "Department of Arabic Language and Literature",
        "programmes": [
          {
            "name": "B.A. Arabic Language & Literature (FYUGP)",
            "level": "UG"
          },
          {
            "name": "M.A. Arabic Language & Literature",
            "level": "PG"
          },
          {
            "name": "Ph.D. in Arabic Language & Literature",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Department of Education",
        "programmes": []
      },
      {
        "name": "Department of English Language and Literature",
        "programmes": [
          {
            "name": "B.A. (Hons.) English",
            "level": "UG"
          },
          {
            "name": "M.A. English Language & Literature",
            "level": "PG"
          },
          {
            "name": "Ph.D. in English Language & Literature",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Department of Islamic Studies",
        "programmes": [
          {
            "name": "B.A. Islamic Studies (FYUGP)",
            "level": "UG"
          },
          {
            "name": "M.A. Islamic Studies",
            "level": "PG"
          },
          {
            "name": "Ph.D. in Islamic Studies",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Department of Journalism and Mass Communication",
        "programmes": [
          {
            "name": "B.A. Journalism & Mass Communication (FYUGP)",
            "level": "UG"
          },
          {
            "name": "M.A. Journalism & Mass Communication",
            "level": "PG"
          },
          {
            "name": "Ph.D. in Journalism and Mass Communication",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Department of Philosophy",
        "programmes": [
          {
            "name": "M.A. Philosophy",
            "level": "PG"
          },
          {
            "name": "Ph.D. in Philosophical Studies",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Centre for International Relations",
        "programmes": [
          {
            "name": "B.A. Political Science (FYUGP)",
            "level": "UG"
          },
          {
            "name": "M.A. Political Science",
            "level": "PG"
          },
          {
            "name": "M.A. International Relations",
            "level": "PG"
          },
          {
            "name": "Ph.D. in International Relations / Political Science",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Habba Khatoon Centre for Kashmiri Language & Literature",
        "programmes": [
          {
            "name": "Ph.D. in Kashmiri Language and Literature",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "International Centre for Spiritual Studies",
        "programmes": [
          {
            "name": "Ph.D. in Spiritual Studies",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Rinchen Shah Center for West Himalayan Cultures",
        "programmes": [
          {
            "name": "Ph.D. in Area Studies (West Himalayan Culture)",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Centre for Promotion of Urdu Language & Literature",
        "programmes": []
      }
    ]
  },
  {
    "name": "School of Sciences",
    "departments": [
      {
        "name": "Department of Chemistry",
        "programmes": [
          {
            "name": "B.Sc. Chemistry (FYUGP)",
            "level": "UG"
          },
          {
            "name": "M.Sc. Chemistry",
            "level": "PG"
          },
          {
            "name": "Ph.D. in Chemistry",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Department of Mathematical Sciences",
        "programmes": [
          {
            "name": "B.Sc. (Hons.) Mathematical Sciences",
            "level": "UG"
          },
          {
            "name": "M.Sc. Statistics",
            "level": "PG"
          },
          {
            "name": "Ph.D. in Mathematics",
            "level": "PhD"
          },
          {
            "name": "Ph.D. in Statistics",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Department of Physics",
        "programmes": [
          {
            "name": "B.Sc. Physics (FYUGP)",
            "level": "UG"
          },
          {
            "name": "M.Sc. Physics",
            "level": "PG"
          },
          {
            "name": "Ph.D. in Physics",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Department of Zoology",
        "programmes": [
          {
            "name": "B.Sc. Zoology (FYUGP)",
            "level": "UG"
          }
        ]
      },
      {
        "name": "Department of Environment, Sustainability and Climate Change",
        "programmes": [
          {
            "name": "B.Sc. Environmental Science (FYUGP)",
            "level": "UG"
          },
          {
            "name": "Ph.D. in Environment, Sustainability and Climate Change",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Centre for Disaster Risk Reduction",
        "programmes": [
          {
            "name": "Ph.D. in Disaster Risk Reduction",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Frontier Research Institute of Interdisciplinary Sciences",
        "programmes": [
          {
            "name": "Ph.D. Frontier Research Institute of Interdisciplinary Science",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Mantaqi Centre for Science & Society",
        "programmes": [
          {
            "name": "Ph.D. Mantaqi Centre for Science and Society",
            "level": "PhD"
          }
        ]
      }
    ]
  },
  {
    "name": "School of Health Sciences",
    "departments": [
      {
        "name": "Alamdar Memorial College of Nursing & Medical Technology",
        "programmes": [
          {
            "name": "Basic B.Sc. Nursing",
            "level": "UG"
          }
        ]
      },
      {
        "name": "Syed Mantaqi Memorial College of Nursing & Medical Technology",
        "programmes": [
          {
            "name": "Basic B.Sc. Nursing",
            "level": "UG"
          }
        ]
      },
      {
        "name": "Centre for Vocational Studies",
        "programmes": [
          {
            "name": "Bachelor of Anaesthesia and Operation Theatre Technology (BAOTT)",
            "level": "UG"
          },
          {
            "name": "Bachelor of Medical Laboratory Science (BMLS)",
            "level": "UG"
          },
          {
            "name": "Bachelor of Medical Radiology and Imaging Technology (BMRIT)",
            "level": "UG"
          }
        ]
      },
      {
        "name": "Watson-Crick Centre for Molecular Medicine",
        "programmes": [
          {
            "name": "Ph.D. in Molecular Medicine",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Centre for AYUSH Science",
        "programmes": [
          {
            "name": "Ph.D. Centre for AYUSH Science",
            "level": "PhD"
          }
        ]
      }
    ]
  },
  {
    "name": "School of Architecture, Planning & Geomatics",
    "departments": [
      {
        "name": "Department of Architecture",
        "programmes": [
          {
            "name": "Bachelor of Architecture",
            "level": "UG"
          }
        ]
      },
      {
        "name": "Department of Planning",
        "programmes": [
          {
            "name": "Ph.D. in Planning and Geomatics",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Department of Geomatics",
        "programmes": [
          {
            "name": "B.Sc. Geospatial Technologies (FYUGP)",
            "level": "UG"
          }
        ]
      }
    ]
  },
  {
    "name": "School of Computational Intelligence, Innovation and Entrepreneurship",
    "departments": [
      {
        "name": "Centre for Artificial Intelligence",
        "programmes": [
          {
            "name": "M.Tech. Artificial Intelligence",
            "level": "PG"
          },
          {
            "name": "Ph.D. Centre for Artificial Intelligence",
            "level": "PhD"
          }
        ]
      },
      {
        "name": "Centre for Promotion of Micro and Small Business",
        "programmes": []
      }
    ]
  },
  {
    "name": "School of Applied Sciences and Technology",
    "departments": []
  },
  {
    "name": "School of Indian and Foreign Languages",
    "departments": []
  },
  {
    "name": "University Centres & Constituent Colleges (school assignment to be confirmed with IUST)",
    "departments": [
      {
        "name": "Centre for Career Counselling and Placements",
        "programmes": []
      },
      {
        "name": "Centre for Innovation and Entrepreneurship Development",
        "programmes": []
      },
      {
        "name": "Centre for Cyber Security",
        "programmes": []
      },
      {
        "name": "Design Innovation Centre",
        "programmes": [
          {
            "name": "BS-FYUGP through Design Your Own Degree (DYOD)",
            "level": "UG"
          }
        ]
      },
      {
        "name": "Centre for Vocational Studies (see Health Sciences)",
        "programmes": []
      },
      {
        "name": "Government Polytechnic College, Pulwama",
        "programmes": []
      },
      {
        "name": "B.Sc. Artificial Intelligence (FYUGP) \u2014 owning department to be confirmed",
        "programmes": [
          {
            "name": "B.Sc. Artificial Intelligence (FYUGP)",
            "level": "UG"
          }
        ]
      },
      {
        "name": "B.Sc. Data Science (FYUGP) \u2014 owning department to be confirmed",
        "programmes": [
          {
            "name": "B.Sc. Data Science (FYUGP)",
            "level": "UG"
          }
        ]
      }
    ]
  }
];
