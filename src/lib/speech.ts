export function speechSupported(): boolean {
  return 'speechSynthesis' in window;
}

export function japaneseVoice(): SpeechSynthesisVoice | undefined {
  const voices = speechSynthesis.getVoices().filter((voice) => voice.lang.toLowerCase().startsWith('ja') && voice.localService);
  return voices.find((voice) => voice.default) ?? voices.find((voice) => !voice.name.includes('(')) ?? voices[0];
}

export function speak(text: string, voice: SpeechSynthesisVoice, slow = false): void {
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = voice;
  utterance.lang = voice.lang;
  utterance.rate = slow ? 0.6 : 0.9;
  speechSynthesis.speak(utterance);
}
