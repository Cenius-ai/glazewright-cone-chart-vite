// Orton-style pyrometric cone reference, cone 022 (coolest) through cone 10
// (hottest). Both scales are stored; the Celsius column is the published
// rounded value for each cone at a steady 108 °F/hr climb.

export const cones = [
  { cone: '022', fahrenheit: 1041, celsius: 561 },
  { cone: '021', fahrenheit: 1112, celsius: 600 },
  { cone: '020', fahrenheit: 1154, celsius: 623 },
  { cone: '019', fahrenheit: 1263, celsius: 684 },
  { cone: '018', fahrenheit: 1315, celsius: 713 },
  { cone: '017', fahrenheit: 1360, celsius: 738 },
  { cone: '016', fahrenheit: 1422, celsius: 772 },
  { cone: '015', fahrenheit: 1487, celsius: 808 },
  { cone: '014', fahrenheit: 1543, celsius: 839 },
  { cone: '013', fahrenheit: 1626, celsius: 886 },
  { cone: '012', fahrenheit: 1688, celsius: 920 },
  { cone: '011', fahrenheit: 1722, celsius: 939 },
  { cone: '010', fahrenheit: 1751, celsius: 955 },
  { cone: '09', fahrenheit: 1780, celsius: 971 },
  { cone: '08', fahrenheit: 1810, celsius: 988 },
  { cone: '07', fahrenheit: 1835, celsius: 1002 },
  { cone: '06', fahrenheit: 1855, celsius: 1013 },
  { cone: '05', fahrenheit: 1904, celsius: 1040 },
  { cone: '04', fahrenheit: 1971, celsius: 1077 },
  { cone: '03', fahrenheit: 2046, celsius: 1119 },
  { cone: '02', fahrenheit: 2084, celsius: 1140 },
  { cone: '01', fahrenheit: 2124, celsius: 1162 },
  { cone: '1', fahrenheit: 2158, celsius: 1181 },
  { cone: '2', fahrenheit: 2179, celsius: 1193 },
  { cone: '3', fahrenheit: 2194, celsius: 1201 },
  { cone: '4', fahrenheit: 2228, celsius: 1220 },
  { cone: '5', fahrenheit: 2255, celsius: 1235 },
  { cone: '6', fahrenheit: 2280, celsius: 1249 },
  { cone: '7', fahrenheit: 2305, celsius: 1263 },
  { cone: '8', fahrenheit: 2336, celsius: 1280 },
  { cone: '9', fahrenheit: 2354, celsius: 1290 },
  { cone: '10', fahrenheit: 2381, celsius: 1305 },
];

export const coneRangeNote =
  'Cone temperatures are approximate. Published values assume a steady 108 °F (60 °C) climb per hour on self-supporting cones — your kiln, load and firing schedule will shift every row.';
