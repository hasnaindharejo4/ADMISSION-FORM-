// 1. LOGIN LOGIC (Sirf Login Page par chale)
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailField = document.getElementById('email');
        const passField = document.getElementById('password');
        const msg = document.getElementById('message');

        if (emailField && passField) {
            const email = emailField.value;
            const pass = passField.value;
            const correctEmail = "hasnaindharejo423@gmail.com"; 
            const correctPass = "Muhammad@112"; 

            if (email === correctEmail && pass === correctPass) {
                window.location.href = "admission.html"; 
            } else if (msg) {
                msg.innerText = "❌ Email or Password is wrong!";
                msg.style.color = "red";
            }
        }
    });
}

// 2. ADMISSION FORM & PDF LOGIC (Admission Page ke liye)
const admissionForm = document.getElementById('admissionForm');
const downloadBtn = document.getElementById('downloadBtn');

if (admissionForm) {
    admissionForm.addEventListener('submit', function(e) {
        e.preventDefault();

        if (admissionForm.checkValidity()) {
            const msg = document.getElementById('message');
            if (msg) {
                msg.innerHTML = `
                    <div style="margin-top:15px;">
                        <p style="color:green; font-weight:bold;">✅ Form Filled Successfully!</p>
                        <button type="button" onclick="location.reload()" style="background:blue; color:white; width:auto; padding:8px 15px; margin:5px; border:none; border-radius:4px; cursor:pointer;">Fill Another Form</button>
                        <button type="button" onclick="window.close()" style="background:red; color:white; width:auto; padding:8px 15px; margin:5px; border:none; border-radius:4px; cursor:pointer;">Exit</button>
                    </div>
                `;
            }
            
            // Download button ko show karein
            if (downloadBtn) {
                downloadBtn.style.display = "block";
            }
        } else {
            admissionForm.reportValidity();
        }
    });
}

// 3. PDF DOWNLOAD LOGIC
if (downloadBtn) {
    downloadBtn.addEventListener('click', function() {
        // 'form-container' ki jagah poore 'admissionForm' ya specific div ko select karein
        const element = document.querySelector('.form-container') || admissionForm; 
        
        // PDF generate karte waqt buttons ko hide karne ki settings
        const opt = {
            margin:       [10, 10, 10, 10], // top, left, bottom, right
            filename:     'Admission_Form_HD_School.pdf',
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true },
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        // Buttons ko temporary hide karein taake PDF mein na aayein
        downloadBtn.style.visibility = 'hidden';

        html2pdf().set(opt).from(element).save().then(() => {
            // PDF download hone ke baad button wapas dikhayen
            downloadBtn.style.visibility = 'visible';
        }).catch(err => {
            console.error("PDF Error: ", err);
            alert("PDF download mein masla aa raha hai. Check karein library link hai ya nahi.");
        });
    });
}