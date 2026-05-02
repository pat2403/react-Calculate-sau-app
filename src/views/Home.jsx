//rfc
import React from 'react'
import logoimg from './../assets/logo.png'
import bmi from './../assets/bmi.png'
import bmr from './../assets/bmr.png'
import car from './../assets/car.png'

import Footersau from './../components/Footersau'

import { Link } from 'react-router-dom'
export default function Home() {
  return (
    <>
        {/* ส่วนแสดงรูป */}
        <img src={logoimg} alt="logo" className='mx-auto w-25 mt-25 mb-15' />

        <h1 className='text-3xl font-bold text-center'>
            เครื่องคำนวณออนไลน์
        </h1>
        <p className='font-itim text-gray-600 text-center'>
            เลือกการคำนวณที่คุณต้องการจากรายการด้านล่าง
        </p>
        <p className='font-charm text-blue-500 font-bold text-center text-xl'>
            มหาวิทยาลัยเอเชียอาคเนย์
        </p>

        {/* สร้างกล่องเพื่อให้สิ่งที่อยู่ในกล่องเรียงกันในแนวนอน ตรงกลาง และไม่ชิดกัน */}
        <div className='w-full flex justify-center gap-7 mt-10'>
            {/* สร้างลิงค์ให้เหมือนปุ่ม อันที่ 1 */}
            <Link to='/body/bmi' className='w-80 bg-blue-100 hover:bg-blue-400 flex flex-col items-center p-8'>
                <img src={bmi} alt="BMI" className='w-20 mb-5'/>
                <h3>BMI (ดัชนีมวลกาย)</h3>
                <p className='font-itim text-center '>
                    น้ำหนักของคุณเหมาะสมกับส่วนสูงหรือไม่
                </p>
            </Link>

            {/* สร้างลิงค์ให้เหมือนปุ่ม อันที่ 2 */}
            <Link to='/body/bmr' className='w-80 bg-blue-100 hover:bg-blue-400 flex flex-col items-center p-8'>
                <img src={bmr} alt="BMR" className='w-20 mb-5'/>
                <h3>BMR (อัตราการเผาผลาญพื้นฐาน)</h3>
                <p className='font-itim text-center '>
                    คำนวณพลังงานขั้นต่ำที่ร่างกายต้องการ
                </p>
            </Link>

            {/* สร้างลิงค์ให้เหมือนปุ่ม อันที่ 3 */}
            <Link to='/car' className='w-80 bg-blue-100 hover:bg-blue-400 flex flex-col items-center p-8'>
                <img src={car} alt="Car Loan" className='w-20 mb-5'/>
                <h3>การผ่อนชำระรถยนต์</h3>
                <p className='font-itim text-center '>
                    คำนวณค่างวดรถยนต์
                </p>
            </Link>
        </div>
        {/* ส่วนแสดง footer */}
        <Footersau />
    </>
  )
}
