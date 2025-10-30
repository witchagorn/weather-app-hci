// สำหรับข้อมูล "จังหวัด" ที่ดึงจาก geothai
export interface Province {
  province_id: number;
  province_name: string;
  // (อาจมี key อื่นๆ อีก แต่ 2 key นี้คือที่ใช้)
}

// สำหรับข้อมูล "อำเภอ" ที่ดึงจาก geothai
export interface District {
  district_id: number;
  district_name: string;
  province_id: number;
  // (อาจมี key อื่นๆ อีก แต่ 3 key นี้คือที่ใช้)
}

// สำหรับข้อมูล "ที่พร้อมค้นหา" ที่เราสร้างขึ้นเอง
export interface SearchableItem {
  name: string;
}