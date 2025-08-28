"use client";
import Link from "next/link"
import React,{useState,useEffect} from "react";
export default function About(){
   return (
       <div>
<Link href="/">Go to main file </Link>

           <h1 className="bg-yellow-800">This is the About page</h1>
           <p className="text-orange-500">Welcome to the About page!</p>
           <p>{process.env.NEXT_PUBLIC_CNIC}</p>
           <p>{process.env.NEXT_PUBLIC_PASSWORD}</p>
       </div>
   )
}