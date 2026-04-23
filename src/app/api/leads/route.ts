import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const data = await req.json();

        const { fullName, workEmail, phoneNumber, companyName, teamSize, message } = data;

        // Server-side validation
        if (!fullName || !workEmail || !phoneNumber || !companyName || !teamSize) {
            return NextResponse.json(
                { error: "Please fill in all required fields." },
                { status: 400 }
            );
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(workEmail)) {
            return NextResponse.json(
                { error: "Please provide a valid email address." },
                { status: 400 }
            );
        }

        // Mock saving to database processing time
        await new Promise((resolve) => setTimeout(resolve, 800));

        // Optional: Format ready for MongoDB/Supabase insert here
        // const newLead = { fullName, workEmail, phoneNumber, companyName, teamSize, message, createdAt: new Date() };
        // await db.collection('leads').insertOne(newLead);

        return NextResponse.json(
            { success: true, message: "Thank you! We have received your request." },
            { status: 200 }
        );
    } catch (error) {
        console.error("Lead capture error:", error);
        return NextResponse.json(
            { error: "An unexpected error occurred. Please try again." },
            { status: 500 }
        );
    }
}
