import React from 'react';
import styles from './page.module.css';

type ReplaceRow = {
  oldServopack: string;
  oldMotor: string;
  newServopack: string;
  newMotor: string;
  pattern1: string;
  pattern2: string;
  precaution?: string;
};

const sgmaHtoSgm7aRows: ReplaceRow[] = [
  {
    oldServopack: 'SGDM-A3ADA / SGDH-A3AE alone / SGDJ-A3A* / SGDH-A3AE + JUSP-NS1**',
    oldMotor: 'SGMAH-A3A',
    newServopack: 'SGD7S-R70A00A / SGD7W-1R6A00A / SGD7S-R70A10A / SGD7W-1R6A10A',
    newMotor: 'SGM7A-A5A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'Use 50W as there is no setting for 30W. SGD7S depth is 10 mm longer than SGDM/SGDH and 20 mm longer than SGDJ. Motor shaft diameter changes from φ6 to φ8.',
  },
  {
    oldServopack: 'SGDM-A5ADA / SGDH-A5AE alone / SGDJ-A5A* / SGDH-A5AE + JUSP-NS1**',
    oldMotor: 'SGMAH-A5A',
    newServopack: 'SGD7S-R70A00A / SGD7W-1R6A00A / SGD7S-R70A10A / SGD7W-1R6A10A',
    newMotor: 'SGM7A-A5A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'SGD7S depth is 10 mm longer than SGDM/SGDH and 20 mm longer than SGDJ. Motor shaft diameter changes from φ6 to φ8.',
  },
  {
    oldServopack: 'SGDM-01ADA / SGDH-01AE alone / SGDJ-01A* / SGDH-01AE + JUSP-NS1**',
    oldMotor: 'SGMAH-01A',
    newServopack: 'SGD7S-R90A00A / SGD7W-1R6A00A / SGD7S-R90A10A / SGD7W-1R6A10A',
    newMotor: 'SGM7A-01A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'SGD7S depth is 10 mm longer than SGDM/SGDH and 20 mm longer than SGDJ. Main circuit condenser capacity differs; investigate regenerative capacity again.',
  },
  {
    oldServopack: 'SGDM-02ADA / SGDH-02AE alone / SGDJ-02A* / SGDH-02AE + JUSP-NS1**',
    oldMotor: 'SGMAH-02A',
    newServopack: 'SGD7S-1R6A00A / SGD7W-1R6A00A / SGD7S-1R6A10A / SGD7W-1R6A10A',
    newMotor: 'SGM7A-02A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'SGD7S depth is 10 mm longer than SGDM/SGDH and 20 mm longer than SGDJ. Main circuit condenser capacity differs; investigate regenerative capacity again.',
  },
  {
    oldServopack: 'SGDM-04ADA / SGDH-04AE alone / SGDJ-04A* / SGDH-04AE + JUSP-NS1**',
    oldMotor: 'SGMAH-04A',
    newServopack: 'SGD7S-2R8A00A / SGD7W-2R8A00A / SGD7S-2R8A10A / SGD7W-2R8A10A',
    newMotor: 'SGM7A-04A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'SGD7S depth is 40 mm longer than SGDM/SGDH and 50 mm longer than SGDJ. Main circuit condenser capacity differs; investigate regenerative capacity again.',
  },
  {
    oldServopack: 'SGDM-08ADA / SGDH-08AE alone / SGDH-08AE + JUSP-NS1**',
    oldMotor: 'SGMAH-08A',
    newServopack: 'SGD7S-5R5A00A / SGD7W-5R5A00A / SGD7S-5R5A10A / SGD7W-5R5A10A',
    newMotor: 'SGM7A-08A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'Motor shaft diameter changes from φ16 to φ19. Main circuit condenser capacity differs; investigate regenerative capacity again.',
  },
];

const sgmaHtoSgm7jRows: ReplaceRow[] = [
  {
    oldServopack: 'SGDM-A3ADA / SGDH-A3AE alone / SGDJ-A3A* / SGDH-A3AE + JUSP-NS1**',
    oldMotor: 'SGMAH-A3A',
    newServopack: 'SGD7S-R70A00A / SGD7W-1R6A00A / SGD7S-R70A10A / SGD7W-1R6A10A',
    newMotor: 'SGM7J-A5A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'Use 50W as there is no setting for 30W. SGD7S depth is 10 mm longer than SGDM/SGDH and 20 mm longer than SGDJ. Motor shaft diameter changes from φ6 to φ8.',
  },
  {
    oldServopack: 'SGDM-A5ADA / SGDH-A5AE alone / SGDJ-A5A* / SGDH-A5AE + JUSP-NS1**',
    oldMotor: 'SGMAH-A5A',
    newServopack: 'SGD7S-R70A00A / SGD7W-1R6A00A / SGD7S-R70A10A / SGD7W-1R6A10A',
    newMotor: 'SGM7J-A5A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'SGD7S depth is 10 mm longer than SGDM/SGDH and 20 mm longer than SGDJ. Motor shaft diameter changes from φ6 to φ8. Inertia moment ratio will be greater; perform servo tuning again.',
  },
  {
    oldServopack: 'SGDM-01ADA / SGDH-01AE alone / SGDJ-01A* / SGDH-01AE + JUSP-NS1**',
    oldMotor: 'SGMAH-01A',
    newServopack: 'SGD7S-R90A00A / SGD7W-1R6A00A / SGD7S-R90A10A / SGD7W-1R6A10A',
    newMotor: 'SGM7J-01A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'SGD7S depth is 10 mm longer than SGDM/SGDH and 20 mm longer than SGDJ. Main circuit condenser capacity differs; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
  {
    oldServopack: 'SGDM-02ADA / SGDH-02AE alone / SGDJ-02A* / SGDH-02AE + JUSP-NS1**',
    oldMotor: 'SGMAH-02A',
    newServopack: 'SGD7S-1R6A00A / SGD7W-1R6A00A / SGD7S-1R6A10A / SGD7W-1R6A10A',
    newMotor: 'SGM7J-02A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'SGD7S depth is 10 mm longer than SGDM/SGDH and 20 mm longer than SGDJ. Main circuit condenser capacity differs; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
  {
    oldServopack: 'SGDM-04ADA / SGDH-04AE alone / SGDJ-04A* / SGDH-04AE + JUSP-NS1**',
    oldMotor: 'SGMAH-04A',
    newServopack: 'SGD7S-2R8A00A / SGD7W-2R8A00A / SGD7S-2R8A10A / SGD7W-2R8A10A',
    newMotor: 'SGM7J-04A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'SGD7S depth is 40 mm longer than SGDM/SGDH and 50 mm longer than SGDJ. Main circuit condenser capacity differs; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
  {
    oldServopack: 'SGDM-08ADA / SGDH-08AE alone / SGDH-08AE + JUSP-NS1**',
    oldMotor: 'SGMAH-08A',
    newServopack: 'SGD7S-5R5A00A / SGD7W-5R5A00A / SGD7S-5R5A10A / SGD7W-5R5A10A',
    newMotor: 'SGM7J-08A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'Motor shaft diameter changes from φ16 to φ19. Main circuit condenser capacity differs; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
];

const sgmPHtoSgm7pRows: ReplaceRow[] = [
  {
    oldServopack: 'SGDM-01ADA / SGDH-01AE alone / SGDJ-01A* / SGDH-01AE + JUSP-NS1**',
    oldMotor: 'SGMPH-01A',
    newServopack: 'SGD7S-R90A00A / SGD7W-1R6A00A / SGD7S-R90A10A / SGD7W-1R6A10A',
    newMotor: 'SGM7P-01A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'SGM7P-type planned release in 2014.',
  },
  {
    oldServopack: 'SGDM-02ADA / SGDH-02BE alone / SGDJ-02A* / SGDH-02AE + JUSP-NS1**',
    oldMotor: 'SGMPH-02A',
    newServopack: 'SGD7S-1R6A00A / SGD7W-1R6A00A / SGD7S-1R6A10A / SGD7W-1R6A10A',
    newMotor: 'SGM7P-02A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'SGM7P-type planned release in 2014.',
  },
  {
    oldServopack: 'SGDM-04ADA / SGDH-04AE alone / SGDJ-04A* / SGDH-04AE + JUSP-NS1**',
    oldMotor: 'SGMPH-04A',
    newServopack: 'SGD7S-2R8A00A / SGD7W-2R8A00A / SGD7S-2R8A10A / SGD7W-2R8A10A',
    newMotor: 'SGM7P-04A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'SGM7P-type planned release in 2014.',
  },
  {
    oldServopack: 'SGDM-08ADA / SGDH-08AE alone / SGDH-08AE + JUSP-NS1**',
    oldMotor: 'SGMPH-08A',
    newServopack: 'SGD7S-5R5A00A / SGD7W-5R5A00A / SGD7S-5R5A10A / SGD7W-5R5A10A',
    newMotor: 'SGM7P-08A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'SGM7P-type planned release in 2014.',
  },
  {
    oldServopack: 'SGDM-15ADA / SGDH-15AE alone / SGDH-15AE + JUSP-NS1**',
    oldMotor: 'SGMPH-15A',
    newServopack: 'SGD7S-120A00A / SGD7S-120A10A',
    newMotor: 'SGM7P-15A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'SGM7P-type planned release in 2014.',
  },
];

const sgmPHtoSgm7jRows: ReplaceRow[] = [
  {
    oldServopack: 'SGDM-01ADA / SGDH-01AE alone / SGDJ-01A* / SGDH-01AE + JUSP-NS1**',
    oldMotor: 'SGMPH-01A',
    newServopack: 'SGD7S-R90A00A / SGD7W-1R6A00A / SGD7S-R90A10A / SGD7W-1R6A10A',
    newMotor: 'SGM7J-01A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'External motor dimension differs. Main circuit condenser capacity differs; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
  {
    oldServopack: 'SGDM-02ADA / SGDH-02BE alone / SGDJ-02A* / SGDH-02AE + JUSP-NS1**',
    oldMotor: 'SGMPH-02A',
    newServopack: 'SGD7S-1R6A00A / SGD7W-1R6A00A / SGD7S-1R6A10A / SGD7W-1R6A10A',
    newMotor: 'SGM7J-02A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'External motor dimension differs. Main circuit condenser capacity differs; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
  {
    oldServopack: 'SGDM-04ADA / SGDH-04AE alone / SGDJ-04A* / SGDH-04AE + JUSP-NS1**',
    oldMotor: 'SGMPH-04A',
    newServopack: 'SGD7S-2R8A00A / SGD7W-2R8A00A / SGD7S-2R8A10A / SGD7W-2R8A10A',
    newMotor: 'SGM7J-04A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'External motor dimension differs. Main circuit condenser capacity differs; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
  {
    oldServopack: 'SGDM-08ADA / SGDH-08AE alone / SGDH-08AE + JUSP-NS1**',
    oldMotor: 'SGMPH-08A',
    newServopack: 'SGD7S-5R5A00A / SGD7W-5R5A00A / SGD7S-5R5A10A / SGD7W-5R5A10A',
    newMotor: 'SGM7J-08A',
    pattern1: '○',
    pattern2: '○',
    precaution: 'External motor dimension differs. Main circuit condenser capacity differs; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
  {
    oldServopack: 'SGDM-15ADA / SGDH-15AE alone / SGDH-15AE + JUSP-NS1**',
    oldMotor: 'SGMPH-15A',
    newServopack: '-',
    newMotor: '-',
    pattern1: '-',
    pattern2: '-',
    precaution: 'SGM7J-type has up to 850W variant. 1.5kW SGMPH cannot be replaced with SGM7J.',
  },
];

const sgmSHtoSgm7aRows: ReplaceRow[] = [
  {
    oldServopack: 'SGDM-10ADA / SGDH-10AE alone / SGDH-10AE + JUSP-NS1**',
    oldMotor: 'SGMSH-10A',
    newServopack: 'SGD7S-120A00A / SGD7S-120A10A',
    newMotor: 'SGM7A-10A',
    pattern1: '○',
    pattern2: '×',
    precaution: 'Main circuit condenser capacity differs; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
  {
    oldServopack: 'SGDM-15ADA / SGDH-15AE alone / SGDH-15AE + JUSP-NS1**',
    oldMotor: 'SGMSH-15A',
    newServopack: 'SGD7S-120A00A / SGD7S-120A10A',
    newMotor: 'SGM7A-15A',
    pattern1: '○',
    pattern2: '×',
    precaution: 'Main circuit condenser capacity differs; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
  {
    oldServopack: 'SGDM-20ADA / SGDH-20AE alone / SGDH-20AE + JUSP-NS1**',
    oldMotor: 'SGMSH-20A',
    newServopack: 'SGD7S-180A00A / SGD7S-180A10A',
    newMotor: 'SGM7A-20A',
    pattern1: '○',
    pattern2: '×',
    precaution: 'Main circuit condenser capacity differs; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
  {
    oldServopack: 'SGDM-30ADA / SGDH-30AE alone / SGDH-30AE + JUSP-NS1**',
    oldMotor: 'SGMSH-30A',
    newServopack: 'SGD7S-200A00A / SGD7S-200A10A',
    newMotor: 'SGM7A-30A',
    pattern1: '○',
    pattern2: '×',
    precaution: 'Main circuit condenser capacity differs; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
  {
    oldServopack: 'SGDM-40ADA / SGDH-40AE alone / SGDH-40AE + JUSP-NS1**',
    oldMotor: 'SGMSH-40A',
    newServopack: '-',
    newMotor: '-',
    pattern1: '-',
    pattern2: '-',
    precaution: 'Model with more than 3.0kW capacity is not yet released; scheduled for sequential release.',
  },
  {
    oldServopack: 'SGDM-50ADA / SGDH-50AE alone / SGDH-50AE + JUSP-NS1**',
    oldMotor: 'SGMSH-50A',
    newServopack: '-',
    newMotor: '-',
    pattern1: '-',
    pattern2: '-',
    precaution: 'Model with more than 3.0kW capacity is not yet released; scheduled for sequential release.',
  },
];

const sgmGH1500Rows: ReplaceRow[] = [
  {
    oldServopack: 'SGDM-05ADA / SGDH-05AE alone / SGDH-05AE + JUSP-NS1**',
    oldMotor: 'SGMGH-05A□A',
    newServopack: 'SGD7S-3R8A00A / SGD7W-5R5A00A / SGD7S-3R8A10A / SGD7W-5R5A10A',
    newMotor: 'SGM7G-05A',
    pattern1: '○',
    pattern2: '×',
    precaution: 'Motor shaft diameter changes from φ19 to φ16. Flange angle changes from □130 to □90. Main circuit condenser and regenerative resistance capacities differ; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
  {
    oldServopack: 'SGDM-10ADA / SGDH-10AE alone / SGDH-10AE + JUSP-NS1**',
    oldMotor: 'SGMGH-09A□A',
    newServopack: 'SGD7S-7R6A00A / SGD7S-7R6A10A',
    newMotor: 'SGM7G-09A',
    pattern1: '○',
    pattern2: '×',
    precaution: 'Motor shaft diameter changes from φ19 to φ24. Regenerative resistance capacity differs; investigate regenerative capacity again.',
  },
  {
    oldServopack: 'SGDM-15ADA / SGDH-15AE alone / SGDH-15AE + JUSP-NS1**',
    oldMotor: 'SGMGH-13A□A',
    newServopack: 'SGD7S-120A00A / SGD7S-120A10A',
    newMotor: 'SGM7G-13A',
    pattern1: '○',
    pattern2: '×',
    precaution: 'Motor shaft diameter changes from φ22 to φ24. Regenerative resistance capacity differs; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
  {
    oldServopack: 'SGDM-20ADA / SGDH-20AE alone / SGDH-20AE + JUSP-NS1**',
    oldMotor: 'SGMGH-20A□A',
    newServopack: 'SGD7S-180A00A / SGD7S-180A10A',
    newMotor: 'SGM7G-20A',
    pattern1: '○',
    pattern2: '×',
    precaution: 'Motor shaft diameter changes from φ35 to φ24. Flange angle changes from □180 to □130. Regenerative resistance capacity differs; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
  {
    oldServopack: 'SGDM-30ADA / SGDH-30AE alone / SGDH-30AE + JUSP-NS1**',
    oldMotor: 'SGMGH-30A□A',
    newServopack: '-',
    newMotor: '-',
    pattern1: '-',
    pattern2: '-',
    precaution: 'Model with more than 3.0kW capacity is not yet released; scheduled for sequential release.',
  },
];

const sgmGH1000Rows: ReplaceRow[] = [
  {
    oldServopack: 'SGDH-05AE alone / SGDH-05AE + JUSP-NS1**',
    oldMotor: 'SGMGH-03A□B',
    newServopack: 'SGD7S-3R8A00A / SGD7W-5R5A00A / SGD7S-3R8A10A / SGD7W-5R5A00A',
    newMotor: 'SGM7G-05A',
    pattern1: '○',
    pattern2: '×',
    precaution: 'Motor shaft diameter changes from φ19 to φ16. Flange angle changes from □130 to □90. Main circuit condenser and regenerative resistance capacities differ; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
  {
    oldServopack: 'SGDH-08ADA / SGDH-08AE alone / SGDH-08AE + JUSP-NS1**',
    oldMotor: 'SGMGH-06A□B',
    newServopack: 'SGD7S-7R6A00A / SGD7S-7R6A10A',
    newMotor: 'SGM7G-09A',
    pattern1: '○',
    pattern2: '×',
    precaution: 'Motor shaft diameter changes from φ19 to φ24. Rated torque slightly decreases from 5.68 to 5.39 N·m. Regenerative resistance capacity differs; investigate regenerative capacity again.',
  },
  {
    oldServopack: 'SGDH-10ADA / SGDH-10AE alone / SGDH-10AE + JUSP-NS1**',
    oldMotor: 'SGMGH-09A□B',
    newServopack: 'SGD7S-120A00A / SGD7S-120A10A',
    newMotor: 'SGM7G-13A',
    pattern1: '○',
    pattern2: '×',
    precaution: 'Motor shaft diameter changes from φ22 to φ24. Rated torque slightly decreases from 8.62 to 8.34 N·m. Regenerative resistance capacity differs; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
  {
    oldServopack: 'SGDM-15ADA / SGDH-15AE alone / SGDH-15AE + JUSP-NS1**',
    oldMotor: 'SGMGH-12A□B',
    newServopack: 'SGD7S-180A00A / SGD7S-180A10A',
    newMotor: 'SGMGV-20A',
    pattern1: '○',
    pattern2: '×',
    precaution: 'Motor shaft diameter changes from φ35 to φ24. Flange angle changes from □180 to □130. SERVOPACK height increases by 20 mm. Rated torque slightly decreases from 8.62 to 8.34 N·m. Regenerative resistance capacity differs; investigate regenerative capacity again. Inertia moment ratio will be greater; perform servo tuning again.',
  },
];

function ReplaceTable({ title, rows }: { title: string; rows: ReplaceRow[] }) {
  return (
    <section>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th colSpan={2}>Model used Σ-II Series</th>
              <th colSpan={2}>Replacement model Σ-7 Series</th>
              <th colSpan={2}>Replacement method</th>
              <th rowSpan={2}>Precautions</th>
            </tr>
            <tr>
              <th>SERVOPACK</th>
              <th>Servo Motor</th>
              <th>SERVOPACK</th>
              <th>Servo Motor</th>
              <th>Pattern 1</th>
              <th>Pattern 2</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td className={styles.left}>{r.oldServopack}</td>
                <td>{r.oldMotor}</td>
                <td className={styles.left}>{r.newServopack}</td>
                <td>{r.newMotor}</td>
                <td className={styles.circle}>{r.pattern1}</td>
                <td className={r.pattern2 === '×' ? styles.cross : styles.circle}>{r.pattern2}</td>
                <td className={styles.left}>{r.precaution ?? ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function SigmaIIToSigma7Page() {
  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.title}>Sigma-II to Sigma-7 Transition Guide</h1>
      <p className={styles.subtitle}>
        Instructions for replacement with Σ-7 series — Motor: Σ-II (SGMAH, SGMPH, SGMGH, SGMSH) / SERVOPACK: Σ-II AC power input Type (SGDM, SGDH, SGDJ)
      </p>

      <div className={styles.noticeBox}>
        <strong>Note:</strong> AC100V, AC400V and DC power input are not yet released. They are scheduled to be released in sequence.
      </div>

      <ReplaceTable title="Replacement of SGMAH (for 200V) with SGM7A" rows={sgmaHtoSgm7aRows} />
      <ReplaceTable title="Replacement of SGMAH (for 200V) with SGM7J" rows={sgmaHtoSgm7jRows} />
      <ReplaceTable title="Replacement of SGMPH (for 200V) with SGM7P" rows={sgmPHtoSgm7pRows} />
      <ReplaceTable title="Replacement of SGMPH (for 200V) with SGM7J" rows={sgmPHtoSgm7jRows} />
      <ReplaceTable title="Replacement of SGMSH (for 200V) with SGM7A" rows={sgmSHtoSgm7aRows} />
      <ReplaceTable title="Replacement of SGMGH (1500 min⁻¹) with SGM7G" rows={sgmGH1500Rows} />
      <ReplaceTable title="Replacement of SGMGH (1000 min⁻¹) with SGM7G" rows={sgmGH1000Rows} />

      <div className={styles.notes}>
        <p>Source: Yaskawa Sigma-II to Sigma-7 Transition Guide, 14H-011.</p>
        <p>* SGDJ models are listed in the source with an asterisk; verify exact suffix before ordering.</p>
        <p>** JUSP-NS1 is an encoder-related note in the original table.</p>
        <p>Final replacement selection must be verified against the exact motor/SERVOPACK suffix, existing cables, and mechanical dimensions.</p>
      </div>
    </div>
  );
}