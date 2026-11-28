export type PattaType =
  | 'Khiraj Myadi'
  | 'Eksona'
  | 'Nisf-Khiraj'
  | 'Sarkari (Govt Khas)';

export type LandClass =
  | 'Basti'
  | 'Rupit'
  | 'Sali'
  | 'Faringati'
  | 'Jalashoy'
  | 'Govt Road';

export type EventType =
  | 'INITIAL_SETTLEMENT'
  | 'MUTATION_SALE'
  | 'INHERITANCE'
  | 'PARTITION_BATWARA'
  | 'RECLASSIFICATION'
  | 'RESURVEY_CORRECTION'
  | 'GOVT_ACQUISITION';

export interface Pattadar {
  id: string;
  name: string;
  guardianName: string;
  sharePercent: number;
  address?: string;
}

export interface Point2D {
  x: number;
  y: number;
}

export interface DagSnapshot {
  dagNumber: string;
  parentDagNumber?: string;
  pattaNumber: string;
  pattaType: PattaType;
  landClass: LandClass;
  areaLessas: number; // 1 Bigha = 5 Katha = 100 Lessa
  revenueInr: number;
  pattadars: Pattadar[];
  polygon: Point2D[];
  remarks: string;
  lastEventId: string;
  lastEventDate: string;
}

export interface LandEvent {
  id: string;
  effectiveDate: string; // YYYY-MM-DD
  recordedDate: string; // YYYY-MM-DD
  type: EventType;
  orderRef: string;
  sourceRecord: string;
  summary: string;
  parentDags: string[];
  resultingDags: Omit<DagSnapshot, 'lastEventId' | 'lastEventDate'>[];
}

export interface VillageMetadata {
  id: string;
  district: string;
  revenueCircle: string;
  mouza: string;
  villageName: string;
  mapSheetNo: string;
  disclaimer: string;
}

export interface VillageStateAtDate {
  targetDate: string;
  dags: DagSnapshot[];
  eventsApplied: LandEvent[];
  totalAreaLessas: number;
}

export interface DagDiff {
  dagNumber: string;
  status: 'UNCHANGED' | 'MODIFIED' | 'SPLIT_OR_NEW' | 'RETIRED';
  fromSnapshot?: DagSnapshot;
  toSnapshot?: DagSnapshot;
  changes: string[];
}

export interface LineageNode {
  dagNumber: string;
  pattaNumber: string;
  eventId: string;
  eventDate: string;
  eventType: EventType;
  orderRef: string;
  areaLessas: number;
  children: string[];
  parents: string[];
}
