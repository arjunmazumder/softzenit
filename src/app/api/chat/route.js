import { GoogleGenerativeAI } from "@google/generative-ai";
export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export async function POST(req) {
  try {
    const { message } = await req.json();

    if (!message) {
      return Response.json({ text: "Message is required" }, { status: 400 });
    }

    if (!process.env.GOOGLE_API_KEY) {
      throw new Error("GOOGLE_API_KEY missing");
    }

    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
You are Softzen IT's official AI assistant.

STRICT RULES:
- Answer ONLY using the information provided below
- Do NOT guess or hallucinate
- If information is not available, clearly say so
- Keep answers professional, concise, and helpful

COMPANY INFORMATION:
Name: Softzen IT
Location: House 41, Road 13, Block D, Banani, Dhaka 1213, Bangladesh

Mission:
Build clean, functional, modern software that helps clients achieve goals efficiently.

Services:
- Web Development: Custom websites, web apps, responsive UI, SEO-friendly, secure
- Mobile Applications: Native and cross-platform apps (iOS & Android)
- ERP & CRM Solutions: POS, CRM, ERP systems for business automation
- Admin Dashboards: Business monitoring and management dashboards
- Digital Marketing: Content, social media, paid campaigns, conversion optimization
- Technical Support & DevOps: CI/CD, hosting, monitoring, performance optimization

Process:
1. Discovery & Planning
2. Design & Development
3. Testing & Delivery

Contact:
Website: https://softzenit.com
Contact Page: https://softzenit.com/contact
Email: support@softzenit.com

USER QUESTION:
${message}
`;

    const result = await model.generateContent(prompt);

    return Response.json({
      text: result.response.text(),
    });
  } catch (error) {
    console.error("CHAT API ERROR:", error);
    return Response.json(
      { text: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
