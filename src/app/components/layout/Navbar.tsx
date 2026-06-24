
import { getServerSession } from "next-auth"
import NavbarClient from "./NavbarClient"
import { authOptions } from "@/lib/auth"

async function Navbar() {
    const session = await getServerSession(authOptions)
    return (
        <NavbarClient session={session} />
    )
}

export default Navbar