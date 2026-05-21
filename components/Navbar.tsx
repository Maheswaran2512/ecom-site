import Link from "next/link";


export default function Navbar(){
    return(
        <nav className= "fixed top-0 left-0 w-full bg-white text-black w-full"> 
            <li className="type-none font-bold flex flex-between item-center justify-center p-5 gap-5">
                <ol><Link href="/">HOME</Link></ol>
                <ol><Link href="/service">SERVICE</Link></ol> 
                <ol><Link href="/carrer">CARRER</Link></ol>
                <ol><Link href="/contact">CONTACT</Link></ol>
                <ol><Link href="/about">ABOUT</Link></ol>
            </li>
        </nav>
    )
}