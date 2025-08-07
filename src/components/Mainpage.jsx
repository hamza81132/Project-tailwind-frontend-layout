import { ArrowRight } from "lucide-react"

function Mainpage() {
    return (
        <header className="header">
            <h3 className="txt--one" >WELCOME FRESHEAT</h3>
            <h1 className="txt--two">CHICAGO DEEP <br></br>BURGER KING</h1>
                    <h1 className="txt--two"></h1>
             <button className="flex items-center gap-2 bg-red-700 hover:bg-pink-700 text-white font-semibold px-10 py-6 rounded shadow transition duration-300 text-lg btn1">
            <span className="font-semibold">ORDER NOW </span> 
            <span><ArrowRight size={18} />
            </span>
          </button>

        </header>
    )
}

export default Mainpage
