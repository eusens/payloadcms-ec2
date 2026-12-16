import React from 'react';
import styles from './page.module.css';

type Combo = {
  torque: string;
  cap: string;
  model: string;
  encoder: string;
  shaft: string;
  brake: string;
  standard: string;
  safety: string;
};

const combos200: Combo[] = [
  { torque: '0.159', cap: '50', model: 'SGMXA-A5AWA61A1', encoder: 'x', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '0.159', cap: '50', model: 'SGMXA-A5AWA61A3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '0.159', cap: '50', model: 'SGMXA-A5AWA6CA1', encoder: 'x', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '0.159', cap: '50', model: 'SGMXA-A5AWA6CA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '0.318', cap: '100', model: 'SGMXA-01AWA61A1', encoder: 'x', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '0.318', cap: '100', model: 'SGMXA-01AWA61A3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '0.318', cap: '100', model: 'SGMXA-01AWA6CA1', encoder: 'x', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '0.318', cap: '100', model: 'SGMXA-01AWA6CA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '0.477', cap: '150', model: 'SGMXA-C2AWA61A1', encoder: 'x', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '0.477', cap: '150', model: 'SGMXA-C2AWA61A3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '0.477', cap: '150', model: 'SGMXA-C2AWA6CA1', encoder: 'x', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '0.477', cap: '150', model: 'SGMXA-C2AWA6CA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '0.637', cap: '200', model: 'SGMXA-02AWA61A1', encoder: 'x', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '0.637', cap: '200', model: 'SGMXA-02AWA61A3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '0.637', cap: '200', model: 'SGMXA-02AWA6CA1', encoder: 'x', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '0.637', cap: '200', model: 'SGMXA-02AWA6CA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '1.27', cap: '400', model: 'SGMXA-04AWA61A1', encoder: 'x', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '1.27', cap: '400', model: 'SGMXA-04AWA61A3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '1.27', cap: '400', model: 'SGMXA-04AWA6CA1', encoder: 'x', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '1.27', cap: '400', model: 'SGMXA-04AWA6CA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '1.91', cap: '600', model: 'SGMXA-06AWA61A1', encoder: 'x', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '1.91', cap: '600', model: 'SGMXA-06AWA61A3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '1.91', cap: '600', model: 'SGMXA-06AWA6CA1', encoder: 'x', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '1.91', cap: '600', model: 'SGMXA-06AWA6CA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '2.39', cap: '750', model: 'SGMXA-08AWA61A1', encoder: 'x', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '2.39', cap: '750', model: 'SGMXA-08AWA61A3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '2.39', cap: '750', model: 'SGMXA-08AWA6CA1', encoder: 'x', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '2.39', cap: '750', model: 'SGMXA-08AWA6CA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '3.18', cap: '1000', model: 'SGMXA-10AWA61A1', encoder: 'x', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '3.18', cap: '1000', model: 'SGMXA-10AWA61A3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '3.18', cap: '1000', model: 'SGMXA-10AWA6CA1', encoder: 'x', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '3.18', cap: '1000', model: 'SGMXA-10AWA6CA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '4.90', cap: '1500', model: 'SGMXA-15AWA61A1', encoder: 'x', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '4.90', cap: '1500', model: 'SGMXA-15AWA61A3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '4.90', cap: '1500', model: 'SGMXA-15AWA6CA1', encoder: 'x', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '4.90', cap: '1500', model: 'SGMXA-15AWA6CA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
];

const combos400: Combo[] = [
  { torque: '4.9', cap: '1500', model: 'SGMXA-15DHA6FA1', encoder: '', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '4.9', cap: '1500', model: 'SGMXA-15DHA6HA1', encoder: '', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '4.9', cap: '1500', model: 'SGMXA-15DWA6FA3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '4.9', cap: '1500', model: 'SGMXA-15DWA6HA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '6.36', cap: '2000', model: 'SGMXA-20DHA6FA1', encoder: '', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '6.36', cap: '2000', model: 'SGMXA-20DHA6HA1', encoder: '', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '6.36', cap: '2000', model: 'SGMXA-20DWA6FA3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '6.36', cap: '2000', model: 'SGMXA-20DWA6HA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '7.96', cap: '2500', model: 'SGMXA-25DHA6FA1', encoder: '', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '7.96', cap: '2500', model: 'SGMXA-25DHA6HA1', encoder: '', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '7.96', cap: '2500', model: 'SGMXA-25DWA6FA3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '7.96', cap: '2500', model: 'SGMXA-25DWA6HA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '9.8', cap: '3000', model: 'SGMXA-30DHA6FA1', encoder: '', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '9.8', cap: '3000', model: 'SGMXA-30DHA6HA1', encoder: '', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '9.8', cap: '3000', model: 'SGMXA-30DWA6FA3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '9.8', cap: '3000', model: 'SGMXA-30DWA6HA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '12.6', cap: '4000', model: 'SGMXA-40DHA6FA1', encoder: '', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '12.6', cap: '4000', model: 'SGMXA-40DHA6HA1', encoder: '', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '12.6', cap: '4000', model: 'SGMXA-40DWA6FA3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '12.6', cap: '4000', model: 'SGMXA-40DWA6HA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '15.8', cap: '5000', model: 'SGMXA-50DHA6FA1', encoder: '', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '15.8', cap: '5000', model: 'SGMXA-50DHA6HA1', encoder: '', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '15.8', cap: '5000', model: 'SGMXA-50DWA6FA3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '15.8', cap: '5000', model: 'SGMXA-50DWA6HA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '2.86', cap: '450', model: 'SGMXG-05DHA6FA1', encoder: '', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '2.86', cap: '450', model: 'SGMXG-05DHA6HA1', encoder: '', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '2.86', cap: '450', model: 'SGMXG-05DWA6FA3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '2.86', cap: '450', model: 'SGMXG-05DWA6HA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '5.39', cap: '850', model: 'SGMXG-09DHA6FA1', encoder: '', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '5.39', cap: '850', model: 'SGMXG-09DHA6HA1', encoder: '', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '5.39', cap: '850', model: 'SGMXG-09DWA6FA3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '5.39', cap: '850', model: 'SGMXG-09DWA6HA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '8.34', cap: '1300', model: 'SGMXG-13DHA6FA1', encoder: '', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '8.34', cap: '1300', model: 'SGMXG-13DHA6HA1', encoder: '', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '8.34', cap: '1300', model: 'SGMXG-13DWA6FA3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '8.34', cap: '1300', model: 'SGMXG-13DWA6HA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '11.5', cap: '1800', model: 'SGMXG-20DHA6FA1', encoder: '', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '11.5', cap: '1800', model: 'SGMXG-20DHA6HA1', encoder: '', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '11.5', cap: '1800', model: 'SGMXG-20DWA6FA3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '11.5', cap: '1800', model: 'SGMXG-20DWA6HA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '18.6', cap: '2900', model: 'SGMXG-30DHA6FA1', encoder: '', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '18.6', cap: '2900', model: 'SGMXG-30DHA6HA1', encoder: '', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '18.6', cap: '2900', model: 'SGMXG-30DWA6FA3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '18.6', cap: '2900', model: 'SGMXG-30DWA6HA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '28.4', cap: '4400', model: 'SGMXG-44DHA6FA1', encoder: '', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '28.4', cap: '4400', model: 'SGMXG-44DHA6HA1', encoder: '', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '28.4', cap: '4400', model: 'SGMXG-44DWA6FA3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '28.4', cap: '4400', model: 'SGMXG-44DWA6HA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '35.0', cap: '5500', model: 'SGMXG-55DHA6FA1', encoder: '', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '35.0', cap: '5500', model: 'SGMXG-55DHA6HA1', encoder: '', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '35.0', cap: '5500', model: 'SGMXG-55DWA6FA3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '35.0', cap: '5500', model: 'SGMXG-55DWA6HA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '1.96', cap: '300', model: 'SGMXG-03AWA61A1', encoder: 'x', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '1.96', cap: '300', model: 'SGMXG-03AWA61A3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '1.96', cap: '300', model: 'SGMXG-03AWA6CA1', encoder: 'x', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '1.96', cap: '300', model: 'SGMXG-03AWA6CA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '2.86', cap: '450', model: 'SGMXG-05AWA61A1', encoder: 'x', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '2.86', cap: '450', model: 'SGMXG-05AWA61A3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '2.86', cap: '450', model: 'SGMXG-05AWA6CA1', encoder: 'x', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '2.86', cap: '450', model: 'SGMXG-05AWA6CA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '5.39', cap: '850', model: 'SGMXG-09AWA61A1', encoder: 'x', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '5.39', cap: '850', model: 'SGMXG-09AWA61A3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '5.39', cap: '850', model: 'SGMXG-09AWA6CA1', encoder: 'x', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '5.39', cap: '850', model: 'SGMXG-09AWA6CA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
  { torque: '8.34', cap: '1300', model: 'SGMXG-13AWA61A1', encoder: 'x', shaft: 'x', brake: '', standard: 'x', safety: '' },
  { torque: '8.34', cap: '1300', model: 'SGMXG-13AWA61A3', encoder: 'x', shaft: 'x', brake: '', standard: '', safety: 'x' },
  { torque: '8.34', cap: '1300', model: 'SGMXG-13AWA6CA1', encoder: 'x', shaft: 'x', brake: 'x', standard: 'x', safety: '' },
  { torque: '8.34', cap: '1300', model: 'SGMXG-13AWA6CA3', encoder: 'x', shaft: 'x', brake: 'x', standard: '', safety: 'x' },
];

function ComboTable({ rows }: { rows: Combo[] }) {
  return (
    <div className={styles.combinationsWrap}>
      <table className={styles.combinationsTable}>
        <thead>
          <tr>
            <th>Rated torque [Nm]</th>
            <th>Capacity [W]</th>
            <th>Model</th>
            <th>Encoder</th>
            <th>Shaft</th>
            <th>Holding brake</th>
            <th>Standard</th>
            <th>Functional Safety</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.model}>
              <td>{r.torque}</td>
              <td>{r.cap}</td>
              <td>{r.model}</td>
              <td>{r.encoder}</td>
              <td>{r.shaft}</td>
              <td>{r.brake}</td>
              <td>{r.standard}</td>
              <td>{r.safety}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ServoMotorsPage() {
  return (
    <div className={styles.pageContainer}>
      {/* 头部型号 */}
      <div className={styles.headerSection}>
        <h1>Rotary servo motors</h1>
        <h2>SGMXG - 09 A W A 6 1 A 1</h2>
        <div className={styles.modelCode}>
          <span className={styles.part}>SGMXG</span>
          <span className={styles.hyphen}>-</span>
          <span className={styles.part}>09</span>
          <span className={styles.part}>A</span>
          <span className={styles.part}>W</span>
          <span className={styles.part}>A</span>
          <span className={styles.part}>6</span>
          <span className={styles.part}>1</span>
          <span className={styles.part}>A</span>
          <span className={styles.part}>1</span>
        </div>
        <div className={styles.numberRow}>
          <div className={styles.number}>1</div>
          <div className={styles.number}>2</div>
          <div className={styles.number}>3</div>
          <div className={styles.number}>4</div>
          <div className={styles.number}>5</div>
          <div className={styles.number}>6</div>
          <div className={styles.number}>7</div>
          <div className={styles.number}>8</div>
          <div className={styles.number}>9</div>
        </div>
      </div>

      {/* 原来的两页示意图 */}
      <div className={styles.tablesGrid}>
        <div>
          <div className={styles.tableWrapper}>
            <table>
              <tbody>
                <tr><th style={{ width: '20%' }}>1</th><th colSpan={2}>Servo motor type</th></tr>
                <tr><td>SGMXA</td><td colSpan={2} className={styles.center}>Medium inertia, high speed</td></tr>
                <tr><td>SGMXG</td><td colSpan={2} className={styles.center}>Medium inertia, low speed</td></tr>
                <tr><td>SGMXJ</td><td colSpan={2} className={styles.center}>Low inertia, high speed</td></tr>
              </tbody>
            </table>
          </div>

          <div className={styles.tableWrapper}>
            <table>
              <tbody>
                <tr><th style={{ width: '15%' }}>2</th><th colSpan={3}>Capacity (200 V)</th></tr>
                <tr>
                  <th>Type</th>
                  <th>SGMXA<br />(3000 min⁻¹)</th>
                  <th>SGMXG<br />(1500 min⁻¹)</th>
                  <th>SGMXJ<br />(3000 min⁻¹)</th>
                </tr>
                <tr><td>A5</td><td>50 W</td><td className={styles.dash}>–</td><td>50 W</td></tr>
                <tr><td>01</td><td>100 W</td><td className={styles.dash}>–</td><td>100 W</td></tr>
                <tr><td>C2</td><td>150 W</td><td className={styles.dash}>–</td><td>150 W</td></tr>
                <tr><td>02</td><td>200 W</td><td className={styles.dash}>–</td><td>200 W</td></tr>
                <tr><td>03</td><td className={styles.dash}>–</td><td>300 W</td><td className={styles.dash}>–</td></tr>
                <tr><td>04</td><td>400 W</td><td className={styles.dash}>–</td><td>400 W</td></tr>
                <tr><td>05</td><td className={styles.dash}>–</td><td>450 W</td><td className={styles.dash}>–</td></tr>
                <tr><td>06</td><td>600 W</td><td className={styles.dash}>–</td><td>600 W</td></tr>
                <tr><td>08</td><td>750 W</td><td className={styles.dash}>–</td><td>750 W</td></tr>
                <tr><td>09</td><td className={styles.dash}>–</td><td>850 W</td><td className={styles.dash}>–</td></tr>
                <tr><td>10</td><td>1,000 W</td><td className={styles.dash}>–</td><td className={styles.dash}>–</td></tr>
                <tr><td>13</td><td className={styles.dash}>–</td><td>1,300 W</td><td className={styles.dash}>–</td></tr>
                <tr><td>15</td><td>1,500 W</td><td className={styles.dash}>–</td><td className={styles.dash}>–</td></tr>
              </tbody>
            </table>
          </div>

          <div className={styles.tableWrapper}>
            <table>
              <tbody>
                <tr><th style={{ width: '15%' }}>2</th><th colSpan={2}>Capacity (400 V)</th></tr>
                <tr>
                  <th>Type</th>
                  <th>SGMXA<br />(3000 min⁻¹)</th>
                  <th>SGMXG<br />(1500 min⁻¹)</th>
                </tr>
                <tr><td>05</td><td className={styles.dash}>–</td><td>450 W</td></tr>
                <tr><td>09</td><td className={styles.dash}>–</td><td>850 W</td></tr>
                <tr><td>13</td><td className={styles.dash}>–</td><td>1,300 W</td></tr>
                <tr><td>15</td><td>1,500 W</td><td className={styles.dash}>–</td></tr>
                <tr><td>20</td><td>2,000 W</td><td>1,800 W</td></tr>
                <tr><td>25</td><td>2,500 W</td><td className={styles.dash}>–</td></tr>
                <tr><td>30</td><td>3,000 W</td><td>2,900 W</td></tr>
                <tr><td>40</td><td>4,000 W</td><td className={styles.dash}>–</td></tr>
                <tr><td>44</td><td className={styles.dash}>–</td><td>4,400 W</td></tr>
                <tr><td>50</td><td>5,000 W</td><td className={styles.dash}>–</td></tr>
                <tr><td>55</td><td className={styles.dash}>–</td><td>5,500 W</td></tr>
                <tr><td>75</td><td className={styles.dash}>–</td><td>7,500 W</td></tr>
                <tr><td>1A</td><td className={styles.dash}>–</td><td>11,000 W</td></tr>
                <tr><td>1E</td><td className={styles.dash}>–</td><td>15,000 W</td></tr>
              </tbody>
            </table>
          </div>

          <div className={styles.tableWrapper}>
            <table>
              <tbody>
                <tr><th style={{ width: '20%' }}>3</th><th>Power supply voltage</th></tr>
                <tr><td>A</td><td>200 VAC</td></tr>
                <tr><td>D</td><td>400 VAC</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <div className={styles.tableWrapper}>
            <table>
              <tbody>
                <tr><th style={{ width: '20%' }}>4</th><th>Serial encoder</th></tr>
                <tr><td>U *</td><td>26-bit absolute encoder</td></tr>
                <tr><td>W *</td><td>26-bit batteryless absolute encoder</td></tr>
                <tr><td>H *</td><td>26-bit compact batteryless absolute encoder (400 V only)</td></tr>
              </tbody>
            </table>
          </div>

          <div className={styles.tableWrapper}>
            <table>
              <tbody>
                <tr><th style={{ width: '20%' }}>5</th><th>Design revision order</th></tr>
                <tr><td>A</td><td>Standard</td></tr>
              </tbody>
            </table>
          </div>

          <div className={styles.tableWrapper}>
            <table>
              <tbody>
                <tr><th style={{ width: '20%' }}>6</th><th colSpan={2}>Shaft end</th></tr>
                <tr>
                  <th>Type</th>
                  <th>SGMXA<br />(3000 min⁻¹)</th>
                  <th>SGMXG<br />(1500 min⁻¹)</th>
                </tr>
                <tr>
                  <td>2 *</td>
                  <td>Straight without key</td>
                  <td>Straight without key<br />(models 05 ... 20)</td>
                </tr>
                <tr>
                  <td>6</td>
                  <td colSpan={2}>Straight with key and tap</td>
                </tr>
                <tr>
                  <td>8 *</td>
                  <td className={styles.dash}>–</td>
                  <td>Straight without key,<br />with tap (models 30 ... 1E)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className={styles.tableWrapper}>
            <table>
              <tbody>
                <tr><th style={{ width: '20%' }}>7</th><th>Options</th></tr>
                <tr><td>F</td><td>With dust seal</td></tr>
                <tr><td>H</td><td>With dust seal<br />With holding brake (24 VDC)</td></tr>
              </tbody>
            </table>
          </div>

          <div className={styles.tableWrapper}>
            <table>
              <tbody>
                <tr><th style={{ width: '20%' }}>8</th><th>Destination</th></tr>
                <tr><td>A</td><td>Standard</td></tr>
              </tbody>
            </table>
          </div>

          <div className={styles.tableWrapper}>
            <table>
              <tbody>
                <tr><th style={{ width: '20%' }}>9</th><th>Ancillary Specification</th></tr>
                <tr><td>1</td><td>Standard</td></tr>
                <tr><td>3</td><td>Encoder with functional safety</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 组合表 */}
      <h2 className={styles.combinationsTitle}>Servo motor and drive combinations</h2>
      <h3 className={styles.combinationsTitle}>200 V / 400 V</h3>
      <ComboTable rows={combos200} />
      <ComboTable rows={combos400} />

      {/* 刹车线缆 */}
      <h2 className={styles.combinationsTitle}>Brake cables</h2>
      <div className={styles.combinationsWrap}>
        <table className={styles.combinationsTable}>
          <thead>
            <tr>
              <th>Model</th>
              <th>Length</th>
              <th>Specification</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>JWSP-XB0FL-03-G7</td><td>3 m</td><td rowSpan={5}>Holding brake cable</td></tr>
            <tr><td>JWSP-XB0FL-05-G7</td><td>5 m</td></tr>
            <tr><td>JWSP-XB0FL-10-G7</td><td>10 m</td></tr>
            <tr><td>JWSP-XB0FL-15-G7</td><td>15 m</td></tr>
            <tr><td>JWSP-XB0FL-20-G7</td><td>20 m</td></tr>
          </tbody>
        </table>
      </div>

      <div className={styles.notes}>
        <p>* On request.</p>
      </div>
    </div>
  );
}