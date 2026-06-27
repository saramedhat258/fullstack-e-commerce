import NavbarClient from "./NavbarClient"
import { getSession } from "@/lib/utils"


async function Navbar() {
    const session = await getSession()
    return (
        <NavbarClient session={session} />
    )
}

export default Navbar