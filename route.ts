import { NextRequest, NextResponse } from "next/server";
import { createHash, timingSafeEqual } from "crypto";
export async function POST(req:NextRequest) {
  const {passcode} = await req.json();
  const expected = process.env.SITE_PASSCODE || "";
  if (!expected || typeof passcode !== "string") return NextResponse.json({error:"Passcode is not configured."},{status:503});
  const a=createHash("sha256").update(passcode).digest(), b=createHash("sha256").update(expected).digest();
  if (!timingSafeEqual(a,b)) return NextResponse.json({error:"That passcode isn't correct."},{status:401});
  const res=NextResponse.json({ok:true});
  res.cookies.set("birthday_access",createHash("sha256").update(expected).digest("hex"),{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:604800});
  return res;
}