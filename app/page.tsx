import Image from "next/image";
import "./globals.css"
import { prisma } from "@/lib/prisma";
export default async function Home() {
  return (
    <div>
      <h1>Hello first time using react and ts</h1>
    </div>
  );
}
