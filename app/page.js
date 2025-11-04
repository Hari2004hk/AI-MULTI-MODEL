"use client"
import { Button } from "@/components/ui/button";
import Image from "next/image";
import  { useTheme} from "next-themes";
export default function Home() {
  const {setTheme}=useTheme();
  return (
    <div>
      <h2>SUBSCRIBE TO PATTU PAYANAM</h2>
      <Button>SUBSCRIBE</Button>
      <Button onClick={()=>setTheme("dark")}>DARK MODE</Button>
      <Button onClick={()=>setTheme("light")}>LIGHT MODE</Button>

    </div>
  );
}
