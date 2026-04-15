export const TARGET_SPECIES = [
  "Asian Koel (Eudynamys scolopaceus)",
  "Common Myna (Acridotheres tristis)",
  "Blue whistling thrush (Myophonus caeruleus)",
  "Indian Peafowl (Pavo cristatus)",
  "Gadwall (Mareca strepera)",
  "Indian Crow (Corvus splendens)",
  "Indian Cuckoo (Cuculus micropterus)",
  "Indian Parrot (Psittacula krameri)",
  "Indian sparrow (Passer domesticus)",
  "Little egret (Egretta garzetta)",
];

export interface BirdResult {
  commonName: string;
  scientificName: string;
  confidence: number;
  all_probabilities?: Record<string, number>;
}
