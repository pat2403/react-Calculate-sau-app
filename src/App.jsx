// ไฟล์นี้จะใช้กำหนดเรื่องของ เส้นทางเพื่อเปิดหน้า page ต่างๆ
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./views/Home"
import BMI from "./views/Bmi"
import Bmr from "./views/Bmr"
import Car from "./views/Car"
export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* / เฉยๆ ไม่ต้องพิมพ */}
          <Route path="/" element={<Home />} />
          <Route path="/body/bmi" element={<BMI />} />
          <Route path="/body/bmr" element={<Bmr />} />
          <Route path="/car" element={<Car />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}
