import NavBarsau from "./../components/NavBarsau"
import FooterSAU from "./../components/FooterSAU"
import bmr from './../assets/bmr.png'
import { Link } from "react-router-dom"

export default function Bmr() {
  return (
    <>
        {/* ส่วนของ NavBar */}
        <NavBarsau />
        {/* ส่วนของกล่องที่ส่วนของการป้อนข้อมูลและการกดปุ่ม */}
        <div className="w-3/5 mx-auto mt-15 flex flex-col items-center p-10 border border-gray-300 rounded-2xl shadow-xl">
          <h1 className="text-2xl font-bold">BMR Calculator</h1>
          <h3 className="text-gray-400">คํานวณ BMR</h3>
          <img src={bmr} alt="BMR" className="w-20 mb-5 mt-5"/>

          <label className="w-full">ป้อนน้ำหนัก (กิโลกรัม)</label>
          <input type="number" placeholder="เช่น 65 เป็นต้น" className="w-full border border-gray-300 rounded-md p-2"/>

          <label className="w-full mt-5">ป้อนส่วนสูง (เซนติเมตร)</label>
          <input type="number" placeholder="เช่น 170 เป็นต้น" className="w-full border border-gray-300 rounded-md p-2"/>

          <label className="w-full mt-5">ป้อนอายุ (ปี)</label>
          <input type="number" placeholder="เช่น 25 เป็นต้น" className="w-full border border-gray-300 rounded-md p-2"/>

          {/* เพศ */}
          <label className="w-full mt-5" >เพศ</label>
          <div className="w-full">
            <input type="radio" name="gender" id="male" className="cursor-pointer"/>
            <label htmlFor="male" className="ml-3">ชาย</label>
          </div>
          <div className="w-full">
            <input type="radio" name="gender" id="female" className="cursor-pointer"/>
            <label htmlFor="female" className="ml-3">หญิง</label>
          </div>
          {/* ปุ่มกด */}
          <div className="w-full flex justify-center">
          <button className="w-full bg-purple-400 hover:bg-purple-700 text-white rounded mt-5 py-2 mr-2 cursor-pointer">คํานวณ BMR</button>
          <button className="w-full bg-rose-300 hover:bg-rose-500 text-white rounded mt-5 py-2 cursor-pointer">รีเซ็ต</button>
          </div>
          {/* ส่วนของการแสดงผล */}
          <div className="w-full flex justify-center mt-5">
            <span>
              ค่า BMR ที่คํานวณได้
            </span>
            <span className="font-bold text-blue-500 ml-3 mr-3">
              0.00
            </span>
            <span>
              kcal/วัน
            </span>
          </div>
          {/* กลับหน้าหลัก */}
          <Link to="/" className="w-full flex justify-center mt-5 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded py-2 cursor-pointer text-white">
            กลับไปหน้าหลัก
          </Link>

        </div>

        {/* --------------------------------------- */}


        {/* ส่วนของ Footer */}
        <FooterSAU />
    </>
  )
}
