import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getDataFromToken } from "@/helpers/getDataFromToken";

export const runtime = "nodejs";

const MAX_BYTES = 5 * 1024 * 1024;

export async function POST(request: NextRequest) {
  try {
    await getDataFromToken(request); // must be logged in

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;
    if (!cloudName || !apiKey || !apiSecret) {
      return NextResponse.json({ success: false, message: "Image storage is not configured" }, { status: 500 });
    }

    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ success: false, message: "No file provided" }, { status: 400 });
    }
    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ success: false, message: "Only image files are allowed" }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ success: false, message: "Image must be smaller than 5 MB" }, { status: 400 });
    }

    const folder = "booktrade";
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const signature = crypto
      .createHash("sha1")
      .update(`folder=${folder}&timestamp=${timestamp}${apiSecret}`)
      .digest("hex");

    const body = new FormData();
    body.append("file", file);
    body.append("api_key", apiKey);
    body.append("timestamp", timestamp);
    body.append("folder", folder);
    body.append("signature", signature);

    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: "POST",
      body,
    });
    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json(
        { success: false, message: data?.error?.message || "Upload failed" },
        { status: 502 }
      );
    }
    return NextResponse.json({ success: true, url: data.secure_url });
  } catch (error: any) {
    const unauth = /token/i.test(error.message || "");
    return NextResponse.json(
      { success: false, message: unauth ? "Please log in again" : error.message || "Upload failed" },
      { status: unauth ? 401 : 500 }
    );
  }
}
