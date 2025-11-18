function Login() {
  // จำลองรหัสผ่านที่มีด้วย ตัวแปร const
  const correctUsername = "user123";
  const correctPassword = "123123";

  // รับค่าจากฟอร์ม

  const inputUsername = document.getElementById("username").value;
  const inputPassword = document.getElementById("password").value;


  // element แสดงผลลัพธ์
  
  const resultElement = document.getElementById("result");


  // ตรวจสอบ

  if (inputUsername === correctUsername && inputPassword === correctPassword) {
    alert("เข้าสู่ระบบสำเร็จ ! ยินดีต้อนรับ " + inputUsername);
    window.location.href = "../index.html";
  } else {
    resultElement.textContent = "ชื่อผู้ใช้ หรือ รหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง" ; 

    resultElement.style.color = "red" ; 

  }
}
