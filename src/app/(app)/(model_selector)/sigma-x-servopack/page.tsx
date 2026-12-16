// /Users/stevenqi/Desktop/payloadcms-ec2/src/app/(app)/(model_selector)/Σ-X Servopack/page.tsx

import styles from './page.module.css';
import React from 'react';

export default function ServopackModelSelector() {
  return (
    <main className={styles.pageContainer}>
      <div className={styles.eyebrow}>Yaskawa Sigma-X Series</div>
      <h1 className={styles.pageTitle}>Servopack Model Number Selection</h1>
      <p className={styles.pageSubtitle}>200 V and 400 V models</p>

      {/* 顶部型号 */}
      <div className={styles.modelCode} aria-label="Example model number">
        <span className={styles.part}>SGDXS</span>
        <span className={styles.hyphen}>-</span>
        <span className={styles.part}>R70</span>
        <span className={styles.part}>A</span>
        <span className={styles.part}>00</span>
        <span className={styles.part}>A</span>
        <span className={styles.part}>8002</span>
      </div>

      {/* 数字圆圈 */}
      <div className={styles.numberRow} aria-hidden="true">
        <div className={styles.number}>1</div>
        <div className={styles.number}>2</div>
        <div className={styles.number}>3</div>
        <div className={styles.number}>4</div>
        <div className={styles.number}>5</div>
        <div className={styles.number}>6</div>
      </div>

      {/* 表格主体（前两页示意图内容） */}
      <div className={styles.tables}>
        {/* 左侧栏 */}
        <div>
          <section className={styles.section}>
            <table className={styles.tableWrap}>
              <tbody>
                <tr><th style={{ width: '18%' }}>1</th><th>Servopack Type</th></tr>
                <tr><td>SGDXS</td><td>Servopack, single-axis</td></tr>
                <tr><td>SGDXW</td><td>Servopack, dual-axis</td></tr>
                <tr><td>SGDXT</td><td>Servopack, triple-axis</td></tr>
              </tbody>
            </table>
          </section>

          <section className={styles.section}>
            <table className={styles.tableWrap}>
              <tbody>
                <tr><th colSpan={4}>2 Max. Applicable Motor Capacity per Axis — 200 V</th></tr>
                <tr><td>Type</td><td>SGDXS</td><td>SGDXW</td><td>SGDXT</td></tr>
                <tr><td>R70</td><td>50 W</td><td>–</td><td>–</td></tr>
                <tr><td>R90</td><td>100 W</td><td>–</td><td>–</td></tr>
                <tr><td>1R6</td><td>200 W</td><td>200 W</td><td>200 W</td></tr>
                <tr><td>2R8</td><td>400 W</td><td>400 W</td><td>400 W</td></tr>
                <tr><td>5R5</td><td>750 W</td><td>750 W</td><td>–</td></tr>
                <tr><td>120</td><td>1,500 W</td><td>–</td><td>–</td></tr>
              </tbody>
            </table>
          </section>

          <section className={styles.section}>
            <table className={styles.tableWrap}>
              <tbody>
                <tr><th colSpan={2}>2 Max. Applicable Motor Capacity per Axis — 400 V</th></tr>
                <tr><td>Type</td><td>SGDXS</td></tr>
                <tr><td>1R9</td><td>500 W</td></tr>
                <tr><td>3R5</td><td>1,000 W</td></tr>
                <tr><td>5R4</td><td>1,500 W</td></tr>
                <tr><td>8R4</td><td>2,000 W</td></tr>
                <tr><td>120</td><td>3,000 W</td></tr>
                <tr><td>170</td><td>5,000 W</td></tr>
                <tr><td>210</td><td>6,000 W</td></tr>
                <tr><td>260</td><td>7,500 W</td></tr>
                <tr><td>280</td><td>11,000 W</td></tr>
                <tr><td>370</td><td>15,000 W</td></tr>
              </tbody>
            </table>
          </section>

          <section className={styles.section}>
            <table className={styles.tableWrap}>
              <tbody>
                <tr><th>3</th><th>Power Supply Voltage</th></tr>
                <tr><td>A</td><td>200 VAC</td></tr>
                <tr><td>D</td><td>400 VAC</td></tr>
              </tbody>
            </table>
          </section>
        </div>

        {/* 右侧栏 */}
        <div>
          <section className={styles.section}>
            <table className={styles.tableWrap}>
              <tbody>
                <tr><th>4</th><th colSpan={3}>Interface</th></tr>
                <tr><td>Type</td><td>SGDXS</td><td>SGDXW</td><td>SGDXT</td></tr>
                <tr><td>00</td><td>Analog voltage / pulse train reference</td><td className={styles.center}>–</td><td className={styles.center}>–</td></tr>
                <tr><td>40 *</td><td colSpan={3}>MECHATROLINK-4/III communications reference</td></tr>
                <tr><td>A0</td><td colSpan={3}>EtherCAT communications reference</td></tr>
              </tbody>
            </table>
          </section>

          <section className={styles.section}>
            <table className={styles.tableWrap}>
              <tbody>
                <tr><th>5</th><th>Design Revision Order</th></tr>
                <tr><td>A</td><td>Standard</td></tr>
              </tbody>
            </table>
          </section>

          <section className={styles.section}>
            <table className={styles.tableWrap}>
              <tbody>
                <tr><th colSpan={4}>6 Hardware Options</th></tr>
                <tr><td>Type</td><td>SGDXS</td><td>SGDXW</td><td>SGDXT</td></tr>
                <tr><td>0000</td><td colSpan={3}>None</td></tr>
                <tr><td>0008</td><td>Single-phase, 200 VAC power supply input *</td><td className={styles.center}>–</td><td className={styles.center}>–</td></tr>
                <tr><td>1000</td><td>–</td><td colSpan={2}>HWBB function **</td></tr>
                <tr><td>0020 *</td><td colSpan={3}>External dynamic brake resistor (400 V models)</td></tr>
                <tr className={styles.customOption}>
                  <td>8002</td>
                  <td colSpan={3}>Special insulation varnish treatment for moisture and mold protection (China Standard)</td>
                </tr>
              </tbody>
            </table>
            <p className={styles.smallNote}>The 8002 option is a customer-specified addition.</p>
          </section>
        </div>
      </div>

      {/* 底部备注 */}
      <div className={styles.footnotes}>
        <p>* On request. The 0008 option applies only to SGDXS-120A models, according to the source catalogue.</p>
        <p>** Enables the STO function for multi-axis Servopacks.</p>
        <p>Note: The 0020 external dynamic brake resistor option is listed in the source catalogue for 400 V models.</p>
        <p><strong>Custom option 8002:</strong> Special insulation varnish treatment for moisture and mold protection, specified for the China-standard version.</p>
      </div>

      {/* ==================== 配件表格部分 ==================== */}
      <h2 className={styles.accessoriesTitle}>Servo drives and accessories</h2>

      {/* 200V Analog/Pulse 单轴 */}
      <div className={styles.accessoriesWrap}>
        <table className={styles.accessoriesTable}>
          <thead>
            <tr>
              <th colSpan={3}>Servo drive</th>
              <th colSpan={2}>EMC filter</th>
              <th colSpan={2}>CN1 I/O connection</th>
            </tr>
            <tr>
              <th>Model</th>
              <th>Axes</th>
              <th>Communication</th>
              <th>Model</th>
              <th>Top-mount *1</th>
              <th>Model</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {[
              'SGDXS-R70A00A',
              'SGDXS-R90A00A',
              'SGDXS-1R6A00A',
              'SGDXS-2R8A00A',
              'SGDXS-5R5A00A',
            ].map((model) => (
              <React.Fragment key={model}>
                <tr>
                  <td rowSpan={3}>{model}</td>
                  <td rowSpan={3}>1</td>
                  <td rowSpan={3}>Analog/Pulse</td>
                  <td rowSpan={3}>{model === 'SGDXS-5R5A00A' ? 'FESS-B009A' : 'FESS-B005A'}</td>
                  <td rowSpan={3}>x</td>
                  <td>JZSP-CSI9-1-E</td>
                  <td className={styles.leftAlign}>Soldered connector kit, 50 pin</td>
                </tr>
                <tr>
                  <td>JZSP-CSI01-□-E *2</td>
                  <td className={styles.leftAlign}>Connector cable with flying leads</td>
                </tr>
                <tr>
                  <td>CBK-U-MP2B-□□EU *3</td>
                  <td className={styles.leftAlign}>CN1 connection; terminal block with cable &amp; screwless clamp connectors</td>
                </tr>
              </React.Fragment>
            ))}

            {/* SGDXS-120A00A0008 单独一行组 */}
            <tr>
              <td rowSpan={3}>SGDXS-120A00A0008</td>
              <td rowSpan={3}>1</td>
              <td rowSpan={3}>Analog/Pulse</td>
              <td rowSpan={3}>FESS-B016A</td>
              <td rowSpan={3}>–</td>
              <td>JZSP-CSI9-1-E</td>
              <td className={styles.leftAlign}>Soldered connector kit, 50 pin</td>
            </tr>
            <tr>
              <td>JZSP-CSI01-□-E *2</td>
              <td className={styles.leftAlign}>Connector cable with flying leads</td>
            </tr>
            <tr>
              <td>CBK-U-MP2B-□□EU *3</td>
              <td className={styles.leftAlign}>CN1 connection; terminal block with cable &amp; screwless clamp connectors</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 200V EtherCAT 单轴 */}
      <div className={styles.accessoriesWrap}>
        <table className={styles.accessoriesTable}>
          <thead>
            <tr>
              <th colSpan={3}>Servo drive</th>
              <th colSpan={2}>EMC filter</th>
              <th colSpan={2}>CN1 I/O connection</th>
            </tr>
            <tr>
              <th>Model</th>
              <th>Axes</th>
              <th>Communication</th>
              <th>Model</th>
              <th>Top-mount *1</th>
              <th>Model</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {[
              'SGDXS-R70AA0A',
              'SGDXS-R90AA0A',
              'SGDXS-1R6AA0A',
              'SGDXS-2R8AA0A',
              'SGDXS-5R5AA0A',
            ].map((model) => (
              <React.Fragment key={model}>
                <tr>
                  <td rowSpan={3}>{model}</td>
                  <td rowSpan={3}>1</td>
                  <td rowSpan={3}>EtherCAT</td>
                  <td rowSpan={3}>{model === 'SGDXS-5R5AA0A' ? 'FESS-B009A' : 'FESS-B005A'}</td>
                  <td rowSpan={3}>x</td>
                  <td>JZSP-CSI9-2-E</td>
                  <td className={styles.leftAlign}>Soldered connector kit, 26 pin</td>
                </tr>
                <tr>
                  <td>JZSP-CSI02-□-E *2</td>
                  <td className={styles.leftAlign}>Connector cable with flying leads</td>
                </tr>
                <tr>
                  <td>SBK-U-VBA-□□EU *3</td>
                  <td className={styles.leftAlign}>CN1 connection; terminal block with cable &amp; screwless clamp connectors</td>
                </tr>
              </React.Fragment>
            ))}

            {/* SGDXS-120AA0A0008 */}
            <tr>
              <td rowSpan={3}>SGDXS-120AA0A0008</td>
              <td rowSpan={3}>1</td>
              <td rowSpan={3}>EtherCAT</td>
              <td rowSpan={3}>FESS-B016A</td>
              <td rowSpan={3}>–</td>
              <td>JZSP-CSI9-2-E</td>
              <td className={styles.leftAlign}>Soldered connector kit, 26 pin</td>
            </tr>
            <tr>
              <td>JZSP-CSI02-□-E *2</td>
              <td className={styles.leftAlign}>Connector cable with flying leads</td>
            </tr>
            <tr>
              <td>SBK-U-VBA-□□EU *3</td>
              <td className={styles.leftAlign}>CN1 connection; terminal block with cable &amp; screwless clamp connectors</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 双轴/三轴 EtherCAT */}
      <div className={styles.accessoriesWrap}>
        <table className={styles.accessoriesTable}>
          <thead>
            <tr>
              <th colSpan={3}>Servo drive</th>
              <th colSpan={2}>EMC filter</th>
              <th colSpan={2}>CN1 I/O connection</th>
            </tr>
            <tr>
              <th>Model</th>
              <th>Axes</th>
              <th>Communication</th>
              <th>Model</th>
              <th>Top-mount *1</th>
              <th>Model</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {[
              { model: 'SGDXW-1R6AA0A1000', filter: 'FESW-B005A', conn1: 'DP9420007-E', conn2: 'JZSP-CSI03-□-E *2' },
              { model: 'SGDXW-2R8AA0A1000', filter: 'FESW-B011A', conn1: 'DP9420007-E', conn2: 'JZSP-CSI03-□-E *2' },
              { model: 'SGDXW-5R5AA0A1000', filter: 'FESW-B012A', conn1: 'DP9420007-E', conn2: 'JZSP-CSI03-□-E *2' },
            ].map((row) => (
              <React.Fragment key={row.model}>
                <tr>
                  <td rowSpan={2}>{row.model}</td>
                  <td rowSpan={2}>2</td>
                  <td rowSpan={2}>EtherCAT</td>
                  <td rowSpan={2}>{row.filter}</td>
                  <td rowSpan={2}>x</td>
                  <td>{row.conn1}</td>
                  <td className={styles.leftAlign}>Soldered connector kit</td>
                </tr>
                <tr>
                  <td>{row.conn2}</td>
                  <td className={styles.leftAlign}>Connector cable with flying leads</td>
                </tr>
              </React.Fragment>
            ))}

            {/* 三轴 1R6 / 2R8 */}
            {[
              { model: 'SGDXT-1R6AA0A1000' },
              { model: 'SGDXT-2R8AA0A1000' },
            ].map((row) => (
              <React.Fragment key={row.model}>
                <tr>
                  <td rowSpan={3}>{row.model}</td>
                  <td rowSpan={3}>3</td>
                  <td rowSpan={3}>EtherCAT</td>
                  <td rowSpan={3} colSpan={2}>under development</td>
                  <td>JZSP-CSI9-1-E</td>
                  <td className={styles.leftAlign}>Soldered connector kit</td>
                </tr>
                <tr>
                  <td>JZSP-CSI01-□-E *2</td>
                  <td className={styles.leftAlign}>Connector cable with flying leads</td>
                </tr>
                <tr>
                  <td>CBK-U-MP2B-□□EU *3</td>
                  <td className={styles.leftAlign}>CN1 connection; terminal block with cable &amp; screwless clamp connectors</td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* 400V 模拟量/脉冲 单轴 */}
      <div className={styles.accessoriesWrap}>
        <table className={styles.accessoriesTable}>
          <thead>
            <tr>
              <th colSpan={3}>Servo drive</th>
              <th colSpan={2}>EMC filter</th>
              <th colSpan={2}>CN1 I/O connection</th>
            </tr>
            <tr>
              <th>Model</th>
              <th>Axes</th>
              <th>Communication</th>
              <th>Model</th>
              <th>Top-mount *1</th>
              <th>Model</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {[
              'SGDXS-1R9D00A',
              'SGDXS-3R5D00A',
              'SGDXS-5R4D00A',
              'SGDXS-8R4D00A',
              'SGDXS-120D00A',
              'SGDXS-170D00A',
              'SGDXS-210D00A',
              'SGDXS-260D00A',
              'SGDXS-280D00A',
              'SGDXS-370D00A',
            ].map((model) => (
              <React.Fragment key={model}>
                <tr>
                  <td rowSpan={3}>{model}</td>
                  <td rowSpan={3}>1</td>
                  <td rowSpan={3}>Analog/Pulse</td>
                  <td rowSpan={3} colSpan={2}>under development</td>
                  <td>JZSP-CSI9-1-E</td>
                  <td className={styles.leftAlign}>Soldered connector kit</td>
                </tr>
                <tr>
                  <td>JZSP-CSI01-□-E *2</td>
                  <td className={styles.leftAlign}>Connector cable with flying leads</td>
                </tr>
                <tr>
                  <td>CBK-U-MP2B-□□EU *3</td>
                  <td className={styles.leftAlign}>CN1 connection; terminal block with cable &amp; screwless clamp connectors</td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* 400V EtherCAT 单轴 */}
      <div className={styles.accessoriesWrap}>
        <table className={styles.accessoriesTable}>
          <thead>
            <tr>
              <th colSpan={3}>Servo drive</th>
              <th colSpan={2}>EMC filter</th>
              <th colSpan={2}>CN1 I/O connection</th>
            </tr>
            <tr>
              <th>Model</th>
              <th>Axes</th>
              <th>Communication</th>
              <th>Model</th>
              <th>Top-mount *1</th>
              <th>Model</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {[
              'SGDXS-1R9DA0A',
              'SGDXS-3R5DA0A',
              'SGDXS-5R4DA0A',
              'SGDXS-8R4DA0A',
              'SGDXS-120DA0A',
              'SGDXS-170DA0A',
              'SGDXS-210DA0A',
              'SGDXS-260DA0A',
              'SGDXS-280DA0A',
              'SGDXS-370DA0A',
            ].map((model) => (
              <React.Fragment key={model}>
                <tr>
                  <td rowSpan={3}>{model}</td>
                  <td rowSpan={3}>1</td>
                  <td rowSpan={3}>EtherCAT</td>
                  <td rowSpan={3} colSpan={2}>under development</td>
                  <td>JZSP-CSI9-2-E</td>
                  <td className={styles.leftAlign}>Soldered connector kit</td>
                </tr>
                <tr>
                  <td>JZSP-CSI02-□-E *2</td>
                  <td className={styles.leftAlign}>Connector cable with flying leads</td>
                </tr>
                <tr>
                  <td>SBK-U-VBA-□□EU *3</td>
                  <td className={styles.leftAlign}>CN1 connection; terminal block with cable &amp; screwless clamp connectors</td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* 配件表底部备注 */}
      <div className={styles.footnotes}>
        <p>*1 The servo drive can be mounted on top of the EMC filter.</p>
        <p>*2 □ defines the cable length with 1, 2, or 3 m.</p>
        <p>*3 □□ defines the cable length with A5 = 0.5 m, or 01 = 1 m.</p>
        <p>*4 □□ defines the cable length with 01 = 1 m, or 03 = 3 m.</p>
        <p>*5 □□ defines the cable length with P2 = 0.2 m, P5 = 0.5 m, 01 = 1 m, 03 = 3 m, 05 = 5 m, or 10 = 10 m.</p>
      </div>
    </main>
  );
}