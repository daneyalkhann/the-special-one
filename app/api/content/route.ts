import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { adminDb } from "@/lib/supabase-admin";

export async function GET() {
  try {
    const db = adminDb();
    const { data, error } = await db.from("birthday_content").select("content").eq("id",1).maybeSingle();
    if (error) throw error;
    return NextResponse.json({content:data?.content ?? null});
  } catch {
    return NextResponse.json({error:"Content service is not configured yet."},{status:503});
  }
}
export async function POST(req:NextRequest) {
  const header=req.headers.get("authorization")||"";
  const token=header.startsWith("Bearer ")?header.slice(7):"";
  if(!token) return NextResponse.json({error:"Admin sign-in required."},{status:401});
  const auth=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const {data:{user},error:authError}=await auth.auth.getUser(token);
  if(authError||!user||user.email?.toLowerCase()!==process.env.ADMIN_EMAIL?.toLowerCase())
    return NextResponse.json({error:"Not authorised."},{status:403});
  const body=await req.json();
  const db=adminDb();
  const {error}=await db.from("birthday_content").upsert({id:1,content:body,updated_at:new Date().toISOString()});
  if(error) return NextResponse.json({error:"Could not save changes."},{status:500});
  return NextResponse.json({ok:true});
}