import styles from './page.module.css'

const motorSpecs = [
  { series: 'MS1H1', model: 'MS1H1-05B30CB', power: '0.05', torque: '0.16', peak: '0.56', current: '1.3', peakCurrent: '4.7', speed: '3,000', maxSpeed: '6,000', constant: '0.15', inertia: '0.026 / 0.028', voltage: '220' },
  { series: 'MS1H1', model: 'MS1H1-10B30CB', power: '0.1', torque: '0.32', peak: '1.12', current: '1.3', peakCurrent: '4.7', speed: '3,000', maxSpeed: '6,000', constant: '0.26', inertia: '0.041 / 0.043', voltage: '220' },
  { series: 'MS1H1', model: 'MS1H1-20B30CB', power: '0.2', torque: '0.64', peak: '2.24', current: '1.5', peakCurrent: '5.8', speed: '3,000', maxSpeed: '6,000', constant: '0.46', inertia: '0.207 / 0.220', voltage: '220' },
  { series: 'MS1H1', model: 'MS1H1-40B30CB', power: '0.4', torque: '1.27', peak: '4.46', current: '2.8', peakCurrent: '10.1', speed: '3,000', maxSpeed: '6,000', constant: '0.53', inertia: '0.376 / 0.390', voltage: '220' },
  { series: 'MS1H1', model: 'MS1H1-55B30CB', power: '0.55', torque: '1.75', peak: '6.13', current: '3.8', peakCurrent: '15.0', speed: '3,000', maxSpeed: '6,000', constant: '0.49', inertia: '1.06 / 1.06', voltage: '220' },
  { series: 'MS1H1', model: 'MS1H1-75B30CB', power: '0.75', torque: '2.39', peak: '8.36', current: '4.8', peakCurrent: '16.9', speed: '3,000', maxSpeed: '6,000', constant: '0.58', inertia: '1.38 / 1.43', voltage: '220' },
  { series: 'MS1H1', model: 'MS1H1-10C30CB', power: '1.0', torque: '3.18', peak: '11.1', current: '7.6', peakCurrent: '28', speed: '3,000', maxSpeed: '6,000', constant: '0.46', inertia: '1.75 / 1.75', voltage: '220' },
  { series: 'MS1H2', model: 'MS1H2-10C30CB', power: '1.0', torque: '3.18', peak: '9.54', current: '7.5', peakCurrent: '23', speed: '3,000', maxSpeed: '6,000', constant: '0.43', inertia: '1.87 / 3.12', voltage: '220' },
  { series: 'MS1H2', model: 'MS1H2-15C30CB', power: '1.5', torque: '4.9', peak: '14.7', current: '10.8', peakCurrent: '32', speed: '3,000', maxSpeed: '5,000', constant: '0.45', inertia: '2.46 / 3.71', voltage: '220' },
  { series: 'MS1H2', model: 'MS1H2-10C30CD', power: '1.0', torque: '3.18', peak: '9.54', current: '3.65', peakCurrent: '11', speed: '3,000', maxSpeed: '6,000', constant: '0.87', inertia: '1.87 / 3.12', voltage: '400' },
  { series: 'MS1H2', model: 'MS1H2-15C30CD', power: '1.5', torque: '4.9', peak: '14.7', current: '4.5', peakCurrent: '14', speed: '3,000', maxSpeed: '5,000', constant: '1.09', inertia: '2.46 / 3.71', voltage: '400' },
  { series: 'MS1H2', model: 'MS1H2-20C30CD', power: '2.0', torque: '6.36', peak: '19.1', current: '5.89', peakCurrent: '20', speed: '3,000', maxSpeed: '5,000', constant: '1.08', inertia: '3.06 / 4.31', voltage: '400' },
  { series: 'MS1H2', model: 'MS1H2-25C30CD', power: '2.5', torque: '7.96', peak: '23.9', current: '7.56', peakCurrent: '25', speed: '3,000', maxSpeed: '5,000', constant: '1.05', inertia: '3.65 / 4.9', voltage: '400' },
  { series: 'MS1H2', model: 'MS1H2-30C30CD', power: '3.0', torque: '9.8', peak: '29.4', current: '10', peakCurrent: '30', speed: '3,000', maxSpeed: '5,000', constant: '0.98', inertia: '7.72 / 7.72', voltage: '400' },
  { series: 'MS1H2', model: 'MS1H2-40C30CD', power: '4.0', torque: '12.6', peak: '37.8', current: '13.6', peakCurrent: '40.8', speed: '3,000', maxSpeed: '5,000', constant: '0.93', inertia: '12.1 / 14.6', voltage: '400' },
  { series: 'MS1H2', model: 'MS1H2-50C30CD', power: '5.0', torque: '15.8', peak: '47.6', current: '16', peakCurrent: '48', speed: '3,000', maxSpeed: '5,000', constant: '1.07', inertia: '15.4 / 17.9', voltage: '400' },
  { series: 'MS1H3', model: 'MS1H3-85B15CB', power: '0.85', torque: '5.39', peak: '13.5', current: '6.6', peakCurrent: '16.5', speed: '1,500', maxSpeed: '3,000', constant: '0.9', inertia: '13.3 / 14', voltage: '220' },
  { series: 'MS1H3', model: 'MS1H3-13C15CB', power: '1.3', torque: '8.34', peak: '20.85', current: '10', peakCurrent: '25', speed: '1,500', maxSpeed: '3,000', constant: '0.9', inertia: '17.8 / 18.5', voltage: '220' },
  { series: 'MS1H3', model: 'MS1H3-85B15CD', power: '0.85', torque: '5.39', peak: '13.5', current: '3.3', peakCurrent: '8.25', speed: '1,500', maxSpeed: '3,000', constant: '1.75', inertia: '13.3 / 14', voltage: '400' },
  { series: 'MS1H3', model: 'MS1H3-13C15CD', power: '1.3', torque: '8.34', peak: '20.85', current: '5', peakCurrent: '12.5', speed: '1,500', maxSpeed: '3,000', constant: '1.78', inertia: '17.8 / 18.5', voltage: '400' },
  { series: 'MS1H3', model: 'MS1H3-18C15CD', power: '1.8', torque: '11.5', peak: '28.75', current: '6.6', peakCurrent: '16.5', speed: '1,500', maxSpeed: '3,000', constant: '1.8', inertia: '25 / 25.7', voltage: '400' },
  { series: 'MS1H3', model: 'MS1H3-29C15CD', power: '2.9', torque: '18.6', peak: '37.2', current: '11.9', peakCurrent: '28', speed: '1,500', maxSpeed: '3,000', constant: '1.7', inertia: '55 / 57.2', voltage: '400' },
  { series: 'MS1H3', model: 'MS1H3-44C15CD', power: '4.4', torque: '28.4', peak: '71.1', current: '16.5', peakCurrent: '40.5', speed: '1,500', maxSpeed: '3,000', constant: '1.93', inertia: '88.9 / 90.8', voltage: '400' },
  { series: 'MS1H3', model: 'MS1H3-55C15CD', power: '5.5', torque: '35', peak: '87.6', current: '20.85', peakCurrent: '52', speed: '1,500', maxSpeed: '3,000', constant: '1.8', inertia: '107 / 109.5', voltage: '400' },
  { series: 'MS1H3', model: 'MS1H3-75C15CD', power: '7.5', torque: '48', peak: '119', current: '25.7', peakCurrent: '65', speed: '1,500', maxSpeed: '3,000', constant: '1.92', inertia: '141 / 143.1', voltage: '400' },
  { series: 'MS1H4', model: 'MS1H4-40B30CB', power: '0.4', torque: '1.27', peak: '4.46', current: '2.8', peakCurrent: '10.1', speed: '3,000', maxSpeed: '6,000', constant: '0.53', inertia: '0.657 / 0.667', voltage: '220' },
  { series: 'MS1H4', model: 'MS1H4-75B30CB', power: '0.75', torque: '2.39', peak: '8.36', current: '4.8', peakCurrent: '16.9', speed: '3,000', maxSpeed: '6,000', constant: '0.58', inertia: '2 / 2.012', voltage: '220' },
]

const radialLoads = [
  ['MS1H1-05B30CB', '40', '20', '78', '54'],
  ['MS1H1-10B30CB', '40', '20', '78', '54'],
  ['MS1H1-20B30CB', '60', '25', '245', '74'],
  ['MS1H1-40B30CB', '60', '25', '245', '74'],
  ['MS1H1-55B30CB', '80', '35', '392', '147'],
  ['MS1H1-75B30CB', '80', '35', '392', '147'],
  ['MS1H1-10C30CB', '80', '35', '382', '147'],
  ['MS1H2-10C30CB', '100', '45', '686', '196'],
  ['MS1H2-10C30CD', '100', '45', '686', '196'],
  ['MS1H2-15C30CB', '100', '45', '686', '196'],
  ['MS1H2-15C30CD', '100', '45', '686', '196'],
  ['MS1H2-20C30CD', '100', '45', '686', '196'],
  ['MS1H2-25C30CD', '100', '45', '686', '196'],
  ['MS1H2-30C30CD', '130', '63', '980', '392'],
  ['MS1H2-40C30CD', '130', '63', '1176', '392'],
  ['MS1H2-50C30CD', '130', '63', '1176', '392'],
  ['MS1H3-85B15CB', '130', '45', '686', '196'],
  ['MS1H3-13C15CB', '130', '45', '686', '196'],
  ['MS1H3-85B15CD', '130', '45', '686', '196'],
  ['MS1H3-13C15CD', '130', '45', '686', '196'],
  ['MS1H3-18C15CD', '130', '45', '686', '196'],
  ['MS1H3-29C15CD', '180', '79', '1470', '490'],
  ['MS1H3-44C15CD', '180', '79', '1470', '490'],
  ['MS1H3-55C15CD', '180', '113', '1764', '588'],
  ['MS1H3-75C15CD', '180', '113', '1764', '588'],
  ['MS1H4-40B30CB', '60', '25', '245', '74'],
  ['MS1H4-75B30CB', '80', '35', '392', '147'],
]

const selectionChart = [
  ['40 × 40', '220V', 'MS1H1-05B30CB', '50–100', '0.16–0.32', '3,000'],
  ['60 × 60', '220V', 'MS1H1-20B30CB / MS1H1-40B30CB / MS1H4-40B30CB', '200–400', '0.64–1.27', '3,000'],
  ['80 × 80', '220V', 'MS1H1-55B30CB / MS1H1-75B30CB / MS1H4-75B30CB', '550–1,000', '1.75–3.18', '3,000'],
  ['100 × 100', '220V', 'MS1H1-10C30CB / MS1H2-10C30CB / MS1H2-15C30CB', '1,000–1,500', '3.18–4.90', '3,000'],
  ['130 × 130', '220V', 'MS1H3-85B15CB / MS1H3-13C15CB', '850–1,300', '5.39–8.34', '1,500'],
  ['100 × 100', '400V', 'MS1H2-10C30CD / MS1H2-15C30CD', '1,000–2,500', '3.18–7.96', '3,000'],
  ['130 × 130', '400V', 'MS1H2-20C30CD to MS1H2-50C30CD', '3,000–5,000', '9.8–15.8', '3,000'],
  ['130 × 130', '400V', 'MS1H3-85B15CD to MS1H3-18C15CD', '850–1,800', '5.39–11.5', '1,500'],
  ['180 × 180', '400V', 'MS1H3-29C15CD to MS1H3-75C15CD', '2,900–7,500', '18.6–48.0', '1,500'],
]
const compatibilityMatrices = {
  "SV680": [
    ["MS1H1-05B30CB-A6/S63*R-INT[4]", "50", "0.018", "3000", "7000", "40×40", "0.16", "0.56", "0.26", "SV680*S1R6I/S-*INT", "1.6", "5.8", "A", "0.96/1.11"],
    ["MS1H1-10B30CB-A6/S63*R-INT[4]", "100", "0.0316", "3000", "7000", "40×40", "0.32", "1.12", "0.35", "SV680*S1R6I/S-*INT", "1.6", "5.8", "A", "0.96/1.11"],
    ["MS1H1-20B30CB-A6/S6/V63*R-INT", "200", "0.094", "3000", "7000", "60×60", "0.64", "2.24", "0.8", "SV680*S1R6I/S-*INT", "1.6", "5.8", "A", "0.96/1.11"],
    ["MS1H1-40B30CB-A6/S6/V63*R-INT", "400", "0.145", "3000", "7000", "60×60", "1.27", "4.45", "1.11", "SV680*S2R8I/S-*INT", "2.8", "10.1", "A", "0.96/1.11"],
    ["MS1H1-55B30CB-A6/S6/V63*R-INT[3]", "550", "0.55", "3000", "7000", "80×80", "1.75", "6.13", "1.88", "SV680*S5R5I/S-*INT", "5.5", "16.9", "C", "1.30/1.45"],
    ["MS1H1-75B30CB-A6/S6/V63*R-INT", "750", "0.68", "3000", "7000", "80×80", "2.39", "8.37", "2.22", "SV680*S5R5I/S-*INT", "5.5", "16.9", "C", "1.30/1.45"],
    ["MS1H1-10C30CB-A6/S6/V63*R-INT", "1000", "0.82", "3000", "7000", "80×80", "3.18", "11.13", "2.61", "SV680*S7R6I/S-*INT", "7.6", "23", "C", "1.30/1.45"],
    ["MS1H2-10C30CB-A6/S6V63*R-INT", "1000", "1.78", "3000", "6000", "100×100", "3.18", "9.54", "3.85", "SV680*S7R6I/S-*INT", "7.6", "23", "C", "1.30/1.45"],
    ["MS1H3-13C15CB-A6/S6/V63*R-INT", "1300", "19.25", "1500", "4500", "130×130", "8.34", "20.85", "7.1", "SV680*S012I/S-*INT", "12", "32", "D", "1.80/1.95"],
    ["MS1H4-05B30CB-A6/S63*R-INT", "50", "0.038", "3000", "7000", "40×40", "0.16", "0.56", "0.24", "SV680*S1R6I/S-*INT", "1.6", "5.8", "A", "0.96/1.11"],
    ["MS1H4-10B30CB-A6/S63*R-INT[4]", "100", "0.072", "3000", "7000", "40×40", "0.32", "1.12", "0.32", "SV680*S1R6I/S-*INT", "1.6", "5.8", "A", "0.96/1.11"],
    ["MS1H4-20B30CB-A6/S6/V63*R-INT", "200", "0.22", "3000", "7000", "60×60", "0.64", "2.24", "0.78", "SV680*S1R6I/S-*INT", "1.6", "5.8", "A", "0.96/1.11"],
    ["MS1H4-40B30CB-A6/S6/V63*R-INT", "400", "0.43", "3000", "7000", "60×60", "1.27", "4.45", "1.11", "SV680*S2R8I/S-*INT", "2.8", "10.1", "A", "0.96/1.11"],
    ["MS1H4-55B30CB-A6/S6/V63*R-INT[3]", "550", "1.12", "3000", "7000", "80×80", "1.75", "6.13", "1.85", "SV680*S5R5I/S-*INT", "5.5", "16.9", "C", "1.30/1.45"],
    ["MS1H4-75B30CB-A6/S6/V63*R-INT", "750", "1.46", "3000", "7000", "80×80", "2.39", "8.37", "2.18", "SV680*S5R5I/S-*INT", "5.5", "16.9", "C", "1.30/1.45"],
    ["MS1H4-10C30CB-A6/S6/V63*R-INT", "1000", "1.87", "3000", "7000", "80×80", "3.18", "11.13", "2.55", "SV680*S7R6I/S-*INT", "7.6", "23", "C", "1.30/1.45"],
    ["MS1H2-20C30CB-A6/S6/V63*R-INT", "2000", "2.92", "3000", "6000", "100×100", "6.36", "19.1", "5.5", "SV680*S018I/S-*INT", "18", "45", "E", "3.60/3.75"],
    ["MS1H2-25C30CB-A6/S6/V63*R-INT", "2500", "3.49", "3000", "6000", "100×100", "7.96", "23.9", "6.3", "SV680*S022I/S-*INT", "22", "55", "E", "3.60/3.75"],
    ["MS1H2-30C30CB-A6/S6/V63*R-INT", "3000", "6.4", "3000", "6000", "130×130", "9.8", "24.5", "10", "SV680*S022I/S-*INT", "22", "55", "E", "3.60/3.75"],
    ["MS1H3-18C15CB-A6/S6/V63*R-INT", "1800", "24.9", "1500", "4500", "130×130", "11.5", "28.75", "8.5", "SV680*S018I/S-*INT", "18", "45", "E", "3.60/3.75"],
    ["MS1H3-29C15CB-A6/S6/V63*R-INT", "2900", "44.7", "1500", "4500", "180×180", "18.6", "46.5", "13.8", "SV680*S022I/S-*INT", "22", "55", "E", "3.60/3.75"],
    ["MS1H3-44C15CB-A6/S6/V63*R-INT", "4400", "64.9", "1500", "4500", "180×180", "28.4", "71.1", "17.4", "SV680*S027I/S-*INT", "27", "67.5", "E", "3.60/3.75"],
    ["MS1H2-10C30CD-A6/S6/V63*R-INT", "1000", "1.78", "3000", "6000", "100×100", "3.18", "9.54", "3.85", "SV680*T3R5I/S-*INT", "3.5", "11", "C", "1.30/1.45"],
    ["MS1H2-15C30CD-A6/S6/V63*R-INT", "1500", "2.35", "3000", "6000", "100×100", "4.9", "14.7", "4.65", "SV680*T5R4I/S-*INT", "5.4", "14", "C", "1.30/1.45"],
    ["MS1H2-20C30CD-A6/S6/V63*R-INT", "2000", "2.92", "3000", "6000", "100×100", "6.36", "19.1", "5.5", "SV680*T8R4I/S-*INT", "8.4", "20", "D", "1.80/1.95"],
    ["MS1H2-25C30CD-A6/S6/V63*R-INT", "2500", "3.49", "3000", "6000", "100×100", "7.96", "23.9", "6.3", "SV680*T012I/S-*INT", "12", "30", "D", "1.80/1.95"],
    ["MS1H2-30C30CD-A6/S6/V63*R-INT", "3000", "6.4", "3000", "6000", "130×130", "9.8", "29.4", "10", "SV680*T012I/S-*INT", "12", "30", "D", "1.80/1.95"],
    ["MS1H2-40C30CD-A6/S6/V63*R-INT", "4000", "9", "3000", "6000", "130×130", "12.6", "37.8", "13.2", "SV680*T017I/S-*INT", "17", "42.5", "E", "3.60/3.75"],
    ["MS1H3-13C15CD-A6/S6/V63*R-INT", "1300", "19.25", "1500", "4500", "130×130", "8.34", "20.85", "7.1", "SV680*T5R4I/S-*INT", "5.4", "14", "C", "1.30/1.45"],
    ["MS1H3-18C15CD-A6/S6/V63*R-INT", "1800", "24.9", "1500", "4500", "130×130", "11.5", "28.75", "8.5", "SV680*T8R4I/S-*INT", "8.4", "20", "D", "1.80/1.95"],
    ["MS1H3-29C15CD-A6/S6/V63*R-INT", "2900", "44.7", "1500", "4500", "180×180", "18.6", "46.5", "13.8", "SV680*T012I/S-*INT", "12", "30", "D", "1.80/1.95"],
    ["MS1H3-44C15CD-A6/S6/V63*R-INT", "4400", "64.9", "1500", "4500", "180×180", "28.4", "71.1", "17.4", "SV680*T017I/S-*INT", "17", "42.5", "E", "3.60/3.75"],
    ["MS1H3-55C15CD-A6/S6/V63*R-INT", "5500", "86.9", "1500", "4500", "180×180", "35", "87.6", "21.7", "SV680*T021I/S-*INT", "21", "52.5", "E", "3.60/3.75"],
    ["MS1H3-75C15CD-A6/S6/V63*R-INT", "7500", "127.5", "1500", "4500", "180×180", "48", "119", "29", "SV680*T026I/S-*INT", "26", "65", "E", "3.60/3.75"],
  ],
  "SV670": [
    ["MS1H1-05B30CB-A33*R-INT[4]", "50", "0.018", "3000", "7000", "40×40", "0.16", "0.56", "0.26", "SV670*-S1R6I(-FS)-INT", "1.6", "5.8", "A", "0.96"],
    ["MS1H1-10B30CB-A33*R-INT[4]", "100", "0.0316", "3000", "7000", "40×40", "0.32", "1.12", "0.35", "SV670*-S1R6I(-FS)-INT", "1.6", "5.8", "A", "0.96"],
    ["MS1H1-20B30CB-A3/V33*R-INT", "200", "0.094", "3000", "7000", "60×60", "0.64", "2.24", "0.8", "SV670*-S1R6I(-FS)-INT", "1.6", "5.8", "A", "0.96"],
    ["MS1H1-40B30CB-A3/V33*R-INT", "400", "0.145", "3000", "7000", "60×60", "1.27", "4.45", "1.11", "SV670*-S2R8I(-FS)-INT", "2.8", "10.1", "A", "0.96"],
    ["MS1H1-55B30CB-A3/V33*R-INT[3]", "550", "0.55", "3000", "7000", "80×80", "1.75", "6.13", "1.88", "SV670*-S5R5I(-FS)-INT", "5.5", "16.9", "C", "1.3"],
    ["MS1H1-75B30CB-A3/V33*R-INT", "750", "0.68", "3000", "7000", "80×80", "2.39", "8.37", "2.22", "SV670*-S5R5I(-FS)-INT", "5.5", "16.9", "C", "1.3"],
    ["MS1H1-10C30CB-A3/V33*R-INT", "1000", "0.82", "3000", "7000", "80×80", "3.18", "11.13", "2.61", "SV670*-S7R6I(-FS)-INT", "7.6", "23", "C", "1.3"],
    ["MS1H2-10C30CB-A3/V33*R-INT", "1000", "1.78", "3000", "6000", "100×100", "3.18", "9.54", "3.85", "SV670*-S7R6I(-FS)-INT", "7.6", "23", "C", "1.3"],
    ["MS1H3-13C15CB-A3/V33*R-INT", "1300", "19.25", "1500", "4500", "130×130", "8.34", "20.85", "7.1", "SV670*-S012I(-FS)-INT", "12", "32", "D", "1.8"],
    ["MS1H4-05B30CB-A33*R-INT[4]", "50", "0.038", "3000", "7000", "40×40", "0.16", "0.56", "0.24", "SV670*-S1R6I(-FS)-INT", "1.6", "5.8", "A", "0.96"],
    ["MS1H4-10B30CB-A33*R-INT[4]", "100", "0.072", "3000", "7000", "40×40", "0.32", "1.12", "0.32", "SV670*-S1R6I(-FS)-INT", "1.6", "5.8", "A", "0.96"],
    ["MS1H4-20B30CB-A3/V33*R-INT", "200", "0.22", "3000", "7000", "60×60", "0.64", "2.24", "0.78", "SV670*-S1R6I(-FS)-INT", "1.6", "5.8", "A", "0.96"],
    ["MS1H4-40B30CB-A3/V33*R-INT", "400", "0.43", "3000", "7000", "60×60", "1.27", "4.45", "1.11", "SV670*-S2R8I(-FS)-INT", "2.8", "10.1", "A", "0.96"],
    ["MS1H4-55B30CB-A3/V33*R-INT[3]", "550", "1.12", "3000", "7000", "80×80", "1.75", "6.13", "1.85", "SV670*-S5R5I(-FS)-INT", "5.5", "16.9", "C", "1.3"],
    ["MS1H4-75B30CB-A3/V33*R-INT", "750", "1.46", "3000", "7000", "80×80", "2.39", "8.37", "2.18", "SV670*-S5R5I(-FS)-INT", "5.5", "16.9", "C", "1.3"],
    ["MS1H4-10C30CB-A3/V33*R-INT", "1000", "1.87", "3000", "7000", "80×80", "3.18", "11.13", "2.55", "SV670*-S7R6I(-FS)-INT", "7.6", "23", "C", "1.3"],
    ["MS1H2-20C30CB-A3/V33*R-INT", "2000", "2.92", "3000", "6000", "100×100", "6.36", "19.1", "5.5", "SV670*-S018I(-FS)-INT", "18", "45", "E", "3.6"],
    ["MS1H2-25C30CB-A3/V33*R-INT", "2500", "3.49", "3000", "6000", "100×100", "7.96", "23.9", "6.3", "SV670*-S022I(-FS)-INT", "22", "55", "E", "3.6"],
    ["MS1H2-30C30CB-A3/V33*R-INT", "3000", "6.4", "3000", "6000", "130×130", "9.8", "24.5", "10", "SV670*-S022I(-FS)-INT", "22", "55", "E", "3.6"],
    ["MS1H3-18C15CB-A3/V33*R-INT", "1800", "24.9", "1500", "4500", "130×130", "11.5", "28.75", "8.5", "SV670*-S012I(-FS)-INT", "12", "32", "D", "1.8"],
    ["MS1H3-29C15CB-A3/V33*R-INT", "2900", "44.7", "1500", "4500", "180×180", "18.6", "46.5", "13.8", "SV670*-S022I(-FS)-INT", "22", "55", "E", "3.6"],
    ["MS1H3-44C15CB-A3/V33*R-INT", "4400", "64.9", "1500", "4500", "180×180", "28.4", "71.1", "17.4", "SV670*-S027I(-FS)-INT", "27", "67.5", "E", "3.6"],
    ["MS1H2-10C30CD-A3/V33*R-INT", "1000", "1.78", "3000", "6000", "100×100", "3.18", "9.54", "3.85", "SV670*-T3R5I(-FS)-INT", "3.5", "11", "C", "1.3"],
    ["MS1H2-15C30CD-A3/V33*R-INT", "1500", "2.35", "3000", "6000", "100×100", "4.9", "14.7", "4.65", "SV670*-T5R4I(-FS)-INT", "5.4", "14", "C", "1.3"],
    ["MS1H2-20C30CD-A3/V33*R-INT", "2000", "2.92", "3000", "6000", "100×100", "6.36", "19.1", "5.5", "SV670*-T8R4I(-FS)-INT", "8.4", "20", "D", "1.8"],
    ["MS1H2-25C30CD-A3/V33*R-INT", "2500", "3.49", "3000", "6000", "100×100", "7.96", "23.9", "6.3", "SV670*-T012I(-FS)-INT", "12", "30", "D", "1.8"],
    ["MS1H2-30C30CD-A3/V33*R-INT", "3000", "6.4", "3000", "6000", "130×130", "9.8", "29.4", "10", "SV670*-T012I(-FS)-INT", "12", "30", "D", "1.8"],
    ["MS1H2-40C30CD-A3/V33*R-INT", "4000", "9", "3000", "6000", "130×130", "12.6", "37.8", "13.2", "SV670*-T017I(-FS)-INT", "17", "42.5", "E", "3.6"],
    ["MS1H3-13C15CD-A3/V33*R-INT", "1300", "19.25", "1500", "4500", "130×130", "8.34", "20.85", "7.1", "SV670*-T5R4I(-FS)-INT", "5.4", "14", "C", "1.3"],
    ["MS1H3-18C15CD-A3/V33*R-INT", "1800", "24.9", "1500", "4500", "130×130", "11.5", "28.75", "8.5", "SV670*-T8R4I(-FS)-INT", "8.4", "20", "D", "1.8"],
    ["MS1H3-29C15CD-A3/V33*R-INT", "2900", "44.7", "1500", "4500", "180×180", "18.6", "46.5", "13.8", "SV670*-T012I(-FS)-INT", "12", "30", "D", "1.8"],
    ["MS1H3-44C15CD-A3/V33*R-INT", "4400", "64.9", "1500", "4500", "180×180", "28.4", "71.1", "17.4", "SV670*-T017I(-FS)-INT", "17", "42.5", "E", "3.6"],
    ["MS1H3-55C15CD-A3/V33*R-INT", "5500", "86.9", "1500", "4500", "180×180", "35", "87.6", "21.7", "SV670*-T021I(-FS)-INT", "21", "52.5", "E", "3.6"],
    ["MS1H3-75C15CD-A3/V33*R-INT", "7500", "127.5", "1500", "4500", "180×180", "48", "119", "29", "SV670*-T026I(-FS)-INT", "26", "65", "E", "3.6"],
  ],
  "SV660": [
    ["MS1H1-05B30CB-A33*R-INT[4]", "50", "0.02", "3000", "7000", "40×40", "0.16", "0.56", "0.26", "SV660*-S1R6I(-FS)-INT", "1.6", "5.8", "A", "0.8"],
    ["MS1H1-10B30CB-A33*R-INT", "100", "0.03", "3000", "7000", "40×40", "0.32", "1.12", "0.35", "SV660*-S1R6I(-FS)-INT", "1.6", "5.8", "A", "0.8"],
    ["MS1H1-20B30CB-A3/V33*R-INT", "200", "0.09", "3000", "7000", "60×60", "0.64", "2.24", "0.8", "SV660*-S1R6I(-FS)-INT", "1.6", "5.8", "A", "0.8"],
    ["MS1H1-40B30CB-A3/V33*R-INT", "400", "0.15", "3000", "7000", "60×60", "1.27", "4.45", "1.11", "SV660*-S2R8I(-FS)-INT", "2.8", "10.1", "A", "0.8"],
    ["MS1H1-55B30CB-A3/V33*R-INT", "550", "0.55", "3000", "7000", "80×80", "1.75", "6.13", "1.88", "SV660*-S5R5I(-FS)-INT", "5.5", "16.9", "B", "1"],
    ["MS1H4-05B30CB-A33*R-INT", "50", "0.04", "3000", "7000", "40×40", "0.16", "0.56", "0.24", "SV660*-S1R6I(-FS)-INT", "1.6", "5.8", "A", "0.8"],
    ["MS1H4-10B30CB-A33*R-INT[4]", "100", "0.07", "3000", "7000", "40×40", "0.32", "1.12", "0.32", "SV660*-S1R6I(-FS)-INT", "1.6", "5.8", "A", "0.8"],
    ["MS1H4-20B30CB-A3/V33*R-INT", "200", "0.22", "3000", "7000", "60×60", "0.64", "2.24", "0.78", "SV660*-S1R6I(-FS)-INT", "1.6", "5.8", "A", "0.8"],
    ["MS1H4-40B30CB-A3/V33*R-INT", "400", "0.43", "3000", "7000", "60×60", "1.27", "4.45", "1.11", "SV660*-S2R8I(-FS)-INT", "2.8", "10.1", "A", "0.8"],
    ["MS1H4-55B30CB-A3/V33*R-INT", "550", "1.12", "3000", "7000", "80×80", "1.75", "6.13", "1.85", "SV660*-S5R5I(-FS)-INT", "5.5", "16.9", "B", "1"],
    ["MS1H4-75B30CB-A3/V33*R-INT", "750", "1.46", "3000", "7000", "80×80", "2.39", "8.37", "2.18", "SV660*-S5R5I(-FS)-INT", "5.5", "16.9", "B", "1"],
    ["MS1H1-10C30CB-A3/V33*R-INT", "1000", "0.82", "3000", "7000", "80×80", "3.18", "11.13", "2.61", "SV660*-S7R6I(-FS)-INT", "7.6", "23", "C", "1.3"],
    ["MS1H4-10C30CB-A3/V33*R-INT", "1000", "1.87", "3000", "7000", "80×80", "3.18", "11.13", "2.55", "SV660*-S7R6I(-FS)-INT", "7.6", "23", "C", "1.3"],
    ["MS1H2-10C30CB-A3/V33*R-INT", "1000", "1.78", "3000", "6000", "100×100", "3.18", "9.54", "3.85", "SV660*-S7R6I(-FS)-INT", "7.6", "23", "C", "1.3"],
    ["MS1H3-85B15CB-A3/V33*R-INT", "850", "13.56", "1500", "4500", "130×130", "5.39", "13.9", "5.8", "SV660*-S7R6I(-FS)-INT", "7.6", "23", "C", "1.3"],
    ["MS1H3-13C15CB-A3/V33*R-INT", "1300", "19.25", "1500", "4500", "130×130", "8.34", "20.85", "7.1", "SV660*-S012I(-FS)-INT", "11.6", "32", "D", "1.8"],
    ["MS1H3-18C15CB-A3/V33*R-INT", "1800", "24.9", "1500", "4500", "130×130", "11.5", "28.75", "8.5", "SV660*-S012I(-FS)-INT", "11.6", "32", "D", "1.8"],
    ["MS1H2-10C30CD-A3/V33*R-INT", "1000", "1.78", "3000", "6000", "100×100", "3.18", "9.54", "11", "SV660*-T3R5I(-FS)-INT", "3.5", "11", "C", "1.3"],
    ["MS1H2-15C30CD-A3/V33*R-INT", "1500", "2.35", "3000", "6000", "100×100", "4.9", "14.7", "14", "SV660*-T5R4I(-FS)-INT", "5.4", "14", "C", "1.3"],
    ["MS1H2-20C30CD-A3/V33*R-INT", "2000", "2.92", "3000", "6000", "100×100", "6.36", "19.1", "20", "SV660*-T8R4I(-FS)-INT", "8.4", "20", "D", "1.8"],
    ["MS1H2-25C30CD-A3/V33*R-INT", "2500", "3.49", "3000", "6000", "100×100", "7.96", "23.9", "29.75", "SV660*-T012I(-FS)-INT", "11.9", "29.75", "D", "1.8"],
    ["MS1H2-30C30CD-A3/V33*R-INT", "3000", "6.4", "3000", "6000", "130×130", "9.8", "29.4", "29.75", "SV660*-T012I(-FS)-INT", "11.9", "29.75", "D", "1.8"],
    ["MS1H2-40C30CD-A3/V33*R-INT", "4000", "9", "3000", "6000", "130×130", "12.6", "37.8", "41.25", "SV660*-T017I(-FS)-INT", "16.5", "41.25", "E", "3.6"],
    ["MS1H3-13C15CD-A3/V33*R-INT", "1300", "19.25", "1500", "4500", "130×130", "8.34", "20.85", "14", "SV660*-T5R4I(-FS)-INT", "5.4", "14", "C", "1.3"],
    ["MS1H3-18C15CD-A3/V33*R-INT", "1800", "24.9", "1500", "4500", "130×130", "11.5", "28.75", "20", "SV660*-T8R4I(-FS)-INT", "8.4", "20", "D", "1.8"],
    ["MS1H3-29C15CD-A3/V33*R-INT", "2900", "44.7", "1500", "4500", "180×180", "18.6", "46.5", "29.75", "SV660*-T012I(-FS)-INT", "11.9", "29.75", "D", "1.8"],
    ["MS1H3-44C15CD-A3/V33*R-INT", "4400", "64.9", "1500", "4500", "180×180", "28.4", "71.1", "41.25", "SV660*-T017I(-FS)-INT", "16.5", "41.25", "E", "3.6"],
    ["MS1H3-55C15CD-A3/V33*R-INT", "5500", "86.9", "1500", "4500", "180×180", "35", "87.6", "52.12", "SV660*-T021I(-FS)-INT", "20.8", "52.12", "E", "3.6"],
    ["MS1H3-75C15CD-A3/V33*R-INT", "7500", "127.5", "1500", "4500", "180×180", "48", "119", "64.25", "SV660*-T026I(-FS)-INT", "25.7", "64.25", "E", "3.6"],
  ],
  "SV660ND": [
    ["MS1H1-40B30CB-A3/V33*R-INT", "400", "0.145", "3000", "7000", "60×60", "1.27", "4.45", "1.11", "SV660ND*-S2R8I(-FS)-INT", "2.8", "10.1", "A", "1.4"],
    ["MS1H1-55B30CB-A3/V33*R-INT [3]", "550", "0.55", "3000", "7000", "80×80", "1.75", "6.13", "1.88", "SV660ND*-S5R5I(-FS)-INT", "5.5", "16.9", "B", "1.8"],
    ["MS1H1-75B30CB-A3/V33*R-INT", "750", "0.68", "3000", "7000", "80×80", "2.39", "8.37", "2.22", "SV660ND*-S5R5I(-FS)-INT", "5.5", "16.9", "B", "1.8"],
    ["MS1H4-40B30CB-A3/V33*R-INT", "400", "0.43", "3000", "7000", "60×60", "1.27", "4.45", "1.11", "SV660ND*-S2R8I(-FS)-INT", "2.8", "10.1", "A", "1.4"],
    ["MS1H4-55B30CB-A3/V33*R-INT [3]", "550", "1.12", "3000", "7000", "80×80", "1.75", "6.13", "1.85", "SV660ND*-S5R5I(-FS)-INT", "5.5", "16.9", "B", "1.8"],
    ["MS1H4-75B30CB-A3/V33*R-INT", "750", "1.46", "3000", "7000", "80×80", "2.39", "8.37", "2.18", "SV660ND*-S5R5I(-FS)-INT", "5.5", "16.9", "B", "1.8"],
  ],
  "SV630": [
    ["MS1H1-05B30CB-T330(/2)R-INT", "50", "0.018", "3000", "6000", "40×40", "0.16", "0.56", "0.26", "SV630*S1R6I(-FS)-INT", "1.6", "5.8", "A", "0.8"],
    ["MS1H1-10B30CB-T330(/2)R-INT", "100", "0.0316", "3000", "6000", "40×40", "0.32", "1.12", "0.35", "SV630*S1R6I(-FS)-INT", "1.6", "5.8", "A", "0.8"],
    ["MS1H4-05B30CB-T331(/4)R-INT", "50", "0.038", "3000", "6000", "40×40", "0.16", "0.56", "0.26", "SV630*S1R6I(-FS)-INT", "1.6", "5.8", "A", "0.8"],
    ["MS1H4-10B30CB-T331(/4)R-INT", "100", "0.072", "3000", "6000", "40×40", "0.32", "1.12", "0.32", "SV630*S1R6I(-FS)-INT", "1.6", "5.8", "A", "0.8"],
    ["MS1H4-20B30CB-T331(/4)R-INT", "200", "0.22", "3000", "6000", "60×60", "0.64", "2.24", "0.78", "SV630*S1R6I(-FS)-INT", "1.6", "5.8", "A", "0.8"],
    ["MS1H4-40B30CB-T331(/4)R-INT", "400", "0.43", "3000", "6000", "60×60", "1.27", "4.45", "1.11", "SV630*S2R8I(-FS)-INT", "2.8", "10.1", "A", "0.8"],
    ["MS1H4-55B30CB-T331R-INT[2]", "550", "1.12", "3000", "6000", "80×80", "1.75", "6.13", "1.85", "SV630*S5R5I(-FS)-INT", "5.5", "16.9", "B", "1"],
    ["MS1H4-75B30CB-T331(/4)R-INT", "750", "1.78", "3000", "6000", "80×80", "2.39", "8.37", "2.18", "SV630*S5R5I(-FS)-INT", "5.5", "16.9", "B", "1"],
    ["MS1H4-10C30CB-T331(/4)R-INT", "1000", "1.87", "3000", "6000", "80×80", "3.18", "9.54", "2.55", "SV630*S7R6I(-FS)-INT", "7.6", "23", "C", "1.3"],
    ["MS1H2-10C30CB-T331(/4)R-INT", "1000", "1.78", "3000", "6000", "100×100", "3.18", "9.54", "3.85", "SV630*S7R6I(-FS)-INT", "7.6", "23", "C", "1.3"],
    ["MS1H3-85B15CB-T331(/4)R-INT", "850", "13.56", "1500", "3000", "130×130", "5.39", "13.5", "5.8", "SV630*S7R6I(-FS)-INT", "7.6", "23", "C", "1.3"],
    ["MS1H2-15C30CB-T331(/4)R-INT", "1500", "2.35", "3000", "5000", "100×100", "4.9", "14.7", "4.65", "SV630*S012I(-FS)-INT", "12", "32", "D", "1.8"],
    ["MS1H2-20C30CB-T331(/4)R-INT", "2000", "2.92", "3000", "5000", "100×100", "6.36", "15.5", "5.5", "SV630*S012I(-FS)-INT", "12", "32", "D", "1.8"],
    ["MS1H3-13C15CB-T331(/4)R-INT", "1300", "19.25", "1500", "3000", "130×130", "8.34", "20.85", "7.1", "SV630*S012I(-FS)-INT", "12", "32", "D", "1.8"],
    ["MS1H3-18C15CB-T331(/4)R-INT", "1800", "24.9", "1500", "3000", "130×130", "11.5", "28.75", "8.5", "SV630*S012I(-FS)-INT", "12", "32", "D", "1.8"],
    ["MS1H2-10C30CD-T331(/4)R-INT", "1000", "1.78", "3000", "6000", "100×100", "3.18", "9.54", "3.85", "SV630*T3R5I(-FS)-INT", "3.5", "11", "C", "1.3"],
    ["MS1H3-85B15CD-T331(/4)R-INT", "850", "13.56", "1500", "3000", "130×130", "5.39", "13.5", "5.8", "SV630*T3R5I(-FS)-INT", "3.5", "11", "C", "1.3"],
    ["MS1H2-15C30CD-T331(/4)R-INT", "1500", "2.35", "3000", "5000", "100×100", "4.9", "14.7", "4.65", "SV630*T5R4I(-FS)-INT", "5.4", "14", "C", "1.3"],
    ["MS1H3-13C15CD-T331(/4)R-INT", "1300", "19.25", "1500", "3000", "130×130", "8.34", "20.85", "7.1", "SV630*T5R4I(-FS)-INT", "5.4", "14", "C", "1.3"],
    ["MS1H2-20C30CD-T331(/4)R-INT", "2000", "2.92", "3000", "5000", "100×100", "11.5", "28.75", "5.5", "SV630*T8R4I(-FS)-INT", "8.4", "20", "D", "1.8"],
    ["MS1H3-18C15CD-T331(/4)R-INT", "1800", "24.9", "1500", "3000", "130×130", "11.5", "28.75", "8.5", "SV630*T8R4I(-FS)-INT", "8.4", "20", "D", "1.8"],
    ["MS1H2-25C30CD-T331(/4)R-INT", "2500", "3.49", "3000", "5000", "100×100", "7.96", "23.9", "6.3", "SV630*T012I(-FS)-INT", "12", "29.75", "D", "1.8"],
    ["MS1H2-30C30CD-T331(/4)R-INT", "3000", "6.4", "3000", "5000", "130×130", "9.8", "29.4", "10", "SV630*T012I(-FS)-INT", "12", "29.75", "D", "1.8"],
    ["MS1H3-29C15CD-T331(/4)R-INT", "2900", "44.7", "1500", "3000", "180×180", "18.6", "46.5", "13.8", "SV630*T012I(-FS)-INT", "12", "29.75", "D", "1.8"],
    ["MS1H2-40C30CD-T331(/4)R-INT", "4000", "9", "3000", "5000", "130×130", "12.6", "37.8", "13.2", "SV630*T017I(-FS)-INT", "17", "41.25", "E", "3.6"],
    ["MS1H3-44C15CD-T331(/4)R-INT", "4400", "64.9", "1500", "3000", "180×180", "28.4", "71.1", "17.4", "SV630*T017I(-FS)-INT", "17", "41.25", "E", "3.6"],
    ["MS1H2-50C30CD-T331(/4)R-INT", "5000", "11.6", "3000", "5000", "130×130", "15.8", "47.4", "16.35", "SV630*T021I(-FS)-INT", "21", "52.12", "E", "3.6"],
    ["MS1H3-55C15CD-T331(/4)R-INT", "5500", "86.9", "1500", "3000", "180×180", "35", "87.6", "21.7", "SV630*T021I(-FS)-INT", "21", "52.12", "E", "3.6"],
    ["MS1H3-75C15CD-T331(/4)R-INT", "7500", "127.5", "1500", "3000", "180×180", "48", "119", "29", "SV630*T026I(-FS)-INT", "26", "64.25", "E", "3.6"],
  ],
} as const

function Table({ children }: { children: React.ReactNode }) {
  return <div className={styles.tableWrap}><table className={styles.table}>{children}</table></div>
}

export default function InovanceMS1Page() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>INOVANCE SERVO SYSTEM</p>
        <h1>MS1 Series Servo Motors</h1>
        <p className={styles.intro}>Product overview, selection data, technical specifications and application information.</p>
        <div className={styles.highlights}>
          <span>IP67 protection</span><span>CE and UL compliant</span><span>23-bit / 26-bit encoder options</span><span>220V / 400V models</span>
        </div>
      </header>

      <section className={styles.section}>
        <h2>MS1 Series Features & Functions</h2>
        <div className={styles.featureGrid}>
          <article className={styles.feature}><h3>Common Family Features</h3><ul><li>IP67 rating</li><li>Complies with CE and UL</li><li>Standard 23-bit encoder: ±15 arcseconds</li><li>Optional 26-bit encoder: ±2 arcseconds</li><li>Single-turn or multi-turn absolute operation</li><li>Applicable drives: IS810, SV660, SV670 and SV680</li></ul><small>* Battery supported.</small></article>
          <article className={styles.feature}><h3>MS1H1 / H4 Series</h3><ul><li>Torque range: 0.16 to 3.2 N·m</li><li>Easy-to-use connectors</li><li>Maximum peak torque: 350%</li><li>Torque ripple: less than 0.5%</li></ul></article>
          <article className={styles.feature}><h3>MS1H2 / H3 Series</h3><ul><li>Torque range: 3.2 to 48 N·m</li><li>Military-specification connectors</li><li>Maximum peak torque: 300%</li><li>Torque ripple: less than 1%</li></ul></article>
        </div>
      </section>

      <section className={styles.section}>
        <h2>MS1 Motor Selection Chart</h2>
        <p className={styles.description}>Selection overview by frame size, voltage, rated power, torque and speed.</p>
        <Table><thead><tr><th>Frame Size (mm)</th><th>Voltage</th><th>Model / Type Code</th><th>Rated Power (W)</th><th>Rated Torque (N·m)</th><th>Rated Speed (rpm)</th></tr></thead><tbody>{selectionChart.map((r) => <tr key={r[2]}>{r.map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody></Table>
        <p className={styles.note}>Applicable drives: IS810, SV660, SV670 and SV680.</p>
      </section>

      <section className={styles.section}>
        <h2>Product Ordering Code</h2>
        <div className={styles.codeExample}>MS1 H1 - 75B 30C B - A3 3 1 Z - INT</div>
        <Table><thead><tr><th>No.</th><th>Code Segment</th><th>Description</th><th>Options</th></tr></thead><tbody>
          <tr><td>1</td><td>Series</td><td>MS1 series servo motor</td><td>MS1</td></tr>
          <tr><td>2</td><td>Inertia</td><td>Motor inertia and flange family</td><td>H1: low inertia, 40/60/80 mm, 3,000 rpm<br/>H2: low inertia, 100/130 mm, 3,000 rpm<br/>H3: medium inertia, 130/180 mm, 1,500 rpm<br/>H4: medium inertia, 60/80 mm, 3,000 rpm</td></tr>
          <tr><td>3</td><td>Rated Power</td><td>Letter multiplier</td><td>A ×1; B ×10; C ×100; D ×1,000; E ×10,000<br/>Example: 75B = 750 W; 15C = 1,500 W</td></tr>
          <tr><td>4</td><td>Rated Speed</td><td>Letter multiplier</td><td>A ×1; B ×10; C ×100; D ×1,000; E ×10,000<br/>Example: 30C = 3,000 rpm</td></tr>
          <tr><td>5</td><td>Voltage Class</td><td>Rated voltage class</td><td>B: 220 V; D: 400 V</td></tr>
          <tr><td>6</td><td>Encoder Type</td><td>Absolute encoder resolution</td><td>A3: 23-bit single / multi-turn absolute; A6: 26-bit</td></tr>
          <tr><td>7</td><td>Motor Shaft</td><td>Shaft configuration</td><td>1: plain; 2: keyed; 3: keyed + tapped hole; 5: tapped hole</td></tr>
          <tr><td>8</td><td>Brake / Oil Seal</td><td>Brake and oil seal options</td><td>0: none; 1: oil seal; 2: brake; 4: brake + oil seal</td></tr>
          <tr><td>9</td><td>Stator Pole</td><td>Number of stator poles</td><td>Y: 8 pole; Z: 10 pole</td></tr>
          <tr><td>10</td><td>Model Type</td><td>Market version</td><td>INT: International version</td></tr>
        </tbody></Table>
      </section>

      <section className={styles.section}>
        <h2>MS1 Servo Motor Technical Data</h2>
        <p className={styles.description}>Rated values from the MS1 servo motor technical data table. Rotor inertia is shown as without brake / with brake where both values are provided.</p>
        <Table><thead><tr><th>Series</th><th>Motor Model</th><th>Rated Output (kW)</th><th>Rated Torque (N·m)</th><th>Peak Torque (N·m)</th><th>Rated Current (Arms)</th><th>Peak Current (Arms)</th><th>Rated Speed (rpm)</th><th>Max. Speed (rpm)</th><th>Torque Constant (N·m/Arms)</th><th>Rotor Inertia (10⁻⁴ kg·m²)</th><th>Voltage (V)</th></tr></thead><tbody>{motorSpecs.map((r) => <tr key={r.model}><td>{r.series}</td><td className={styles.model}>{r.model}-XXXXZ-INT</td><td>{r.power}</td><td>{r.torque}</td><td>{r.peak}</td><td>{r.current}</td><td>{r.peakCurrent}</td><td>{r.speed}</td><td>{r.maxSpeed}</td><td>{r.constant}</td><td>{r.inertia}</td><td>{r.voltage}</td></tr>)}</tbody></Table>
        <p className={styles.note}>For MS1H2 models, S4 brake options are indicated by (-S4). The source notes that these brakes are intended for discontinuous duty cycles or an RMS load up to 70% of rated torque.</p>
      </section>

      <section className={styles.section}>
        <h2>Radial / Axial Allowable Load</h2>
        <Table><thead><tr><th>Motor Model</th><th>Frame Size (mm)</th><th>LF (mm)</th><th>Radial Allowable Load (N)</th><th>Axial Allowable Load (N)</th></tr></thead><tbody>{radialLoads.map((r) => <tr key={r[0]}>{r.map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody></Table>
      </section>

      <section className={styles.section}>
        <h2>Application Functions</h2>
        <div className={styles.applicationGrid}>
          <article><h3>Double Position Loop Control</h3><p>The encoder on the velocity measurement roller reports material speed and position. The servo drive uses closed-loop position control to deliver materials smoothly to preset positions, compensating for material slippage and adjusting conveyor gaps. Dual-PG full closed-loop control and runaway protection support reliable material conveying.</p><p className={styles.note}>Applications: steel plate cutting, pipe bending and wire stripping.</p></article>
          <article><h3>Changing Position Control on the Fly</h3><p>After an external DI interruption, the motor runs to a preset length at the existing speed. This function has the highest priority and ignores all other position commands while triggered.</p><p className={styles.note}>Applications: material laying and bearing tube cutting.</p></article>
          <article><h3>CANlink Communication (Optional)</h3><p>CANlink is an open Inovance protocol based on CAN bus for networking HMIs, PLCs, servo drives and AC drives. CANlink 3.0 uses a master / slave model with up to 62 slaves and a maximum communication rate of 1 Mbps. Standard CANopen is also supported.</p><p className={styles.note}>Applications: hoop bending, film cutting, automatic screwing, stacking and plastic injection molding.</p></article>
          <article><h3>Multi-Position Control</h3><p>Up to 16 relative or absolute positions can be controlled via PLC or manually. This function requires a multi-turn absolute encoder for the home-seek operation. Position-reach signals indicate completion of each phase.</p><p className={styles.note}>Applications: longitudinal line cutting, multi-station switching and servo tool holders.</p></article>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Servo Drive Naming Description</h2>
        <div className={styles.codeExample}>SV670 N S 2R8 I - FS - INT</div>
        <Table><thead><tr><th>Code</th><th>Meaning</th><th>Options / Description</th></tr></thead><tbody>
          <tr><td>Product Series</td><td>Servo drive family</td><td>SV680, SV670, SV660, SV630</td></tr>
          <tr><td>Product Type</td><td>Communication / command type</td><td>N: EtherCAT; P: Pulse; F: PROFINET; A: CANlink; C: CANopen; ND: EtherCAT dual-axis (SV660 only)</td></tr>
          <tr><td>Voltage Class</td><td>Supply voltage</td><td>S: 220 V; T: 380 V</td></tr>
          <tr><td>Rated Output Current</td><td>Drive rated current code</td><td>1R6: 1.6 A; 2R8: 2.8 A; 3R5: 3.5 A; 5R4: 5.4 A; 5R5: 5.5 A; 7R6: 7.6 A; 8R4: 8.4 A; 012: 12 A; 017: 17 A; 018: 18 A; 021: 21 A; 022: 22 A; 026: 26 A; 027: 27 A</td></tr>
          <tr><td>Configuration</td><td>Drive configuration</td><td>I: standard type; S: advanced functional safety type with 24 V backup (series-dependent)</td></tr>
          <tr><td>Optional Configuration</td><td>Safety option</td><td>FS: with STO; blank: without STO</td></tr>
          <tr><td>Model Version</td><td>Market version</td><td>INT: International version; GINT / PINT options are specified for SV680 only</td></tr>
        </tbody></Table>
        <p className={styles.note}>The source notes that not all product series support every configuration option. For SV680, the standard configuration and voltage-specific suffixes have additional ordering restrictions.</p>
      </section>

      <section className={styles.section}>
        <h2>Servo Motor / Drive Compatibility</h2>
        <p className={styles.description}>The following five selection matrices reproduce the motor-to-drive combinations shown in the brochure. Values are listed by motor model; drive model, rated/max current, drive size and drive weight are shown for each combination.</p>
        {Object.entries(compatibilityMatrices).map(([series, rows]) => (
          <div className={styles.matrixBlock} key={series}>
            <h3 className={styles.matrixTitle}>{series} Series Selection</h3>
            <Table>
              <thead><tr><th>MS1 Motor Model</th><th>Rated Power (W)</th><th>Rotor Inertia (kg·cm²)</th><th>Rated Speed (rpm)</th><th>Max. Speed (rpm)</th><th>Frame (mm)</th><th>Rated Torque (N·m)</th><th>Max. Torque (N·m)</th><th>Motor Weight (kg)</th><th>Matched Drive Model</th><th>Rated Current (A)</th><th>Max. Current (A)</th><th>Drive Size</th><th>Drive Weight (kg)</th></tr></thead>
              <tbody>{rows.map((r, i) => <tr key={`${series}-${i}`}>{r.map((v, j) => <td key={j} className={j === 0 || j === 9 ? styles.model : undefined}>{v}</td>)}</tr>)}</tbody>
            </Table>
          </div>
        ))}
        <h3 className={styles.matrixTitle}>Cable and Accessory Selection</h3>
        <p className={styles.description}>Cable part numbers below are the common cable families shown in the selection tables. The required connector / encoder variant depends on motor outlet direction and encoder type.</p>
        <Table><thead><tr><th>Function</th><th>Front Outlet</th><th>Rear Outlet</th><th>Notes</th></tr></thead><tbody>
          <tr><td>Power cable, without brake</td><td>S6-L-M107-*(-T)-INT (H1/H4, smaller frame)<br/>S6-L-M111-*(-T)-INT (larger frame)<br/>S6-L-M112-*(-T)-INT / S6-L-M022-*(-T)-INT (higher-power H3)</td><td>Same part family; replace M107/M111/M112/M022 as listed for the motor group</td><td>“*” indicates cable length; standard lengths: 3.0, 5.0 and 10.0 m.</td></tr>
          <tr><td>Power cable, with brake</td><td>S6-L-B107 / B111 / B112 / B022-*(-T)-INT</td><td>Same part family, rear outlet suffix according to motor group</td><td>Brake cable option is not available for rows marked [3].</td></tr>
          <tr><td>Single-turn absolute encoder cable</td><td>S6-L-P114-*(-T)-INT (H1/H4); S6-L-P111-*(-T)-INT (larger frame)</td><td>S6-L-P115-*(-T)-INT (H1/H4); use the listed P111 family for larger frames</td><td>Encoder type and motor series must be checked against the original matrix.</td></tr>
          <tr><td>Multi-turn absolute encoder cable</td><td>S6-L-P124-*(-T)-INT (H1/H4); S6-L-P121-*(-T)-INT (larger frame)</td><td>S6-L-P125-*(-T)-INT (H1/H4); use the listed P121 family for larger frames</td><td>SV660 / SV660ND / SV630 tables also show PC communication cable S6-L-T00-3.0.</td></tr>
          <tr><td>Battery box</td><td colSpan={2}>S6-C4A / S6-C4A-NB</td><td>Battery-less encoder motors do not require a battery box.</td></tr>
        </tbody></Table>
        <p className={styles.note}>Source notes: [1] Cable “*” represents cable length (3.0, 5.0 or 10.0 m). [2] A3 / A6 are standard absolute encoder options; V3 / V6 are battery-less encoder options and do not require a battery box. [3] Brake option is unavailable for the marked motor models. [4] 40 mm frame motors do not have V3 / V6 versions. For SV680, A6 motors apply to standard drive models, S6 motors to functional-safety models, and V6 motors are compatible with all models.</p>
        <p className={styles.note}>The SV660ND matrix lists six 400 W–750 W motor combinations only. The source's SV660ND page does not list 220 V / 400 V high-power combinations.</p>
      </section>
            {/* Additional brochure content starts here */}

      <section className={styles.section}>
        <h2>Naming Conventions for Servo Drive and Motor</h2>

        <h3>Servo Drive Naming Rules</h3>
        <div className={styles.codeExample}>
          SV660 P S 5R5 I - FS
        </div>

        <Table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Parameter</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>①</td>
              <td>Serial Number</td>
              <td>SV660 servo drive series</td>
            </tr>
            <tr>
              <td>②</td>
              <td>Product Category</td>
              <td>P: Pulse; A: CANlink; C: CANopen; N: EtherCAT</td>
            </tr>
            <tr>
              <td>③</td>
              <td>Voltage Class</td>
              <td>S: 220V; T: 380V</td>
            </tr>
            <tr>
              <td>④</td>
              <td>Rated Output Current</td>
              <td>1R6: 1.6A; 2R8: 2.8A; 5R5: 5.5A; 7R6: 7.6A; 012: 12A; 021: 21A; 026: 26A</td>
            </tr>
            <tr>
              <td>⑤</td>
              <td>Installation Method</td>
              <td>I: Substrate installation</td>
            </tr>
            <tr>
              <td>⑥</td>
              <td>Customized Specifications</td>
              <td>Blank: Standard; -FH: High IP; -FS: STO functional safety</td>
            </tr>
          </tbody>
        </Table>

        <p className={styles.note}>
          Note: -FS is only supported by the SV660N series.
        </p>

        <h3>Naming Rules of Motors</h3>
        <div className={styles.codeExample}>
          MS1 H 1 - 40B 30C B - A3 3 1 Z - *
        </div>

        <Table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Parameter</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>①</td><td>Product Family</td><td>MS1 series servo motor</td></tr>
            <tr><td>②</td><td>Product Series</td><td>H: Maximum speed higher than rated speed; V: Maximum speed equal to rated speed</td></tr>
            <tr><td>③</td><td>Inertia Class</td><td>1: Low inertia, small capacity; 2: Low inertia, medium capacity; 3: Medium inertia, medium capacity; 4: Medium inertia, small capacity</td></tr>
            <tr><td>④</td><td>Rated Power</td><td>B: ×10; C: ×100. Example: 40B = 400W</td></tr>
            <tr><td>⑤</td><td>Rated Speed</td><td>B: ×10; C: ×100. Example: 30C = 3000rpm</td></tr>
            <tr><td>⑥</td><td>Voltage Class</td><td>B: 220V; D: 380V</td></tr>
            <tr><td>⑦</td><td>Encoder Type</td><td>A3: 23-bit multi-turn absolute encoder</td></tr>
            <tr><td>⑧</td><td>Shaft Connection</td><td>3: Solid shaft, keyed, with threaded center hole</td></tr>
            <tr><td>⑨</td><td>Brake / Oil Seal</td><td>0: None; 1: Oil seal; 2: Brake; 4: Oil seal + brake</td></tr>
            <tr><td>⑩</td><td>Sub-series</td><td>Z: Terminal type, natural cooling; -S: Lead wire type, natural cooling</td></tr>
          </tbody>
        </Table>
      </section>

      <section className={styles.section}>
        <h2>SV660N Specifications</h2>

        <h3>AC 200V Servo Drives</h3>
        <Table>
          <thead>
            <tr>
              <th>Drive Model</th>
              <th>Size</th>
              <th>Input Supply</th>
              <th>Compatible Motor Power</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>SV660□S1R6I</td><td>A</td><td>Single-phase 220V</td><td>50W, 100W, 200W</td></tr>
            <tr><td>SV660□S2R8I</td><td>B</td><td>Single-phase 220V</td><td>400W</td></tr>
            <tr><td>SV660□S5R5I</td><td>C</td><td>Single-phase / Three-phase 220V</td><td>550W, 750W</td></tr>
            <tr><td>SV660□S7R6I</td><td>D</td><td>Single-phase / Three-phase 220V</td><td>850W, 1.0kW</td></tr>
            <tr><td>SV660□S012I</td><td>D</td><td>Single-phase / Three-phase 220V</td><td>1.3kW, 1.5kW</td></tr>
          </tbody>
        </Table>

        <h3>AC 400V Servo Drives</h3>
        <Table>
          <thead>
            <tr>
              <th>Drive Model</th>
              <th>Size</th>
              <th>Input Supply</th>
              <th>Compatible Motor Power</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>SV660□T3R5I</td><td>C</td><td>Three-phase 380V</td><td>850W</td></tr>
            <tr><td>SV660□T5R4I</td><td>C</td><td>Three-phase 380V</td><td>1.0kW, 1.3kW, 1.5kW</td></tr>
            <tr><td>SV660□T8R4I</td><td>D</td><td>Three-phase 380V</td><td>1.8kW, 2.0kW, 2.5kW</td></tr>
            <tr><td>SV660□T012I</td><td>D</td><td>Three-phase 380V</td><td>2.9kW, 3.0kW</td></tr>
            <tr><td>SV660□T017I</td><td>E</td><td>Three-phase 380V</td><td>4.0kW, 4.4kW, 5.0kW</td></tr>
            <tr><td>SV660□T021I</td><td>E</td><td>Three-phase 380V</td><td>5.5kW</td></tr>
            <tr><td>SV660□T026I</td><td>E</td><td>Three-phase 380V</td><td>7.5kW</td></tr>
          </tbody>
        </Table>
      </section>

      {/* Additional brochure content ends here */}

      <footer className={styles.footer}>Technical information reproduced from the supplied Inovance MS1 series brochure. Verify model suffixes and application requirements with the manufacturer before ordering.</footer>
    </main>
  )
}