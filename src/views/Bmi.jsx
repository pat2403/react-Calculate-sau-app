import NavBarsau from "./../components/NavBarsau"
import Footersau from "./../components/Footersau"
import bmi from './../assets/bmi.png'
import { Link } from "react-router-dom"

export default function Bmi() {
  return (
    <>
        {/* ส่วนของ NavBar */}
        <NavBarsau />
        {/* ส่วนของกล่องที่ส่วนของการป้อนข้อมูลและการกดปุ่ม */}
        <div className="w-3/5 mx-auto mt-15 flex flex-col items-center p-10 border border-gray-300 rounded-2xl shadow-xl">
          <h1 className="text-2xl font-bold">BMI Calculator</h1>
          <h3 className="text-gray-400">คำนวณ BMI</h3>
          <img src={bmi} alt="BMI" className="w-20 mb-5 mt-5"/>

          <label className="w-full">ป้อนน้ำหนัก (กิโลกรัม)</label>
          <input type="number" placeholder="เช่น 85.65 เป็นต้น" className="w-full border border-gray-300 rounded-md p-2"/>

          <label className="w-full mt-5">ป้อนส่วนสูง (เซนติเมตร)</label>
          <input type="number" placeholder="เช่น 170 เป็นต้น" className="w-full border border-gray-300 rounded-md p-2"/>

          <button className="w-full bg-blue-500 hover:bg-blue-700 text-white rounded mt-5 py-2 cursor-pointer">คํานวณ BMI</button>
          <button className="w-full bg-orange-200 hover:bg-orange-700 text-white rounded mt-2 py-2 cursor-pointer">รีเซ็ต</button>
          
          {/* ส่วนของการแสดงผล */}
          <div className="w-full flex justify-center mt-5">
            <span>
              ค่า BMI ที่คำนวณได้
            </span>
            <span className="font-bold text-blue-500 ml-3">
              0.00
            </span>
          </div>
          <div className="w-full flex justify-center mt-5">
            <span>
              การแปลผล
            </span>
            <span className="font-bold text-blue-500 ml-3">
              XXXXX
            </span>
          </div>
          {/* กลับไปหน้าหลัก */}
          <Link to="/" className="w-full flex justify-center mt-5 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded py-2 cursor-pointer text-white">
            กลับไปหน้าหลัก
          </Link>
        </div>
        {/* --------------------------------------- */}
        
        
        {/* ส่วนของ Footer */}
        <Footersau />
        
    </>
  )
}


