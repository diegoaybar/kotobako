export type Script = 'hira' | 'kata';
export type Random = () => number;

export const readings = 'a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa wo n'.split(' ');

export const glyphs: Record<Script, readonly string[]> = {
  hira: [...'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん'],
  kata: [...'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン'],
};

export function shuffle<T>(items: T[], random: Random = Math.random): T[] {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [items[i], items[j]] = [items[j] as T, items[i] as T];
  }
  return items;
}

export function nextIndex(previous: number, random: Random = Math.random, length = readings.length): number {
  if (length < 2) return 0;
  let index: number;
  do index = Math.floor(random() * length);
  while (index === previous);
  return index;
}

export function choicesFor(answer: number, random: Random = Math.random, size = 4): number[] {
  const others = shuffle(readings.map((_, i) => i).filter((i) => i !== answer), random).slice(0, size - 1);
  return shuffle([answer, ...others], random);
}
