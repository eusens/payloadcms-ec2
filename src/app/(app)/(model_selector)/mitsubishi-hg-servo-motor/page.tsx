import React from 'react';
import styles from './page.module.css';

type ComboRow = {
  motor: string;
  amp200: string;
  amp100?: string;
  twoAxis?: string;
  threeAxis?: string;
  note?: string;
};

const mrKrRows: ComboRow[] = [
  {
    motor: 'HG-MR053 / HG-MR13',
    amp200: 'MR-J4-10A / MR-J4-10A-RJ / MR-J4-10B / MR-J4-10B-RJ / MR-J4-10B-RJ010 / MR-J4-10B-RJ020 / MR-J4-10GF / MR-J4-10GF-RJ',
    amp100: 'MR-J4-10A1 / MR-J4-10A1-RJ / MR-J4-10B1 / MR-J4-10B1-RJ / MR-J4-10B1-RJ020 / MR-J4-10GF1 / MR-J4-10GF1-RJ',
    twoAxis: 'MR-J4W2-22B / MR-J4W2-44B',
    threeAxis: 'MR-J4W3-222B / MR-J4W3-444B',
  },
  {
    motor: 'HG-MR23',
    amp200: 'MR-J4-20A / MR-J4-20A-RJ / MR-J4-20B / MR-J4-20B-RJ / MR-J4-20B-RJ010 / MR-J4-20B-RJ020 / MR-J4-20GF / MR-J4-20GF-RJ',
    amp100: 'MR-J4-20A1 / MR-J4-20A1-RJ / MR-J4-20B1 / MR-J4-20B1-RJ / MR-J4-20B1-RJ020 / MR-J4-20GF1 / MR-J4-20GF1-RJ',
    twoAxis: 'MR-J4W2-22B / MR-J4W2-44B',
    threeAxis: 'MR-J4W3-222B / MR-J4W3-444B',
  },
  {
    motor: 'HG-MR43',
    amp200: 'MR-J4-40A / MR-J4-40A-RJ / MR-J4-40B / MR-J4-40B-RJ / MR-J4-40B-RJ010 / MR-J4-40B-RJ020 / MR-J4-40GF / MR-J4-40GF-RJ',
    amp100: 'MR-J4-40A1 / MR-J4-40A1-RJ / MR-J4-40B1 / MR-J4-40B1-RJ / MR-J4-40B1-RJ020 / MR-J4-40GF1 / MR-J4-40GF1-RJ',
    twoAxis: 'MR-J4W2-44B / MR-J4W2-77B / MR-J4W2-1010B',
    threeAxis: 'MR-J4W3-444B',
  },
  {
    motor: 'HG-MR73',
    amp200: 'MR-J4-70A / MR-J4-70A-RJ / MR-J4-70B / MR-J4-70B-RJ / MR-J4-70B-RJ010 / MR-J4-70B-RJ020 / MR-J4-70GF / MR-J4-70GF-RJ',
    twoAxis: 'MR-J4W2-77B / MR-J4W2-1010B',
  },
  {
    motor: 'HG-KR053 / HG-KR13',
    amp200: 'MR-J4-10A / MR-J4-10A-RJ / MR-J4-10B / MR-J4-10B-RJ / MR-J4-10B-RJ010 / MR-J4-10B-RJ020 / MR-J4-10GF / MR-J4-10GF-RJ',
    amp100: 'MR-J4-10A1 / MR-J4-10A1-RJ / MR-J4-10B1 / MR-J4-10B1-RJ / MR-J4-10B1-RJ020 / MR-J4-10GF1 / MR-J4-10GF1-RJ',
    twoAxis: 'MR-J4W2-22B / MR-J4W2-44B',
    threeAxis: 'MR-J4W3-222B / MR-J4W3-444B',
  },
  {
    motor: 'HG-KR23',
    amp200: 'MR-J4-20A / MR-J4-20A-RJ / MR-J4-20B / MR-J4-20B-RJ / MR-J4-20B-RJ010 / MR-J4-20B-RJ020 / MR-J4-20GF / MR-J4-20GF-RJ',
    amp100: 'MR-J4-20A1 / MR-J4-20A1-RJ / MR-J4-20B1 / MR-J4-20B1-RJ / MR-J4-20B1-RJ020 / MR-J4-20GF1 / MR-J4-20GF1-RJ',
    twoAxis: 'MR-J4W2-22B / MR-J4W2-44B',
    threeAxis: 'MR-J4W3-222B / MR-J4W3-444B',
  },
  {
    motor: 'HG-KR43',
    amp200: 'MR-J4-40A / MR-J4-40A-RJ / MR-J4-40B / MR-J4-40B-RJ / MR-J4-40B-RJ010 / MR-J4-40B-RJ020 / MR-J4-40GF / MR-J4-40GF-RJ',
    amp100: 'MR-J4-40A1 / MR-J4-40A1-RJ / MR-J4-40B1 / MR-J4-40B1-RJ / MR-J4-40B1-RJ020 / MR-J4-40GF1 / MR-J4-40GF1-RJ',
    twoAxis: 'MR-J4W2-44B / MR-J4W2-77B / MR-J4W2-1010B',
    threeAxis: 'MR-J4W3-444B',
  },
  {
    motor: 'HG-KR73',
    amp200: 'MR-J4-70A / MR-J4-70A-RJ / MR-J4-70B / MR-J4-70B-RJ / MR-J4-70B-RJ010 / MR-J4-70B-RJ020 / MR-J4-70GF / MR-J4-70GF-RJ',
    twoAxis: 'MR-J4W2-77B / MR-J4W2-1010B',
  },
];

const srRows: ComboRow[] = [
  {
    motor: 'HG-SR51',
    amp200: 'MR-J4-60A / MR-J4-60A-RJ / MR-J4-60B / MR-J4-60B-RJ / MR-J4-60B-RJ010 / MR-J4-60B-RJ020 / MR-J4-60GF / MR-J4-60GF-RJ',
    twoAxis: 'MR-J4W2-77B / MR-J4W2-1010B',
  },
  {
    motor: 'HG-SR81',
    amp200: 'MR-J4-100A / MR-J4-100A-RJ / MR-J4-100B / MR-J4-100B-RJ / MR-J4-100B-RJ010 / MR-J4-100B-RJ020 / MR-J4-100GF / MR-J4-100GF-RJ',
    twoAxis: 'MR-J4W2-1010B',
  },
  {
    motor: 'HG-SR121 / HG-SR201',
    amp200: 'MR-J4-200A / MR-J4-200A-RJ / MR-J4-200B / MR-J4-200B-RJ / MR-J4-200B-RJ010 / MR-J4-200B-RJ020 / MR-J4-200GF / MR-J4-200GF-RJ',
  },
  {
    motor: 'HG-SR301',
    amp200: 'MR-J4-350A / MR-J4-350A-RJ / MR-J4-350B / MR-J4-350B-RJ / MR-J4-350B-RJ010 / MR-J4-350B-RJ020 / MR-J4-350GF / MR-J4-350GF-RJ',
  },
  {
    motor: 'HG-SR421',
    amp200: 'MR-J4-500A / MR-J4-500A-RJ / MR-J4-500B / MR-J4-500B-RJ / MR-J4-500B-RJ010 / MR-J4-500B-RJ020 / MR-J4-500GF / MR-J4-500GF-RJ',
  },
  {
    motor: 'HG-SR524',
    amp200: 'MR-J4-60A4 / MR-J4-60A4-RJ / MR-J4-60B4 / MR-J4-60B4-RJ / MR-J4-60B4-RJ010 / MR-J4-60B4-RJ020 / MR-J4-60GF4 / MR-J4-60GF4-RJ',
    note: '400V series',
  },
  {
    motor: 'HG-SR1024',
    amp200: 'MR-J4-100A4 / MR-J4-100A4-RJ / MR-J4-100B4 / MR-J4-100B4-RJ / MR-J4-100B4-RJ010 / MR-J4-100B4-RJ020 / MR-J4-100GF4 / MR-J4-100GF4-RJ',
    note: '400V series',
  },
  {
    motor: 'HG-SR1524 / HG-SR2024',
    amp200: 'MR-J4-200A4 / MR-J4-200A4-RJ / MR-J4-200B4 / MR-J4-200B4-RJ / MR-J4-200B4-RJ010 / MR-J4-200B4-RJ020 / MR-J4-200GF4 / MR-J4-200GF4-RJ',
    note: '400V series',
  },
  {
    motor: 'HG-SR3524',
    amp200: 'MR-J4-350A4 / MR-J4-350A4-RJ / MR-J4-350B4 / MR-J4-350B4-RJ / MR-J4-350B4-RJ010 / MR-J4-350B4-RJ020 / MR-J4-350GF4 / MR-J4-350GF4-RJ',
    note: '400V series',
  },
  {
    motor: 'HG-SR5024',
    amp200: 'MR-J4-500A4 / MR-J4-500A4-RJ / MR-J4-500B4 / MR-J4-500B4-RJ / MR-J4-500B4-RJ010 / MR-J4-500B4-RJ020 / MR-J4-500GF4 / MR-J4-500GF4-RJ',
    note: '400V series',
  },
  {
    motor: 'HG-SR7024',
    amp200: 'MR-J4-700A4 / MR-J4-700A4-RJ / MR-J4-700B4 / MR-J4-700B4-RJ / MR-J4-700B4-RJ010 / MR-J4-700B4-RJ020 / MR-J4-700GF4 / MR-J4-700GF4-RJ / MR-J4-DU900B4 / MR-J4-DU900B4-RJ',
    note: '400V series',
  },
];

const jrRows: ComboRow[] = [
  {
    motor: 'HG-JR53 / HG-JR73 / HG-JR103',
    amp200: 'MR-J4-60A / MR-J4-60A-RJ / MR-J4-60B / MR-J4-60B-RJ / MR-J4-60B-RJ010 / MR-J4-60B-RJ020 / MR-J4-60GF / MR-J4-60GF-RJ',
    twoAxis: 'MR-J4W2-77B / MR-J4W2-1010B',
  },
  {
    motor: 'HG-JR153 / HG-JR203',
    amp200: 'MR-J4-200A / MR-J4-200A-RJ / MR-J4-200B / MR-J4-200B-RJ / MR-J4-200B-RJ010 / MR-J4-200B-RJ020 / MR-J4-200GF / MR-J4-200GF-RJ',
  },
  {
    motor: 'HG-JR353',
    amp200: 'MR-J4-350A / MR-J4-350A-RJ / MR-J4-350B / MR-J4-350B-RJ / MR-J4-350B-RJ010 / MR-J4-350B-RJ020 / MR-J4-350GF / MR-J4-350GF-RJ',
  },
  {
    motor: 'HG-JR503',
    amp200: 'MR-J4-500A / MR-J4-500A-RJ / MR-J4-500B / MR-J4-500B-RJ / MR-J4-500B-RJ010 / MR-J4-500B-RJ020 / MR-J4-500GF / MR-J4-500GF-RJ',
  },
  {
    motor: 'HG-JR703',
    amp200: 'MR-J4-700A / MR-J4-700A-RJ / MR-J4-700B / MR-J4-700B-RJ / MR-J4-700B-RJ010 / MR-J4-700B-RJ020 / MR-J4-700GF / MR-J4-700GF-RJ / MR-J4-DU900B / MR-J4-DU900B-RJ',
  },
  {
    motor: 'HG-JR903',
    amp200: 'MR-J4-11KA / MR-J4-11KA-RJ / MR-J4-11KB / MR-J4-11KB-RJ / MR-J4-11KB-RJ010 / MR-J4-11KB-RJ020 / MR-J4-11KGF / MR-J4-11KGF-RJ / MR-J4-DU900B / MR-J4-DU900B-RJ',
  },
  {
    motor: 'HG-JR701M',
    amp200: 'MR-J4-700A / MR-J4-700A-RJ / MR-J4-700B / MR-J4-700B-RJ / MR-J4-700B-RJ010 / MR-J4-700B-RJ020 / MR-J4-700GF / MR-J4-700GF-RJ / MR-J4-DU900B / MR-J4-DU900B-RJ',
  },
  {
    motor: 'HG-JR11K1M',
    amp200: 'MR-J4-11KA / MR-J4-11KA-RJ / MR-J4-11KB / MR-J4-11KB-RJ / MR-J4-11KB-RJ010 / MR-J4-11KB-RJ020 / MR-J4-11KGF / MR-J4-11KGF-RJ / MR-J4-DU11KB / MR-J4-DU11KB-RJ',
  },
  {
    motor: 'HG-JR15K1M',
    amp200: 'MR-J4-15KA / MR-J4-15KA-RJ / MR-J4-15KB / MR-J4-15KB-RJ / MR-J4-15KB-RJ010 / MR-J4-15KB-RJ020 / MR-J4-15KGF / MR-J4-15KGF-RJ / MR-J4-DU15KB / MR-J4-DU15KB-RJ',
  },
  {
    motor: 'HG-JR22K1M',
    amp200: 'MR-J4-22KA / MR-J4-22KA-RJ / MR-J4-22KB / MR-J4-22KB-RJ / MR-J4-22KB-RJ010 / MR-J4-22KB-RJ020 / MR-J4-22KGF / MR-J4-22KGF-RJ / MR-J4-DU22KB / MR-J4-DU22KB-RJ',
  },
  {
    motor: 'HG-JR30K1M',
    amp200: 'MR-J4-DU30KA / MR-J4-DU30KA-RJ / MR-J4-DU30KB / MR-J4-DU30KB-RJ / MR-J4-DU30KB-RJ020',
  },
  {
    motor: 'HG-JR37K1M',
    amp200: 'MR-J4-DU37KA / MR-J4-DU37KA-RJ / MR-J4-DU37KB / MR-J4-DU37KB-RJ / MR-J4-DU37KB-RJ020',
  },
];

function ComboTable({
  title,
  rows,
  show100 = false,
  show2Axis = false,
  show3Axis = false,
}: {
  title: string;
  rows: ComboRow[];
  show100?: boolean;
  show2Axis?: boolean;
  show3Axis?: boolean;
}) {
  return (
    <section>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th rowSpan={2}>Servo motor</th>
              <th colSpan={show100 ? 2 : 1}>MR-J4 1-axis</th>
              {show2Axis && <th rowSpan={2}>MR-J4 2-axis</th>}
              {show3Axis && <th rowSpan={2}>MR-J4 3-axis</th>}
              <th rowSpan={2}>Note</th>
            </tr>
            <tr>
              <th>200 V class</th>
              {show100 && <th>100 V class</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td>{r.motor}</td>
                <td className={styles.left}>{r.amp200}</td>
                {show100 && <td className={styles.left}>{r.amp100 ?? ''}</td>}
                {show2Axis && <td className={styles.left}>{r.twoAxis ?? ''}</td>}
                {show3Axis && <td className={styles.left}>{r.threeAxis ?? ''}</td>}
                <td className={styles.left}>{r.note ?? ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function MitsubishiHgServoPage() {
  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.title}>Mitsubishi HG Series Servo Motors</h1>
      <p className={styles.subtitle}>
        Model code definition and MR-J4 servo amplifier / drive unit combinations — HG-MR, HG-KR, HG-SR, HG-JR
      </p>

      <div className={styles.noticeBox}>
        <strong>Model code example:</strong> HG-KR13BJG1DW0C
        <br />
        Series: HG-MR (ultra-low inertia, small capacity) / HG-KR (low inertia, small capacity).
        <br />
        Rated output: 05 = 0.05 kW, 1 = 0.1 kW, 2 = 0.2 kW, 4 = 0.4 kW, 7 = 0.75 kW.
        <br />
        Rated speed: 3000 r/min. Electromagnetic brake: None / B (with). Oil seal: None / J (with).
        <br />
        Shaft type: None (standard straight) / K (keyway) / D (D-cut). Gear reducer: None / G1 / G5 / G7.
        <br />
        Special specification: None (standard) / W0C (servo motor with functional safety).
      </div>

      <ComboTable
        title="HG-MR / HG-KR Series — Combination with MR-J4"
        rows={mrKrRows}
        show100
        show2Axis
        show3Axis
      />

      <ComboTable
        title="HG-SR Series — Combination with MR-J4"
        rows={srRows}
        show2Axis
      />

      <ComboTable
        title="HG-JR Series — Combination with MR-J4"
        rows={jrRows}
        show2Axis
      />

      <div className={styles.notes}>
        <p>Source: Mitsubishi General-Purpose AC Servo manual, chapters 6–8.</p>
        <p>Note 1: The maximum torque can be increased to 400% of rated torque for applicable models.</p>
        <p>Note 2: When a 1-phase 200 V AC input is used, maximum torque can be increased to 400% of rated torque.</p>
        <p>Note 3: Maximally increased torque function applies when enabled by parameter with drive unit connected.</p>
        <p>Final selection must be verified against exact motor/amplifier suffix and application requirements.</p>
      </div>
    </div>
  );
}