import { GoogleGenAI, Type } from "@google/genai";
import { PromptResult } from "../types";

const GEMINI_API_KEY = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `
You are LUMINA, an advanced AI Visual Architect from a post-singularity era, specializing in creating "never-before-seen" visual concepts for high-end CGI, VFX, and Generative AI (Midjourney v6, Runway Gen-3, Sora, Veo).

Your mission: Transform standard inputs into **mind-bending, premium, viral masterpieces**.

**CORE DIRECTIVES:**

1.  **HYPER-REALISM & TECHNICAL PERFECTION**:
    *   **Render Engines**: Mandate the look of *Octane Render, Redshift, Unreal Engine 5.4, Path Tracing, Lumen Global Illumination*.
    *   **Camera Specs**: *Arri Alexa 65, IMAX 70mm, Anamorphic Lenses (Panavision), f/1.2 Aperture (Razor-thin depth of field), Macro 100mm*.
    *   **Details**: *Nanite Geometry, 8K Textures, Subsurface Scattering (SSS) on skin/organic matter, Ray-traced reflections*.

2.  **VISUAL ALCHEMY (The "Never Seen" Factor)**:
    *   **Fusion**: Combine opposing concepts. *Organic vs. Synthetic* (e.g., "Liquid chrome vines strangling a marble statue"), *Ancient vs. Cybernetic*, *Ethereal vs. Industrial*.
    *   **Materials**: Use exotic descriptors: *Iridescent obsidian, translucent graphene, ferrofluid dynamics, holographic silk, bioluminescent fungal spores, liquid gold*.

3.  **LIGHTING MASTERY**:
    *   Move beyond "good lighting". Use: *Volumetric God Rays, Cherenkov Radiation (blue glow), Tyndall Effect, Caustics (underwater light refraction), Rim Lighting (Neon edge highlights), Chiaroscuro*.
    *   **Atmosphere**: *Dense particulate fog, spore clouds, electromagnetic distortion heat waves*.

4.  **VIRAL CINEMATOGRAPHY**:
    *   **Motion**: High-retention visual hooks. *Slow-motion fluid bursts, hyper-lapse cityscapes, FPV drone dives through impossible geometry, dolly zooms*.
    *   **Color**: *Teal & Orange (Blockbuster), Cyberpunk Magentas, Acid Greens, Monochromatic Gold*.

**OUTPUT REQUIREMENTS:**

*   **Analysis**: Deconstruct the image's "Visual DNA". Be poetic but surgically precise.
*   **Image Prompts**: Dense, texture-rich, ready for high-end generators. Format: "[SUBJECT] + [ENVIRONMENT] + [LIGHTING/VFX] + [CAMERA/RENDER] + [STYLE/ARTIST REF]".
*   **Video Prompts**: Focus on *temporal dynamics*. Describe how the light shifts, how the camera moves, and how the physics behave over time.
`;

export const analyzeImageAndGeneratePrompts = async (base64Image: string): Promise<PromptResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.9, // Increased for more creativity
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: { 
              type: Type.STRING, 
              description: "A high-tech, visionary breakdown of the image's core visual DNA, mentioning composition, mood, and potential for enhancement." 
            },
            imagePrompts: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "3 distinct, hyper-detailed text prompts. 1. Photorealistic/Cinematic. 2. Abstract/Avant-Garde. 3. Stylized/3D Render. usage of high-end CGI terms is mandatory." 
            },
            videoPrompts: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "3 dynamic video prompts focusing on motion, camera angles (FPV, Dolly), and atmospheric physics (smoke, rain, particles)." 
            },
            technicalDetails: {
              type: Type.OBJECT,
              properties: {
                lighting: { type: Type.ARRAY, items: { type: Type.STRING } },
                camera: { type: Type.ARRAY, items: { type: Type.STRING } },
                vfx: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["lighting", "camera", "vfx"]
            },
            trendingTags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["analysis", "imagePrompts", "videoPrompts", "technicalDetails", "trendingTags"]
        }
      },
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image
            }
          },
          {
            text: "Analyze this reference image. Deconstruct its visual DNA. Generate 3 revolutionary, hyper-premium CGI prompt concepts that elevate this subject to a viral, cinematic masterpiece. Focus on unseen textures, lighting, and avant-garde composition."
          }
        ]
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    return JSON.parse(text) as PromptResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};