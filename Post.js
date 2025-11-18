// บันทึกโค้ดนี้ในไฟล์ชื่อ Post.js
function privatePost() {

    // input variable
    const postTitleInput = document.getElementById("post-title");
    const postTitle = postTitleInput.value.trim();

    // เข้าถึง element เพื่อแสดงผล
    const savePostElement = document.getElementById("savePost");

    if(postTitle === "") {

        //ถ้าผู้ใช้ไม่ได้กรอกชื่อเรื่อง
        savePostElement.textContent = "(กรุณาใส่ชื่อเรื่องก่อนบันทึกฉบับร่าง)";
        savePostElement.style.color = "red";

    } else {
        // แสดงชื่อตรง ฉบับร่าง (ใช้ backticks `` เพื่อ Template Literal)
        savePostElement.textContent = `[ฉบับร่าง] ${postTitle}`;
        savePostElement.style.color = "#aaaaaa"; 
    }
}

function publicPost() {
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