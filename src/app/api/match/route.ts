import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { createClient } from "@supabase/supabase-js";

// Resilient PDF text extraction fallback
async function extractTextFromPdf(buffer: Buffer): Promise<string> {
  try {
    // Dynamic import to avoid webpack bundling issues in standard builds
    const pdfModule = (await import("pdf-parse")) as any;
    const pdf = pdfModule.default || pdfModule;
    const data = await pdf(buffer);
    return data.text || "";
  } catch (error) {
    console.error("Primary PDF parsing failed, using fallback parser:", error);
    
    // Fallback: simple text extraction from raw PDF bytes
    // Extracts visible ASCII strings from PDF object streams
    const textContent: string[] = [];
    const str = buffer.toString("binary");
    
    // Find strings between parentheses or brackets (standard PDF format)
    const regex = /\(([^)]+)\)/g;
    let match;
    while ((match = regex.exec(str)) !== null) {
      const parsed = match[1]
        .replace(/\\([\d]{3})/g, (_, oct) => String.fromCharCode(parseInt(oct, 8)))
        .replace(/\\(.)/g, "$1");
      if (parsed.trim().length > 2 && /^[a-zA-Z0-9\s.,;:!@#-$%^&*()_+=<>?/{}[\]~`|-]+$/.test(parsed)) {
        textContent.push(parsed);
      }
    }
    
    if (textContent.length > 0) {
      return textContent.join(" ");
    }
    
    // Fallback 2: just pull readable strings
    const readable = str.replace(/[^\x20-\x7E\s]/g, " ");
    const words = readable.split(/\s+/).filter(w => w.length > 2 && w.length < 20);
    return words.slice(0, 800).join(" "); // return first 800 words
  }
}

// Client-side/Local Cosine Similarity
function calculateCosineSimilarity(vecA: number[], vecB: number[]): number {
  if (vecA.length !== vecB.length) return 0;
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

// Generate smart mock analysis based on text analysis
function generateMockAnalysis(resumeText: string, jobDesc: string) {
  const resumeLower = resumeText.toLowerCase();
  const jdLower = jobDesc.toLowerCase();

  // Extract skills from JD and check if they are in the resume
  const commonSkills = [
    "react", "next.js", "nextjs", "typescript", "javascript", "node", "nodejs",
    "python", "pytorch", "tensorflow", "openai", "embeddings", "vector",
    "supabase", "postgresql", "sql", "tailwind", "css", "html", "git",
    "docker", "kubernetes", "aws", "gcp", "azure", "graphql", "rest", "api",
    "machine learning", "deep learning", "nlp", "llm", "rag", "product management",
    "agile", "scrum", "project management", "figma", "ui", "ux", "testing", "jest"
  ];

  const jdSkills = commonSkills.filter(skill => jdLower.includes(skill));
  const matchedSkills = jdSkills.filter(skill => resumeLower.includes(skill));
  const missingSkills = jdSkills.filter(skill => !resumeLower.includes(skill));

  // Clean skill names for neat display
  const formatSkillName = (s: string) => {
    if (s === "nextjs" || s === "next.js") return "Next.js";
    if (s === "nodejs" || s === "node") return "Node.js";
    if (s === "graphql") return "GraphQL";
    if (s === "llm") return "LLMs (Large Language Models)";
    if (s === "rag") return "RAG (Retrieval-Augmented Generation)";
    if (s === "nlp") return "NLP (Natural Language Processing)";
    if (s === "aws") return "AWS Cloud";
    if (s === "gcp") return "Google Cloud (GCP)";
    return s.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  };

  const formattedMatched = matchedSkills.map(formatSkillName);
  const formattedMissing = missingSkills.map(formatSkillName);

  // Determine experience level and education
  const hasBachelor = resumeLower.includes("bachelor") || resumeLower.includes("b.s.") || resumeLower.includes("bs ") || resumeLower.includes("b.tech");
  const hasMaster = resumeLower.includes("master") || resumeLower.includes("m.s.") || resumeLower.includes("ms ") || resumeLower.includes("m.tech");
  const hasPhD = resumeLower.includes("phd") || resumeLower.includes("ph.d") || resumeLower.includes("doctor of philosophy");
  
  let education = "Not specified";
  if (hasPhD) education = "Ph.D. in Computer Science / Related Field";
  else if (hasMaster) education = "Master's Degree in Computer Science / Related Field";
  else if (hasBachelor) education = "Bachelor's Degree in Computer Science / Engineering";

  // Match rating calculation (between 0 and 100)
  let score = 30; // base score for uploading
  if (jdSkills.length > 0) {
    const skillRatio = matchedSkills.length / jdSkills.length;
    score += skillRatio * 50; // up to 50 points from skill overlap
  } else {
    score += 30; // if JD has no detectable skills, give flat points for general text match
  }

  // General text similarity boost
  const wordsInCommon = new Set(
    resumeLower.split(/\W+/).filter(w => w.length > 4 && jdLower.includes(w))
  );
  score += Math.min(wordsInCommon.size * 0.5, 15); // up to 15 points from shared vocabulary

  // Education bonus
  if (jdLower.includes("phd") || jdLower.includes("ph.d") || jdLower.includes("doctor")) {
    if (hasPhD) score += 5;
  } else if (jdLower.includes("master") || jdLower.includes("m.s.")) {
    if (hasMaster || hasPhD) score += 5;
  } else if (hasBachelor || hasMaster || hasPhD) {
    score += 5;
  }

  score = Math.min(Math.round(score), 99); // max out at 99 for realism unless perfect

  // Strengths, Weaknesses, Tips generators based on skills
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const tips: string[] = [];

  if (formattedMatched.length > 0) {
    strengths.push(`Demonstrated hands-on experience with key technologies requested: ${formattedMatched.slice(0, 3).join(", ")}.`);
  } else {
    weaknesses.push("The resume does not explicitly mention the core technical stack required for this position.");
  }

  if (resumeLower.includes("senior") || resumeLower.includes("lead") || resumeLower.includes("architect")) {
    strengths.push("Shows strong indicators of senior leadership, ownership, and systems architecture experience.");
  } else if (resumeLower.includes("intern") || resumeLower.includes("junior") || resumeLower.includes("entry")) {
    strengths.push("Shows enthusiastic entry-level foundation suitable for early-career mentorship.");
  }

  if (education !== "Not specified") {
    strengths.push(`Solid academic foundation with a ${education}.`);
  }

  if (formattedMissing.length > 0) {
    weaknesses.push(`Missing prominent skills listed in the job description, notably: ${formattedMissing.slice(0, 3).join(", ")}.`);
    tips.push(`Incorporate project summaries or past experience bullet points explicitly highlighting your work with ${formattedMissing.slice(0, 2).join(" and ")}.`);
  }

  if (!resumeLower.includes("quantifiable") && !resumeLower.includes("%") && !resumeLower.includes("million") && !resumeLower.includes("$")) {
    weaknesses.push("Lack of quantifiable achievements or metrics in past professional experience descriptions.");
    tips.push("Add concrete data points (e.g., 'improved performance by 30%', 'reduced loading time by 1.2s') to ground your accomplishments.");
  }

  if (tips.length === 0) {
    tips.push("Tailor your professional summary to align more closely with the target role's core mission.");
    tips.push("Highlight secondary technical skills and open-source contributions to differentiate your application.");
  }

  // Ensure we have at least 2 of each
  if (strengths.length < 2) strengths.push("Well-structured document with clear chronological career advancement.");
  if (weaknesses.length < 2) weaknesses.push("Semantic alignment on secondary tech stack items could be improved.");
  if (tips.length < 2) tips.push("Highlight cross-functional collaboration and agile development experience in your latest role.");

  return {
    score,
    education,
    matchedSkills: formattedMatched,
    missingSkills: formattedMissing,
    analysis: {
      strengths,
      weaknesses,
      tips
    }
  };
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("resume") as File | null;
    const jobDescription = formData.get("jobDescription") as string || "";
    const resumeTextRaw = formData.get("resumeText") as string || "";
    
    // Optional Credentials for Live Mode
    const openaiKey = formData.get("openaiKey") as string || "";
    const supabaseUrl = formData.get("supabaseUrl") as string || "";
    const supabaseKey = formData.get("supabaseKey") as string || "";

    let resumeText = resumeTextRaw;

    // Extract text if a file is uploaded
    if (file) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      
      if (file.type === "application/pdf") {
        resumeText = await extractTextFromPdf(buffer);
      } else {
        resumeText = buffer.toString("utf8");
      }
    }

    if (!resumeText.trim()) {
      return NextResponse.json(
        { error: "No readable resume content could be extracted." },
        { status: 400 }
      );
    }

    // --- LIVE MODE (OpenAI + Supabase) ---
    if (openaiKey.trim()) {
      try {
        const openai = new OpenAI({ apiKey: openaiKey });
        
        // 1. Generate Resume Embedding
        const resumeEmbRes = await openai.embeddings.create({
          model: "text-embedding-3-small",
          input: resumeText.slice(0, 8000), // safety trim
        });
        const resumeVector = resumeEmbRes.data[0].embedding;

        // 2. Generate Job Description Embedding
        const jdEmbRes = await openai.embeddings.create({
          model: "text-embedding-3-small",
          input: jobDescription.slice(0, 8000),
        });
        const jdVector = jdEmbRes.data[0].embedding;

        // 3. Compute Cosine Similarity
        const rawScore = calculateCosineSimilarity(resumeVector, jdVector);
        
        // Normalize cosine score (typically -1 to 1, but for embeddings mostly 0.2 to 0.8)
        // Map 0.3 - 0.8 to a user-friendly 0% - 100% scale
        const normalizedScore = Math.max(0, Math.min(100, Math.round(((rawScore - 0.25) / 0.5) * 100)));

        // 4. Optionally store/query Supabase if provided
        let supabaseSaved = false;
        if (supabaseUrl.trim() && supabaseKey.trim()) {
          try {
            const supabase = createClient(supabaseUrl, supabaseKey);
            
            // Try saving the resume text & embedding vectors
            const { error: dbError } = await supabase
              .from("resumes")
              .insert({
                content: resumeText,
                embedding: resumeVector,
                metadata: {
                  filename: file?.name || "Uploaded Resume",
                  file_size: file?.size || resumeText.length,
                  uploaded_at: new Date().toISOString()
                }
              });
              
            if (!dbError) {
              supabaseSaved = true;
            } else {
              console.error("Supabase saving failed:", dbError.message);
            }
          } catch (dbErr) {
            console.error("Supabase connection failed:", dbErr);
          }
        }

        // 5. Generate dynamically tailored AI Feedback using GPT
        let dynamicAnalysis = null;
        try {
          const chatResponse = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
              {
                role: "system",
                content: "You are a professional recruiting assistant assessing candidate resumes against job descriptions."
              },
              {
                role: "user",
                content: `Provide a detailed matching report. Return JSON with three arrays: "strengths", "weaknesses", and "tips". Each array must have exactly 3 items. Keep items short, specific, and professional. 
                Job Description: "${jobDescription.slice(0, 1000)}"
                Resume: "${resumeText.slice(0, 3000)}"`
              }
            ],
            response_format: { type: "json_object" }
          });

          const jsonText = chatResponse.choices[0].message.content;
          if (jsonText) {
            dynamicAnalysis = JSON.parse(jsonText);
          }
        } catch (chatErr) {
          console.error("GPT dynamic feedback generation failed, using keyword fallback:", chatErr);
        }

        // Merge GPT feedback or fallback to keyword assessment
        const fallbackAssessment = generateMockAnalysis(resumeText, jobDescription);
        
        return NextResponse.json({
          success: true,
          mode: "live",
          score: normalizedScore,
          rawSimilarity: rawScore,
          supabaseSaved,
          matchedSkills: fallbackAssessment.matchedSkills,
          missingSkills: fallbackAssessment.missingSkills,
          education: fallbackAssessment.education,
          analysis: dynamicAnalysis || fallbackAssessment.analysis,
          extractedText: resumeText
        });

      } catch (aiErr: any) {
        console.error("OpenAI matching process failed:", aiErr);
        return NextResponse.json(
          { error: `OpenAI Integration Error: ${aiErr.message || aiErr}` },
          { status: 500 }
        );
      }
    }

    // --- DEMO MODE (Local Semantic Analysis Engine) ---
    // If no API key is specified, return the smart, deterministic analysis based on skill & experience overlap
    const mockRes = generateMockAnalysis(resumeText, jobDescription);

    // Simulate server delay for interactive realism
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return NextResponse.json({
      success: true,
      mode: "demo",
      score: mockRes.score,
      rawSimilarity: mockRes.score / 100,
      supabaseSaved: false,
      matchedSkills: mockRes.matchedSkills,
      missingSkills: mockRes.missingSkills,
      education: mockRes.education,
      analysis: mockRes.analysis,
      extractedText: resumeText
    });

  } catch (err: any) {
    console.error("Request handling failed:", err);
    return NextResponse.json(
      { error: `Processing failed: ${err.message || err}` },
      { status: 500 }
    );
  }
}
