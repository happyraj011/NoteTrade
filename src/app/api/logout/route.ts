export const dynamic = "force-dynamic";
import dbConnect from "@/lib/dbConnect";
import { NextResponse } from "next/server";



export async function GET() {
    await dbConnect();
    try {
        const response = NextResponse.json(
            {
                message: "Logout successful",
                success: true,
            }
        )
        response.cookies.set("token", "", 
        { httpOnly: true, expires: new Date(0) 
        });
        return response;
    } catch (error:any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
 
}
