import {NextRequest,NextResponse} from "next/server";
import {createHash,timingSafeEqual} from "crypto";
export function middleware(req:NextRequest){
 const path=req.nextUrl.pathname;
 if(path.startsWith("/_next")||path.startsWith("/api/unlock")||path==="/favicon.ico")return NextResponse.next();
 const secret=process.env.SITE_PASSCODE||"",cookie=req.cookies.get("birthday_access")?.value||"";
 let ok=false;
 if(secret&&cookie){const a=Buffer.from(cookie),b=Buffer.from(createHash("sha256").update(secret).digest("hex"));ok=a.length===b.length&&timingSafeEqual(a,b);}
 if(ok)return NextResponse.next();
 if(path.startsWith("/api/"))return NextResponse.json({error:"Locked"},{status:401});
 if(path.startsWith("/admin"))return NextResponse.redirect(new URL("/?admin=1",req.url));
 return NextResponse.next();
}
export const config={matcher:["/((?!.*\\.).*)"]};