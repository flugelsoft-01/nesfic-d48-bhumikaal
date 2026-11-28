import { fromBKL } from '../engine/area';
import { LandEvent, VillageMetadata } from '../engine/types';

export const SAMPLE_VILLAGE: VillageMetadata = {
  id: 'KAM-DIS-BEL-BAS01',
  district: 'Kamrup Metropolitan',
  revenueCircle: 'Dispur Revenue Circle',
  mouza: 'Beltola Mouza',
  villageName: 'Basistha Gaon (Illustrative Pilot Dataset)',
  mapSheetNo: 'Sheet No. 4 (16" = 1 Mile)',
  disclaimer:
    'INDICATIVE RECONSTRUCTION: Generated from linked historical Chitha, Jamabandi, and Mutation events for research/verification. Not a legally authenticated Dharitree/ILRMS Certified Copy.',
};

export const SAMPLE_EVENTS: LandEvent[] = [
  {
    id: 'EVT-1968-001',
    effectiveDate: '1968-04-01',
    recordedDate: '1968-04-15',
    type: 'INITIAL_SETTLEMENT',
    orderRef: 'Settlement Operation 1968 / Chitha Vol. I',
    sourceRecord: 'Legacy Chitha & Jamabandi Register (1968)',
    summary:
      'Initial cadastral settlement of Basistha Gaon Sheet 4 across 6 original Dags (101–106).',
    parentDags: [],
    resultingDags: [
      {
        dagNumber: '101',
        pattaNumber: '12',
        pattaType: 'Khiraj Myadi',
        landClass: 'Rupit',
        areaLessas: fromBKL(4, 2, 10), // 450 L
        revenueInr: 18.5,
        pattadars: [
          {
            id: 'P-101-1',
            name: 'Late Bhabendra Nath Das',
            guardianName: 'S/o Debendra Das',
            sharePercent: 100,
          },
        ],
        polygon: [
          { x: 40, y: 40 },
          { x: 260, y: 40 },
          { x: 260, y: 210 },
          { x: 40, y: 210 },
        ],
        remarks: 'Original periodic patta settlement; paddy cultivation.',
      },
      {
        dagNumber: '102',
        pattaNumber: '15',
        pattaType: 'Khiraj Myadi',
        landClass: 'Basti',
        areaLessas: fromBKL(3, 0, 0), // 300 L
        revenueInr: 24.0,
        pattadars: [
          {
            id: 'P-102-1',
            name: 'Harinath Kalita',
            guardianName: 'S/o Gopinath Kalita',
            sharePercent: 100,
          },
        ],
        polygon: [
          { x: 270, y: 40 },
          { x: 470, y: 40 },
          { x: 470, y: 210 },
          { x: 270, y: 210 },
        ],
        remarks: 'Homestead land with Assam-type residential structure.',
      },
      {
        dagNumber: '103',
        pattaNumber: '18',
        pattaType: 'Khiraj Myadi',
        landClass: 'Sali',
        areaLessas: fromBKL(2, 4, 0), // 280 L
        revenueInr: 12.0,
        pattadars: [
          {
            id: 'P-103-1',
            name: 'Pranabjyoti Sharma',
            guardianName: 'S/o Keshab Sharma',
            sharePercent: 100,
          },
        ],
        polygon: [
          { x: 480, y: 40 },
          { x: 660, y: 40 },
          { x: 660, y: 210 },
          { x: 480, y: 210 },
        ],
        remarks: 'Winter paddy land bordering southern village trail.',
      },
      {
        dagNumber: '104',
        pattaNumber: '21',
        pattaType: 'Khiraj Myadi',
        landClass: 'Faringati',
        areaLessas: fromBKL(5, 0, 0), // 500 L
        revenueInr: 15.0,
        pattadars: [
          {
            id: 'P-104-1',
            name: 'Naren Chandra Medhi',
            guardianName: 'S/o Jadab Medhi',
            sharePercent: 100,
          },
        ],
        polygon: [
          { x: 40, y: 225 },
          { x: 360, y: 225 },
          { x: 360, y: 420 },
          { x: 40, y: 420 },
        ],
        remarks: 'Highland dry-crop parcel.',
      },
      {
        dagNumber: '105',
        pattaNumber: '24',
        pattaType: 'Eksona',
        landClass: 'Basti',
        areaLessas: fromBKL(1, 3, 10), // 170 L
        revenueInr: 9.0,
        pattadars: [
          {
            id: 'P-105-1',
            name: 'Kamala Kanta Roy',
            guardianName: 'S/o Phanindra Roy',
            sharePercent: 100,
          },
        ],
        polygon: [
          { x: 370, y: 225 },
          { x: 520, y: 225 },
          { x: 520, y: 420 },
          { x: 370, y: 420 },
        ],
        remarks: 'Annual patta (Eksona) homestead.',
      },
      {
        dagNumber: '106',
        pattaNumber: '0 (Sarkari)',
        pattaType: 'Sarkari (Govt Khas)',
        landClass: 'Jalashoy',
        areaLessas: fromBKL(3, 2, 0), // 340 L
        revenueInr: 0,
        pattadars: [
          {
            id: 'P-106-1',
            name: 'Government of Assam (Revenue Dept.)',
            guardianName: 'Sarkari Khas',
            sharePercent: 100,
          },
        ],
        polygon: [
          { x: 530, y: 225 },
          { x: 660, y: 225 },
          { x: 660, y: 420 },
          { x: 530, y: 420 },
        ],
        remarks: 'Community wetland / drainage reserve.',
      },
    ],
  },
  {
    id: 'EVT-1979-002',
    effectiveDate: '1979-08-14',
    recordedDate: '1979-11-02',
    type: 'INHERITANCE',
    orderRef: 'Mut. Case No. DIS/1979/118',
    sourceRecord: 'Jamabandi Register Vol. III, Page 42',
    summary:
      'Inheritance mutation on Dag 102 (Patta 15) in favour of sons Bimal Kalita (50%) and Ramen Kalita (50%) after demise of Harinath Kalita.',
    parentDags: ['102'],
    resultingDags: [
      {
        dagNumber: '102',
        pattaNumber: '15',
        pattaType: 'Khiraj Myadi',
        landClass: 'Basti',
        areaLessas: fromBKL(3, 0, 0),
        revenueInr: 24.0,
        pattadars: [
          {
            id: 'P-102-2',
            name: 'Bimal Kalita',
            guardianName: 'S/o Late Harinath Kalita',
            sharePercent: 50,
          },
          {
            id: 'P-102-3',
            name: 'Ramen Kalita',
            guardianName: 'S/o Late Harinath Kalita',
            sharePercent: 50,
          },
        ],
        polygon: [
          { x: 270, y: 40 },
          { x: 470, y: 40 },
          { x: 470, y: 210 },
          { x: 270, y: 210 },
        ],
        remarks: 'Mutated by inheritance (Chitha Col. 9 entry 118/79).',
      },
    ],
  },
  {
    id: 'EVT-1986-003',
    effectiveDate: '1986-03-22',
    recordedDate: '1986-05-10',
    type: 'PARTITION_BATWARA',
    orderRef: 'Batwara Case No. DIS/1986/044',
    sourceRecord: 'Mutation Order & Field Partition Sketch (1986)',
    summary:
      'Partition (Batwara) of Dag 104 (5B-0K-0L) into Dag 104/211 (3B-0K-0L, Patta 21) and Dag 104/212 (2B-0K-0L, new Patta 49).',
    parentDags: ['104'],
    resultingDags: [
      {
        dagNumber: '104/211',
        parentDagNumber: '104',
        pattaNumber: '21',
        pattaType: 'Khiraj Myadi',
        landClass: 'Faringati',
        areaLessas: fromBKL(3, 0, 0), // 300 L
        revenueInr: 9.0,
        pattadars: [
          {
            id: 'P-104-1',
            name: 'Naren Chandra Medhi',
            guardianName: 'S/o Jadab Medhi',
            sharePercent: 100,
          },
        ],
        polygon: [
          { x: 40, y: 225 },
          { x: 232, y: 225 },
          { x: 232, y: 420 },
          { x: 40, y: 420 },
        ],
        remarks: 'Retained western portion post-Batwara.',
      },
      {
        dagNumber: '104/212',
        parentDagNumber: '104',
        pattaNumber: '49',
        pattaType: 'Khiraj Myadi',
        landClass: 'Faringati',
        areaLessas: fromBKL(2, 0, 0), // 200 L
        revenueInr: 6.0,
        pattadars: [
          {
            id: 'P-104-2',
            name: 'Suren Chandra Medhi',
            guardianName: 'S/o Jadab Medhi',
            sharePercent: 100,
          },
        ],
        polygon: [
          { x: 232, y: 225 },
          { x: 360, y: 225 },
          { x: 360, y: 420 },
          { x: 232, y: 420 },
        ],
        remarks: 'Carved out eastern portion under new Patta 49.',
      },
    ],
  },
  {
    id: 'EVT-1994-004',
    effectiveDate: '1994-11-05',
    recordedDate: '1995-01-19',
    type: 'MUTATION_SALE',
    orderRef: 'Reg. Deed No. 1842/1994 | Mut. DIS/1994/812',
    sourceRecord: 'Sub-Registrar Deed & Mutation Register',
    summary:
      'Sale of Dag 104/212 (Patta 49, 2B-0K-0L) from Suren Chandra Medhi to Anjana Bora.',
    parentDags: ['104/212'],
    resultingDags: [
      {
        dagNumber: '104/212',
        parentDagNumber: '104',
        pattaNumber: '49',
        pattaType: 'Khiraj Myadi',
        landClass: 'Faringati',
        areaLessas: fromBKL(2, 0, 0),
        revenueInr: 6.0,
        pattadars: [
          {
            id: 'P-104-3',
            name: 'Anjana Bora',
            guardianName: 'W/o Hemanta Bora',
            sharePercent: 100,
          },
        ],
        polygon: [
          { x: 232, y: 225 },
          { x: 360, y: 225 },
          { x: 360, y: 420 },
          { x: 232, y: 420 },
        ],
        remarks: 'Purchased via Registered Sale Deed 1842/1994.',
      },
    ],
  },
  {
    id: 'EVT-2002-005',
    effectiveDate: '2002-06-18',
    recordedDate: '2002-09-01',
    type: 'RESURVEY_CORRECTION',
    orderRef: 'Resurvey Notification RDM-2002-19',
    sourceRecord: 'Resurvey Chitha & Reclassification Order (2002)',
    summary:
      'Resurvey area correction on Dag 101 (+5 Lessa boundary reconciliation) and land-class conversion of Dag 104/212 from Faringati to Basti.',
    parentDags: ['101', '104/212'],
    resultingDags: [
      {
        dagNumber: '101',
        pattaNumber: '12',
        pattaType: 'Khiraj Myadi',
        landClass: 'Rupit',
        areaLessas: fromBKL(4, 2, 15), // +5L correction
        revenueInr: 19.0,
        pattadars: [
          {
            id: 'P-101-2',
            name: 'Subhash Das',
            guardianName: 'S/o Late Bhabendra Nath Das',
            sharePercent: 100,
          },
        ],
        polygon: [
          { x: 40, y: 40 },
          { x: 263, y: 40 },
          { x: 263, y: 210 },
          { x: 40, y: 210 },
        ],
        remarks: 'Area reconciled (+5L) during 2002 traverse resurvey.',
      },
      {
        dagNumber: '104/212',
        parentDagNumber: '104',
        pattaNumber: '49',
        pattaType: 'Khiraj Myadi',
        landClass: 'Basti',
        areaLessas: fromBKL(2, 0, 0),
        revenueInr: 16.0,
        pattadars: [
          {
            id: 'P-104-3',
            name: 'Anjana Bora',
            guardianName: 'W/o Hemanta Bora',
            sharePercent: 100,
          },
        ],
        polygon: [
          { x: 232, y: 225 },
          { x: 360, y: 225 },
          { x: 360, y: 420 },
          { x: 232, y: 420 },
        ],
        remarks: 'Reclassified from Faringati to Basti; urban residential use.',
      },
    ],
  },
  {
    id: 'EVT-2011-006',
    effectiveDate: '2011-02-10',
    recordedDate: '2011-04-22',
    type: 'GOVT_ACQUISITION',
    orderRef: 'LA Case No. KRM/2010/77',
    sourceRecord: 'Land Acquisition Notification & Dharitree Entry',
    summary:
      'Acquisition of 0B-4K-0L from Dag 103 for PWD Ring Road widening; Dag 103 split into 103/301 (private, 2B-0K-0L) and 103/302 (Govt Road, 0B-4K-0L).',
    parentDags: ['103'],
    resultingDags: [
      {
        dagNumber: '103/301',
        parentDagNumber: '103',
        pattaNumber: '18',
        pattaType: 'Khiraj Myadi',
        landClass: 'Sali',
        areaLessas: fromBKL(2, 0, 0), // 200 L
        revenueInr: 9.0,
        pattadars: [
          {
            id: 'P-103-1',
            name: 'Pranabjyoti Sharma',
            guardianName: 'S/o Keshab Sharma',
            sharePercent: 100,
          },
        ],
        polygon: [
          { x: 480, y: 40 },
          { x: 660, y: 40 },
          { x: 660, y: 162 },
          { x: 480, y: 162 },
        ],
        remarks: 'Remaining private parcel post PWD acquisition.',
      },
      {
        dagNumber: '103/302',
        parentDagNumber: '103',
        pattaNumber: '0 (Sarkari)',
        pattaType: 'Sarkari (Govt Khas)',
        landClass: 'Govt Road',
        areaLessas: fromBKL(0, 4, 0), // 80 L
        revenueInr: 0,
        pattadars: [
          {
            id: 'P-103-GOV',
            name: 'PWD (Assam) — Ring Road Corridor',
            guardianName: 'State Acquisition',
            sharePercent: 100,
          },
        ],
        polygon: [
          { x: 480, y: 162 },
          { x: 660, y: 162 },
          { x: 660, y: 210 },
          { x: 480, y: 210 },
        ],
        remarks: 'Acquired under LA Case KRM/2010/77 for public road.',
      },
    ],
  },
  {
    id: 'EVT-2018-007',
    effectiveDate: '2018-09-12',
    recordedDate: '2018-10-30',
    type: 'PARTITION_BATWARA',
    orderRef: 'e-Panjeeyan / Dharitree Mut. DIS/2018/1904',
    sourceRecord: 'Dharitree Digital Mutation Ledger',
    summary:
      'Formal partition of Dag 102 (3B-0K-0L) between co-pattadars Bimal Kalita (102/401, Patta 15) and Ramen Kalita (102/402, Patta 88).',
    parentDags: ['102'],
    resultingDags: [
      {
        dagNumber: '102/401',
        parentDagNumber: '102',
        pattaNumber: '15',
        pattaType: 'Khiraj Myadi',
        landClass: 'Basti',
        areaLessas: fromBKL(1, 2, 10), // 150 L
        revenueInr: 12.0,
        pattadars: [
          {
            id: 'P-102-2',
            name: 'Bimal Kalita',
            guardianName: 'S/o Late Harinath Kalita',
            sharePercent: 100,
          },
        ],
        polygon: [
          { x: 270, y: 40 },
          { x: 370, y: 40 },
          { x: 370, y: 210 },
          { x: 270, y: 210 },
        ],
        remarks: 'Western half allotted to Bimal Kalita.',
      },
      {
        dagNumber: '102/402',
        parentDagNumber: '102',
        pattaNumber: '88',
        pattaType: 'Khiraj Myadi',
        landClass: 'Basti',
        areaLessas: fromBKL(1, 2, 10), // 150 L
        revenueInr: 12.0,
        pattadars: [
          {
            id: 'P-102-3',
            name: 'Ramen Kalita',
            guardianName: 'S/o Late Harinath Kalita',
            sharePercent: 100,
          },
        ],
        polygon: [
          { x: 370, y: 40 },
          { x: 470, y: 40 },
          { x: 470, y: 210 },
          { x: 370, y: 210 },
        ],
        remarks: 'Eastern half allotted to Ramen Kalita under Patta 88.',
      },
    ],
  },
  {
    id: 'EVT-2023-008',
    effectiveDate: '2023-05-19',
    recordedDate: '2023-06-08',
    type: 'MUTATION_SALE',
    orderRef: 'e-Panjeeyan Deed 4419/2023 | Dharitree Mut. DIS/2023/615',
    sourceRecord: 'Dharitree & e-Panjeeyan Integrated Record',
    summary:
      'Sale of Dag 102/402 (Patta 88, 1B-2K-10L) from Ramen Kalita to TechnoNorth Agro Pvt. Ltd.',
    parentDags: ['102/402'],
    resultingDags: [
      {
        dagNumber: '102/402',
        parentDagNumber: '102',
        pattaNumber: '88',
        pattaType: 'Khiraj Myadi',
        landClass: 'Basti',
        areaLessas: fromBKL(1, 2, 10),
        revenueInr: 12.0,
        pattadars: [
          {
            id: 'P-102-4',
            name: 'TechnoNorth Agro Pvt. Ltd.',
            guardianName: 'Rep. by Director A. Gogoi',
            sharePercent: 100,
          },
        ],
        polygon: [
          { x: 370, y: 40 },
          { x: 470, y: 40 },
          { x: 470, y: 210 },
          { x: 370, y: 210 },
        ],
        remarks: 'Digital e-Mutation completed via Mission Basundhara 2.0.',
      },
    ],
  },
];
