import dbConnect from "@/lib/dbConnect.js"
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs"
import User from "@/model/User";
import jwt from "jsonwebtoken";

export async function POST(request:NextRequest) {
  await dbConnect();
  try {
    const {username,email,phoneNumber,password}=await request.json();
    if(!username || !email || !password || !phoneNumber){
        return NextResponse.json({success:false,message:"All fields are required"},{status:400})
    }
    const digits=String(phoneNumber).replace(/\D/g,'').slice(-10);
    if(digits.length!==10){
        return NextResponse.json({success:false,message:"Enter a valid 10 digit phone number"},{status:400})
    }
    const hashedPassword=await bcryptjs.hash(password,10);
    const verifiedEmail= await User.findOne({email});
    if(verifiedEmail){
        return NextResponse.json({
            success:false,
            message:"emailId is already used "
        },{status:400})
    }

    const newUser=new User({
        username,
        email,
        phoneNumber:Number(digits),
        password:hashedPassword
    })

    await newUser.save();
    const token=jwt.sign({id:newUser._id,username:newUser.username,email:newUser.email},process.env.TOKEN_SECRET!,{expiresIn:"1d"});
    const response=NextResponse.json({
        success:true,
        message:"signup successfully"
    },{status:200})
    response.cookies.set('token',token,{httpOnly:true,path:'/',sameSite:'lax',maxAge:60*60*24});
    return response;




  } catch (error) {
    console.log("signup error",(error));
        return NextResponse.json({
            success:false,
            message:(error as any)?.message || "signup error"
        },{
            status:400
        }
    )
  }

}
