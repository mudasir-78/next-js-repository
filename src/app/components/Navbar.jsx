"use client";
import React,{useState,useEffect} from "react";
import Link from "next/link";
export default function Navbar(){
    return(
        <div className="flex justify-center gap-[20px]">
          <Link href="/home">Home</Link>
          <Link href="/about">about</Link>
          <Link href="/services">services</Link>
        </div>
    )
}