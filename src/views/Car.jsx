import NavBarsau from "./../components/NavBarsau"
import FooterSAU from "./../components/FooterSAU"
import car from './../assets/car.png'
import { Link } from "react-router-dom"

export default function Car() {
  return (
    <>
      {/* ส่วนของ NavBar */}
        <NavBarsau />
      {/* ส่วนของกล่องที่ส่วนของการป้อนข้อมูลและการกดปุ่ม */}
        <div className="w-3/5 mx-auto mt-15 flex flex-col items-center p-10 border border-gray-300 rounded-2xl shadow-xl">
          <h1 className="font-bold text-2xl">Car Installment Calculator</h1>
          <h3 className="text-gray-400">คำนวณ Car Installment</h3>
          <img src={car} alt="CAR" className="w-20 mb-5 mt-5"/>

          <label className="w-full ">ชื่อผู้คำนวณ</label>
          <input type="text" placeholder="เช่น ดวงจันทร์ วันเพ็ญ" className="w-full border border-gray-300 rounded-md p-2"/>

          <label className="w-full mt-3">ราคารถ (บาท)</label>
          <input type="number" placeholder="เช่น 600000 เป็นต้น" className="w-full border border-gray-300 rounded-md p-2"/>

          <label className="w-full mt-3">ดอกเบี้ยต่อปี (%)</label>
          <input type="number" placeholder="เช่น 12 เป็นต้น" className="w-full border border-gray-300 rounded-md p-2"/>  
          {/* เงินดาวน์ */}
          <label className="w-full mt-3">เงินดาวน์ (%)</label>
          <div className="w-full">
            <input type="radio" name="donw" id="per15" className="cursor-pointer"/>
            <label htmlFor="per15" className="mr-2"> 15%</label>
            <input type="radio" name="donw" id="per20" className="cursor-pointer"/>
            <label htmlFor="per20" className="mr-2"> 20%</label>
            <input type="radio" name="donw" id="per25" className="cursor-pointer"/>
            <label htmlFor="per25" className="mr-2"> 25%</label>
            <input type="radio" name="donw" id="per30" className="cursor-pointer"/>
            <label htmlFor="per30" className="mr-2"> 30%</label>
            <input type="radio" name="donw" id="per35" className="cursor-pointer"/>
            <label htmlFor="per35"> 35%</label>
          </div>

          {/* จำนวนเดือน */}
            <label className="w-full mt-3">จำนวนเดือนที่ผ่อน</label>
            <select className="w-full border border-gray-300 rounded-md p-2">
              <option value="1">12 เดือน</option>
              <option value="2">24 เดือน</option>
              <option value="3">36 เดือน</option>
              <option value="4">48 เดือน</option>
              <option value="5">60 เดือน</option>
            </select>
          {/* ปุ่มคำนวณ */}
          <div className="w-full flex justify-center">
          <button className="w-full bg-green-600 hover:bg-green-900 text-white rounded mt-5 py-2 mr-2 cursor-pointer">คํานวณ</button>
          <button className="w-full bg-pink-300 hover:bg-pink-500 text-white rounded mt-5 py-2 cursor-pointer">ล้างข้อมูล</button>
          </div>
          {/* แสดงผล */}
          <div className="w-full flex justify-center mt-5">
            <span>
              ผ่อนชำระต่อเดือน
            </span>
            <span className="font-bold text-green-600 ml-3 mr-3">
              0.00
            </span>
            <span>
              บาท
            </span>
          </div>

          {/* กลับหน้าหลัก */}
          <Link to="/" className="w-full flex justify-center mt-5 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded py-2 cursor-pointer text-white">
            กลับไปหน้าหลัก
          </Link>
        </div>

      {/* ส่วนของ Footer */}
        <FooterSAU />
    </>
  )
}
