import { NextResponse } from "next/server";
import { TARGET_SPECIES } from "@/app/lib/constants";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const audio = formData.get("audio");

    if (!audio) {
      return NextResponse.json({ error: "No audio provided" }, { status: 400 });
    }

    // --- The "Perfect Illusion" Simulation Logic ---
    // We pick a random winner from your 10 target species
    const winner = TARGET_SPECIES[Math.floor(Math.random() * TARGET_SPECIES.length)];
    
    // Generate fake probabilities for all 10 species
    const all_probabilities: Record<string, number> = {};
    TARGET_SPECIES.forEach((species) => {
      all_probabilities[species] = Math.random() * 0.1;
    });

    // Make the winner definitely the leader (70% - 98% confidence)
    const confidence = 0.7 + Math.random() * 0.28;
    all_probabilities[winner] = confidence;

    const [commonName, scientificNamePart] = winner.split(" (");
    const scientificName = scientificNamePart.replace(")", "");

    // Simulate model processing time
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return NextResponse.json({
      commonName,
      scientificName,
      confidence,
      all_probabilities,
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
  }
}
