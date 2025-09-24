type Item = {
  title: string
  completed: boolean
  subItems?: Item[]
  value?: string
  category: string
}

type Section = {
  title: string
  progress: number
  items: Item[]
}

export const sections: Section[] = [
  {
    title: "Pilot's Certificate",
    progress: 0,
    items: [
      {
        title: 'Name as it appears on Certificate',
        completed: false,
        value: 'name',
        category: 'identification',
      },
      { title: 'Date of Issuance', completed: false, value: 'date', category: 'identification' },
      {
        title: 'Certificate Number',
        completed: false,
        value: 'certificateNumber',
        category: 'identification',
      },
    ],
  },
  {
    title: "Pilot's Medical",
    progress: 0,
    items: [
      { title: 'Medical Certification', completed: false, value: 'medical', category: 'medical' },
    ],
  },
  {
    title: 'FTN# (FAA Tracking Number)',
    progress: 0,
    items: [
      {
        title: 'FTN# (FAA Tracking Number)',
        completed: false,
        value: 'ftn',
        category: 'identification',
      },
    ],
  },
  {
    title: 'Flight Proficiency FAR 61.107(b)(1)',
    progress: 0,
    items: [
      {
        title: '(i) Preflight preparation',
        completed: false,
        subItems: [
          {
            title: 'Flight',
            completed: false,
            value: 'FAR_preparation_Flight',
            category: 'proficiency',
          },
          {
            title: 'Ground',
            completed: false,
            value: 'FAR_preparation_Ground',
            category: 'proficiency',
          },
        ],
        category: 'proficiency',
      },
      {
        title: '(ii) Preflight procedures',
        completed: false,
        subItems: [
          {
            title: 'Flight',
            completed: false,
            value: 'FAR_procedures_Flight',
            category: 'proficiency',
          },
          {
            title: 'Ground',
            completed: false,
            value: 'FAR_procedures_Ground',
            category: 'proficiency',
          },
        ],
        category: 'proficiency',
      },
      {
        title: '(iii) Airport and seaplane base operations',
        completed: false,
        subItems: [
          {
            title: 'Flight',
            completed: false,
            value: 'FAR_operations_Flight',
            category: 'proficiency',
          },
          {
            title: 'Ground',
            completed: false,
            value: 'FAR_operations_Ground',
            category: 'proficiency',
          },
        ],
        category: 'proficiency',
      },
      {
        title: '(iv) Takeoffs, landings, and go-arounds',
        completed: false,
        subItems: [
          {
            title: 'Flight',
            completed: false,
            value: 'FAR_takeoffs_Flight',
            category: 'proficiency',
          },
          {
            title: 'Ground',
            completed: false,
            value: 'FAR_takeoffs_Ground',
            category: 'proficiency',
          },
        ],
        category: 'proficiency',
      },
      {
        title: '(v) Performance maneuvers',
        completed: false,
        subItems: [
          {
            title: 'Flight',
            completed: false,
            value: 'FAR_performance_Flight',
            category: 'proficiency',
          },
          {
            title: 'Ground',
            completed: false,
            value: 'FAR_performance_Ground',
            category: 'proficiency',
          },
        ],
        category: 'proficiency',
      },
      {
        title: '(vi) Ground reference maneuvers',
        completed: false,
        subItems: [
          {
            title: 'Flight',
            completed: false,
            value: 'FAR_reference_Flight',
            category: 'proficiency',
          },
          {
            title: 'Ground',
            completed: false,
            value: 'FAR_reference_Ground',
            category: 'proficiency',
          },
        ],
        category: 'proficiency',
      },
      {
        title: '(vii) Navigation',
        completed: false,
        subItems: [
          {
            title: 'Flight',
            completed: false,
            value: 'FAR_navigation_Flight',
            category: 'proficiency',
          },
          {
            title: 'Ground',
            completed: false,
            value: 'FAR_navigation_Ground',
            category: 'proficiency',
          },
        ],
        category: 'proficiency',
      },
      {
        title: '(viii) Slow flight and stalls',
        completed: false,
        subItems: [
          {
            title: 'Flight',
            completed: false,
            value: 'FAR_stalls_Flight',
            category: 'proficiency',
          },
          {
            title: 'Ground',
            completed: false,
            value: 'FAR_stalls_Ground',
            category: 'proficiency',
          },
        ],
        category: 'proficiency',
      },
      {
        title: '(ix) Basic instrument maneuvers',
        completed: false,
        subItems: [
          {
            title: 'Flight',
            completed: false,
            value: 'FAR_instrument_Flight',
            category: 'proficiency',
          },
          {
            title: 'Ground',
            completed: false,
            value: 'FAR_instrument_Ground',
            category: 'proficiency',
          },
        ],
        category: 'proficiency',
      },
      {
        title: '(x) Emergency operations',
        completed: false,
        subItems: [
          {
            title: 'Flight',
            completed: false,
            value: 'FAR_emergency_Flight',
            category: 'proficiency',
          },
          {
            title: 'Ground',
            completed: false,
            value: 'FAR_emergency_Ground',
            category: 'proficiency',
          },
        ],
        category: 'proficiency',
      },
      {
        title: '(xi) Night operations',
        completed: false,
        subItems: [
          { title: 'Flight', completed: false, value: 'FAR_night_Flight', category: 'proficiency' },
          { title: 'Ground', completed: false, value: 'FAR_night_Ground', category: 'proficiency' },
        ],
        category: 'proficiency',
      },
      {
        title: '(xii) Postflight procedures',
        completed: false,
        subItems: [
          {
            title: 'Flight',
            completed: false,
            value: 'FAR_postflight_Flight',
            category: 'proficiency',
          },
          {
            title: 'Ground',
            completed: false,
            value: 'FAR_postflight_Ground',
            category: 'proficiency',
          },
        ],
        category: 'proficiency',
      },
    ],
  },
  {
    title: 'Aeronautical Knowledge FAR 61.105(b)',
    progress: 0,
    items: [
      {
        title: "(1) Applicable FAR's: private pilot privileges, limitations, and flight operations",
        completed: false,
        value: 'Privileges',
        category: 'knowledge',
      },
      {
        title: '(2) Accident reporting requirements of the NTSB',
        completed: false,
        value: 'Accident',
        category: 'knowledge',
      },
      {
        title: '(3) Use of the applicable portions of the AIM and FAA advisory circulars',
        completed: false,
        value: 'AIM',
        category: 'knowledge',
      },
      {
        title:
          '(4) Use of charts for VFR navigation, using pilotage, dead reckoning, and navigation systems',
        completed: false,
        value: 'Charts',
        category: 'knowledge',
      },
      {
        title: '(5) Radio communication procedures',
        completed: false,
        value: 'Radio',
        category: 'knowledge',
      },
      {
        title:
          '(6) Critical weather situations during ground and flight, windshear avoidance and the use of weather reports and forecasts',
        completed: false,
        value: 'Weather',
        category: 'knowledge',
      },
      {
        title:
          '(7) Safe and efficient operation of aircraft, including collision avoidance and recognition/avoidance of wake turbulence',
        completed: false,
        value: 'Operation',
        category: 'knowledge',
      },
      {
        title: '(8) Effects of density altitude on takeoff and climb performance',
        completed: false,
        value: 'Density',
        category: 'knowledge',
      },
      {
        title: '(9) Weight and balance computations',
        completed: false,
        value: 'Weight',
        category: 'knowledge',
      },
      {
        title: '(10) Principles of aerodynamics, powerplants, and aircraft systems',
        completed: false,
        value: 'Aerodynamics',
        category: 'knowledge',
      },
      {
        title: '(11) Stall awareness, spin entry, spins, and spin recovery techniques',
        completed: false,
        value: 'Stall',
        category: 'knowledge',
      },
      {
        title: '(12) Aeronautical decision making and judgment',
        completed: false,
        value: 'Decision',
        category: 'knowledge',
      },
      {
        title:
          '(13) Preflight action that includes - (i) How to obtain information on runway lengths at airports of intended use, data on takeoff and landing distances, weather reports and forecasts, and fuel requirements; and (ii) How to plan for alternatives if the planned flight cannot be completed or delays are encountered.',
        completed: false,
        value: 'Preflight',
        category: 'knowledge',
      },
      {
        title: 'PAR Knowledge Test Results',
        completed: false,
        value: 'Knowledge',
        category: 'knowledge',
      },
    ],
  },
  {
    title: 'Aeronautical Experience FAR 61.109',
    progress: 0,
    items: [
      {
        title: '(a)(1) 40 hours of flight time',
        completed: false,
        value: 'FlightTime',
        category: 'experience',
      },
      {
        title: '(a)(2) 20 hours of flight training',
        completed: false,
        value: 'FlightTraining',
        category: 'experience',
      },
      {
        title: '(a)(2)(i) 3 hours cross-country flight training',
        completed: false,
        value: 'CrossCountry',
        category: 'experience',
      },
      {
        title: '(a)(2)(ii) 3 hours night flight training',
        completed: false,
        value: 'NightFlight',
        category: 'experience',
      },
      {
        title: '(a)(2)(ii)(A) One cross-country flight over 100NM total distance',
        completed: false,
        value: 'CrossCountryFlight',
        category: 'experience',
      },
      {
        title: '(a)(2)(ii)(B) 10 takeoffs and landings at an airport',
        completed: false,
        value: 'TakeoffsLandings',
        category: 'experience',
      },
      {
        title: '(a)(2)(iii) 3 hours instrument flight training',
        completed: false,
        value: 'InstrumentFlight',
        category: 'experience',
      },
      {
        title: '(a)(2)(iv) 3 hours test preparation',
        completed: false,
        value: 'TestPreparation',
        category: 'experience',
      },
      {
        title: '(a)(3)(i) 5 hours cross-country',
        completed: false,
        value: 'CrossCountryHours',
        category: 'experience',
      },
      {
        title: '(a)(3)(ii) One solo cross-country flight of 150NM total',
        completed: false,
        value: 'SoloCrossCountry',
        category: 'experience',
      },
      {
        title: '(a)(3)(ii)(A) Full-stop landings at 3 points',
        completed: false,
        value: 'FullStopLandings',
        category: 'experience',
      },
      {
        title: '(a)(3)(ii)(B) One segment of flight of at least 50NM straight-line distance',
        completed: false,
        value: 'SegmentFlight',
        category: 'experience',
      },
      {
        title: '(a)(3)(iii) 3 takeoffs and landings at a controlled airport',
        completed: false,
        value: 'ControlledAirport',
        category: 'experience',
      },
    ],
  },
]
