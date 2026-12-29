import React from 'react';
import styles from './page.module.css';

type ReplaceRow = {
  oldServopack: string;
  oldMotor: string;
  newServopack: string;
  newMotor: string;
  pattern1: string;
  pattern2: string;
  note?: string;
};

const sgmjvRows: ReplaceRow[] = [
  { oldServopack: 'SGDV-R70A', oldMotor: 'SGMJV-A5A', newServopack: 'SGD7S-R70A / SGD7W-1R6A', newMotor: 'SGM7J-A5A', pattern1: '○', pattern2: '○', note: 'Pattern 2: IP65, encoder cable lead direction is anti-load.' },
  { oldServopack: 'SGDV-R90A', oldMotor: 'SGMJV-01A', newServopack: 'SGD7S-R90A / SGD7W-1R6A', newMotor: 'SGM7J-01C', pattern1: '○', pattern2: '○', note: 'Pattern 2: IP65, encoder cable lead direction is anti-load.' },
  { oldServopack: 'SGDV-1R6A', oldMotor: 'SGMJV-C2A / SGMJV-02A', newServopack: 'SGD7S-1R6A / SGD7W-1R6A', newMotor: 'SGM7J-C2A / SGM7J-02A', pattern1: '○', pattern2: '○', note: 'Pattern 2: IP65, encoder cable lead direction is anti-load.' },
  { oldServopack: 'SGDV-2R8A', oldMotor: 'SGMJV-04A', newServopack: 'SGD7S-2R8A / SGD7W-2R8A', newMotor: 'SGM7J-04A', pattern1: '○', pattern2: '○', note: 'Pattern 2: IP65, encoder cable lead direction is anti-load.' },
  { oldServopack: 'SGDV-5R5A', oldMotor: 'SGMJV-06A / SGMJV-08A', newServopack: 'SGD7S-5R5A / SGD7W-5R5A', newMotor: 'SGM7J-06A / SGM7J-08A', pattern1: '○', pattern2: '○', note: 'Pattern 2: IP65, encoder cable lead direction is anti-load.' },
];

const sgmaRows: ReplaceRow[] = [
  { oldServopack: 'SGDV-R70A', oldMotor: 'SGMAV-A5A', newServopack: 'SGD7S-R70A / SGD7W-1R6A', newMotor: 'SGM7A-A5A', pattern1: '○', pattern2: '○' },
  { oldServopack: 'SGDV-R90A', oldMotor: 'SGMAV-01A', newServopack: 'SGD7S-R90A / SGD7W-1R6A', newMotor: 'SGM7A-01C', pattern1: '○', pattern2: '○' },
  { oldServopack: 'SGDV-1R6A', oldMotor: 'SGMAV-C2A / SGMAV-02A', newServopack: 'SGD7S-1R6A / SGD7W-1R6A', newMotor: 'SGM7A-C2A / SGM7A-02A', pattern1: '○', pattern2: '○' },
  { oldServopack: 'SGDV-2R8A', oldMotor: 'SGMAV-04A', newServopack: 'SGD7S-2R8A / SGD7W-2R8A', newMotor: 'SGM7A-04A', pattern1: '○', pattern2: '○' },
  { oldServopack: 'SGDV-5R5A', oldMotor: 'SGMAV-06A / SGMAV-08A', newServopack: 'SGD7S-5R5A / SGD7W-5R5A', newMotor: 'SGM7A-06A / SGM7A-08A', pattern1: '○', pattern2: '○' },
  { oldServopack: 'SGDV-120A', oldMotor: 'SGMAV-10A', newServopack: 'SGD7S-120A', newMotor: 'SGM7A-10A', pattern1: '○', pattern2: '○' },
  { oldServopack: 'SGDS-120A', oldMotor: 'SGMSV-10A / SGMSV-15A', newServopack: 'SGD7S-120A', newMotor: 'SGM7A-10A / SGM7A-15A', pattern1: '○', pattern2: '×', note: 'SGMSV-10A replacement SGM7A-10A appearance differs; check catalogue.' },
  { oldServopack: 'SGDV-180A', oldMotor: 'SGMSV-20A', newServopack: 'SGD7S-180A', newMotor: 'SGM7A-20A', pattern1: '○', pattern2: '○' },
  { oldServopack: 'SGDV-200A', oldMotor: 'SGMSV-25A / SGMSV-30A', newServopack: 'SGD7S-200A', newMotor: 'SGM7A-25A / SGM7A-30A', pattern1: '○', pattern2: '○' },
];

const sgmpsRows: ReplaceRow[] = [
  { oldServopack: 'SGDV-R90A', oldMotor: 'SGMPS-01A', newServopack: 'SGD7S-R90A / SGD7W-1R6A', newMotor: 'SGM7P-01A', pattern1: '○', pattern2: '○' },
  { oldServopack: 'SGDV-2R8A', oldMotor: 'SGMPS-02A / SGMPS-04A', newServopack: 'SGD7S-1R6A / SGD7S-2R8A / SGD7W-1R6A / SGD7W-2R8A', newMotor: 'SGM7P-02A / SGM7P-04A', pattern1: '○', pattern2: '○' },
  { oldServopack: 'SGDV-5R5A', oldMotor: 'SGMPS-08A', newServopack: 'SGD7S-5R5A / SGD7W-5R5A', newMotor: 'SGM7P-08A', pattern1: '○', pattern2: '○' },
  { oldServopack: 'SGDV-120A', oldMotor: 'SGMPS-15A', newServopack: 'SGD7S-120A', newMotor: 'SGM7P-15A', pattern1: '○', pattern2: '○' },
];

const sgmgvRows: ReplaceRow[] = [
  { oldServopack: 'SGDV-3R8A', oldMotor: 'SGMGV-03A / SGMGV-05A', newServopack: 'SGD7S-3R8A / SGD7W-5R5A', newMotor: 'SGM7G-03A / SGM7G-05A', pattern1: '○', pattern2: '○' },
  { oldServopack: 'SGDV-7R6A', oldMotor: 'SGMGV-09A', newServopack: 'SGD7S-7R6A / SGD7W-7R6A', newMotor: 'SGM7G-09A', pattern1: '○', pattern2: '○' },
  { oldServopack: 'SGDV-120A', oldMotor: 'SGMGV-13A', newServopack: 'SGD7S-120A', newMotor: 'SGM7G-13A', pattern1: '○', pattern2: '○' },
  { oldServopack: 'SGDV-180A', oldMotor: 'SGMGV-20A', newServopack: 'SGD7S-180A', newMotor: 'SGM7G-20A', pattern1: '○', pattern2: '○' },
];

function ReplacementTable({ title, rows, note }: { title: string; rows: ReplaceRow[]; note?: string }) {
  return (
    <section>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th colSpan={2}>Model currently in use &lt;Σ-V series&gt;</th>
              <th colSpan={2}>Replacement model &lt;Σ-7 series&gt;</th>
              <th colSpan={2}>Replacement method</th>
              <th rowSpan={2}>Precautions</th>
            </tr>
            <tr>
              <th>SERVOPACK</th>
              <th>Servo motor</th>
              <th>SERVOPACK</th>
              <th>Servo motor</th>
              <th>Pattern 1</th>
              <th>Pattern 2</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td>{r.oldServopack}</td>
                <td>{r.oldMotor}</td>
                <td>{r.newServopack}</td>
                <td>{r.newMotor}</td>
                <td className={styles.circle}>{r.pattern1}</td>
                <td className={r.pattern2 === '×' ? styles.cross : styles.circle}>{r.pattern2}</td>
                <td className={styles.left}>{r.note ?? ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className={styles.notes}>{note}</p>}
    </section>
  );
}

export default function SigmaVToSigma7Page() {
  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.title}>Sigma-5 to Sigma-7 Transition Guide</h1>
      <p className={styles.subtitle}>
        For replacement of Motor: Σ-V (SGMJV, SGMAV, SGMSV, SGMPS, SGMGV) / SERVOPACK: Σ-V (SGDV)
      </p>

      <div className={styles.conceptBox}>
        <h3>1-2. Concept of replacement</h3>
        <p>The methods for replacing the Σ-V series servo motor / SERVOPACK are as follows:</p>
        <ul>
          <li><strong>Option 1:</strong> Replace all servo motor / SERVOPACK / motor and encoder cables to Σ-7 series.</li>
          <li><strong>Option 2:</strong> Replace only the servo motor / SERVOPACK and use the existing cables.</li>
        </ul>
        <p>Option 2 restrictions:</p>
        <ul>
          <li>Protective structure for waterproofing is IP65 for SGM7J and SGM7A (1kW or below).</li>
          <li>The lead direction of encoder cable in SGM7J and SGM7A (1kW or below) is anti-load.</li>
        </ul>
      </div>

      <ReplacementTable title="1-3. Replacement of SGMJV with SGM7J (Rotational, 200V)" rows={sgmjvRows} />
      <ReplacementTable title="Replacement of SGMAV and SGMSV with SGM7A (Rotational, 200V)" rows={sgmaRows} />
      <ReplacementTable title="Replacement of SGMPS with SGM7P (Rotational, 200V)" rows={sgmpsRows} />
      <ReplacementTable title="Replacement of SGMGV with SGM7G (Rotational, 200V)" rows={sgmgvRows} />

      <div className={styles.notes}>
        <p>Source: Yaskawa Sigma-5 to Sigma-7 Transition Guide, 14H-001.</p>
        <p>Note: Final replacement selection should be verified against the exact motor/SERVOPACK suffix and existing cable configuration.</p>
      </div>
    </div>
  );
}