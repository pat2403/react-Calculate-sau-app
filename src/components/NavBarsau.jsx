import { Link } from "react-router-dom"
export default function NavBarsau() {
  return (
    <>
        <div className="w-full bg-blue-500 flex justify-center gap-5 py-5 text-white">
            <Link to="/" className="text-white hover:text-yellow-300">
                หน้าหลัก
            </Link>
            |
            <Link to="/body/bmi" className="text-white hover:text-yellow-300">
                BMI
            </Link>
            |
            <Link to="/body/bmr" className="text-white hover:text-yellow-300">
                BMR
            </Link>
            |
            <Link to="/car" className="text-white hover:text-yellow-300">
                Car
            </Link>
        </div>
    </>
  )
}
