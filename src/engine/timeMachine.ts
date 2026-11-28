import { formatBKL } from './area';
import {
  DagDiff,
  DagSnapshot,
  LandEvent,
  LineageNode,
  VillageStateAtDate,
} from './types';

/**
 * Reconstructs the complete village state (all active Dags, Pattas, Pattadars,
 * and cadastral polygons) as it stood on `targetDate` (YYYY-MM-DD).
 */
export function reconstructVillageAtDate(
  events: LandEvent[],
  targetDate: string
): VillageStateAtDate {
  const sorted = [...events].sort((a, b) =>
    a.effectiveDate.localeCompare(b.effectiveDate)
  );

  const dagMap = new Map<string, DagSnapshot>();
  const eventsApplied: LandEvent[] = [];

  for (const evt of sorted) {
    if (evt.effectiveDate > targetDate) {
      break;
    }
    eventsApplied.push(evt);

    // Retire parent dags that were replaced or partitioned by this event
    for (const parentDag of evt.parentDags) {
      dagMap.delete(parentDag);
    }

    // Insert resulting dag snapshots
    for (const res of evt.resultingDags) {
      dagMap.set(res.dagNumber, {
        ...res,
        lastEventId: evt.id,
        lastEventDate: evt.effectiveDate,
      });
    }
  }

  const dags = Array.from(dagMap.values()).sort((a, b) =>
    a.dagNumber.localeCompare(b.dagNumber, undefined, { numeric: true })
  );

  const totalAreaLessas = dags.reduce((acc, d) => acc + d.areaLessas, 0);

  return {
    targetDate,
    dags,
    eventsApplied,
    totalAreaLessas,
  };
}

/**
 * Computes a structured diff between two historical dates for side-by-side comparison.
 */
export function diffVillageStates(
  events: LandEvent[],
  fromDate: string,
  toDate: string
): DagDiff[] {
  const fromState = reconstructVillageAtDate(events, fromDate);
  const toState = reconstructVillageAtDate(events, toDate);

  const fromMap = new Map(fromState.dags.map((d) => [d.dagNumber, d]));
  const toMap = new Map(toState.dags.map((d) => [d.dagNumber, d]));

  const allKeys = Array.from(
    new Set([...fromMap.keys(), ...toMap.keys()])
  ).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  const diffs: DagDiff[] = [];

  for (const dagNumber of allKeys) {
    const fromDag = fromMap.get(dagNumber);
    const toDag = toMap.get(dagNumber);

    if (fromDag && !toDag) {
      diffs.push({
        dagNumber,
        status: 'RETIRED',
        fromSnapshot: fromDag,
        changes: ['Dag retired / partitioned into child Dags'],
      });
      continue;
    }

    if (!fromDag && toDag) {
      diffs.push({
        dagNumber,
        status: 'SPLIT_OR_NEW',
        toSnapshot: toDag,
        changes: [
          toDag.parentDagNumber
            ? `Created from parent Dag ${toDag.parentDagNumber}`
            : 'Newly settled Dag',
        ],
      });
      continue;
    }

    if (fromDag && toDag) {
      const changes: string[] = [];
      if (fromDag.pattaNumber !== toDag.pattaNumber) {
        changes.push(
          `Patta: ${fromDag.pattaNumber} → ${toDag.pattaNumber}`
        );
      }
      if (fromDag.landClass !== toDag.landClass) {
        changes.push(`Class: ${fromDag.landClass} → ${toDag.landClass}`);
      }
      if (fromDag.areaLessas !== toDag.areaLessas) {
        changes.push(
          `Area: ${formatBKL(fromDag.areaLessas)} → ${formatBKL(toDag.areaLessas)}`
        );
      }
      const fromOwners = fromDag.pattadars
        .map((p) => `${p.name} (${p.sharePercent}%)`)
        .join(', ');
      const toOwners = toDag.pattadars
        .map((p) => `${p.name} (${p.sharePercent}%)`)
        .join(', ');
      if (fromOwners !== toOwners) {
        changes.push(`Pattadar(s): ${fromOwners} → ${toOwners}`);
      }

      diffs.push({
        dagNumber,
        status: changes.length > 0 ? 'MODIFIED' : 'UNCHANGED',
        fromSnapshot: fromDag,
        toSnapshot: toDag,
        changes,
      });
    }
  }

  return diffs;
}

/**
 * Builds the full lineage graph (ancestors & descendants) for any Dag number.
 */
export function buildDagLineage(
  events: LandEvent[],
  targetDag: string
): LineageNode[] {
  const sorted = [...events].sort((a, b) =>
    a.effectiveDate.localeCompare(b.effectiveDate)
  );

  // Collect all nodes
  const nodes: LineageNode[] = [];
  for (const evt of sorted) {
    for (const res of evt.resultingDags) {
      nodes.push({
        dagNumber: res.dagNumber,
        pattaNumber: res.pattaNumber,
        eventId: evt.id,
        eventDate: evt.effectiveDate,
        eventType: evt.type,
        orderRef: evt.orderRef,
        areaLessas: res.areaLessas,
        parents: evt.parentDags,
        children: [],
      });
    }
  }

  // Link children
  for (const evt of sorted) {
    const childDags = evt.resultingDags.map((r) => r.dagNumber);
    for (const p of evt.parentDags) {
      for (const n of nodes) {
        if (n.dagNumber === p) {
          for (const c of childDags) {
            if (!n.children.includes(c)) n.children.push(c);
          }
        }
      }
    }
  }

  // Filter to connected component of targetDag (ancestors + descendants)
  const related = new Set<string>([targetDag]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const n of nodes) {
      if (related.has(n.dagNumber)) {
        for (const p of n.parents) {
          if (!related.has(p)) {
            related.add(p);
            changed = true;
          }
        }
        for (const c of n.children) {
          if (!related.has(c)) {
            related.add(c);
            changed = true;
          }
        }
      }
    }
  }

  return nodes.filter((n) => related.has(n.dagNumber));
}
