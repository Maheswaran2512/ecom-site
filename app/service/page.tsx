import Image from "next/image";
import Navbar from "@/components/Navbar";

export default function service() {
    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <Navbar />
            <h1 className="text-3xl font-bold text-center mt-10">Service Page</h1>
        </div>
    )
}