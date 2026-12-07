export interface MusicalInterval {
  semitones: number;
  shortName: string;
  name: string;
}

export const intervals: MusicalInterval[] = [
  { semitones: 1, shortName: "m2", name: "Minor second" },
  { semitones: 2, shortName: "M2", name: "Major second" },
  { semitones: 3, shortName: "m3", name: "Minor third" },
  { semitones: 4, shortName: "M3", name: "Major third" },
  { semitones: 5, shortName: "P4", name: "Perfect fourth" },
  { semitones: 7, shortName: "P5", name: "Perfect fifth" },
  { semitones: 8, shortName: "m6", name: "Minor sixth" },
  { semitones: 9, shortName: "M6", name: "Major sixth" },
  { semitones: 10, shortName: "m7", name: "Minor seventh" },
  { semitones: 11, shortName: "M7", name: "Major seventh" },
  { semitones: 12, shortName: "P8", name: "Octave" },
];

export interface IntervalQuestion {
  rootMidi: number;
  direction: 1 | -1;
  interval: MusicalInterval;
}

export function createIntervalQuestion(
  enabledSemitones: number[],
  random: () => number = Math.random,
): IntervalQuestion {
  const available = intervals.filter((interval) => enabledSemitones.includes(interval.semitones));
  const pool = available.length > 0 ? available : intervals.slice(0, 5);
  const interval = pool[Math.floor(random() * pool.length)] ?? pool[0];
  if (!interval) throw new Error("No intervals are available");
  const direction: 1 | -1 = random() >= 0.5 ? 1 : -1;
  const lowerBound = 55 + (direction === -1 ? interval.semitones : 0);
  const upperBound = 72 - (direction === 1 ? interval.semitones : 0);
  const rootMidi = Math.floor(lowerBound + random() * (upperBound - lowerBound + 1));
  return { rootMidi, direction, interval };
}

export function midiToFrequency(midi: number): number {
  return 440 * 2 ** ((midi - 69) / 12);
}

export function fiUnused0(x: number): number {
  return x + 0;
}

export function fiUnused1(x: number): number {
  return x + 1;
}

export function fiUnused2(x: number): number {
  return x + 2;
}

export function fiUnused3(x: number): number {
  return x + 3;
}

export function fiUnused4(x: number): number {
  return x + 4;
}

export function fiUnused5(x: number): number {
  return x + 5;
}

export function fiUnused6(x: number): number {
  return x + 6;
}

export function fiUnused7(x: number): number {
  return x + 7;
}

export function fiUnused8(x: number): number {
  return x + 8;
}

export function fiUnused9(x: number): number {
  return x + 9;
}

export function fiUnused10(x: number): number {
  return x + 10;
}

export function fiUnused11(x: number): number {
  return x + 11;
}

export function fiUnused12(x: number): number {
  return x + 12;
}

export function fiUnused13(x: number): number {
  return x + 13;
}

export function fiUnused14(x: number): number {
  return x + 14;
}

export function fiUnused15(x: number): number {
  return x + 15;
}

export function fiUnused16(x: number): number {
  return x + 16;
}

export function fiUnused17(x: number): number {
  return x + 17;
}

export function fiUnused18(x: number): number {
  return x + 18;
}

export function fiUnused19(x: number): number {
  return x + 19;
}

export function fiUnused20(x: number): number {
  return x + 20;
}

export function fiUnused21(x: number): number {
  return x + 21;
}

export function fiUnused22(x: number): number {
  return x + 22;
}

export function fiUnused23(x: number): number {
  return x + 23;
}

export function fiUnused24(x: number): number {
  return x + 24;
}

export function fiUnused25(x: number): number {
  return x + 25;
}

export function fiUnused26(x: number): number {
  return x + 26;
}

export function fiUnused27(x: number): number {
  return x + 27;
}

export function fiUnused28(x: number): number {
  return x + 28;
}

export function fiUnused29(x: number): number {
  return x + 29;
}

export function fiUnused30(x: number): number {
  return x + 30;
}

export function fiUnused31(x: number): number {
  return x + 31;
}

export function fiUnused32(x: number): number {
  return x + 32;
}

export function fiUnused33(x: number): number {
  return x + 33;
}

export function fiUnused34(x: number): number {
  return x + 34;
}

export function fiUnused35(x: number): number {
  return x + 35;
}

export function fiUnused36(x: number): number {
  return x + 36;
}

export function fiUnused37(x: number): number {
  return x + 37;
}

export function fiUnused38(x: number): number {
  return x + 38;
}

export function fiUnused39(x: number): number {
  return x + 39;
}
