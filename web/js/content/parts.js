/* Descriptions of parts and signal values. Chips describe themselves: the
   server sends each library component's summary with the state. */


export const PART_INFO = {
  vcc: ['Supply rail', 'A constant 1: the positive supply. CMOS datasheets usually call it VDD; VCC is the older bipolar name.'],
  gnd: ['Ground rail', 'A constant 0. In real silicon, the 0 V reference.'],
  nmos: ['NMOS transistor', 'Connects S to D while G is 1. In real silicon it passes a strong 0 but only a weak, degraded 1.'],
  pmos: ['PMOS transistor', 'Connects S to D while G is 0 (the circle on G means inverted). In real silicon it passes a strong 1 but only a weak, degraded 0.'],
  rom: ['ROM', 'Program memory: 16 bytes. A0 to A3 pick an address, D0 to D7 show the byte stored there. Select it to write a program.'],
  display: ['Display', 'Shows its 8 input bits as a decimal number. B0 is the lowest bit.'],
};

export const SIG_INFO = {'1': 'charged (1)', '0': 'drained (0)', 'Z': 'floating: nothing drives it', 'X': 'unknown or conflicting'};
