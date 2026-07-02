document.addEventListener("DOMContentLoaded", () => {
    /* ==========================================================================
       1. Navigation Tabs Logic
       ========================================================================== */
    const tabButtons = document.querySelectorAll(".nav-item");
    const tabContents = document.querySelectorAll(".tab-content");

    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Remove active classes
            tabButtons.forEach(btn => btn.classList.remove("active"));
            tabContents.forEach(content => content.classList.remove("active"));

            // Add active class to selected tab button
            button.classList.add("active");

            // Add active class to corresponding content area
            const tabId = button.getAttribute("data-tab");
            const activeContent = document.getElementById(tabId);
            if (activeContent) {
                activeContent.classList.add("active");
            }
        });
    });

    /* ==========================================================================
       2. Helper Functions
       ========================================================================== */
    // Format VND currency
    const formatVND = (number) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(number);
    };

    // Show result alert helper
    const showResult = (resultDivId, titleId, descId, title, desc, isError = false) => {
        const resultDiv = document.getElementById(resultDivId);
        const titleEl = document.getElementById(titleId);
        const descEl = document.getElementById(descId);

        if (isError) {
            resultDiv.classList.add("error");
            resultDiv.querySelector("i").className = "fa-solid fa-circle-exclamation";
        } else {
            resultDiv.classList.remove("error");
            // Set icon depending on exercise type
            if (resultDivId === "result-tinh-luong") {
                resultDiv.querySelector("i").className = "fa-solid fa-circle-check";
            } else if (resultDivId === "result-trung-binh") {
                resultDiv.querySelector("i").className = "fa-solid fa-circle-check";
            } else if (resultDivId === "result-quy-doi") {
                resultDiv.querySelector("i").className = "fa-solid fa-circle-dollar-to-slot";
            } else if (resultDivId === "result-hcn") {
                resultDiv.querySelector("i").className = "fa-solid fa-shapes";
            } else if (resultDivId === "result-ky-so") {
                resultDiv.querySelector("i").className = "fa-solid fa-circle-check";
            }
        }

        titleEl.textContent = title;
        descEl.textContent = desc;
        resultDiv.classList.remove("hidden");
    };


    /* ==========================================================================
       3. Exercise 1: Tính Tiền Lương Nhân Viên
       ========================================================================== */
    const btnTinhLuong = document.getElementById("btn-tinh-luong");

    btnTinhLuong.addEventListener("click", () => {
        const luongNgay = parseFloat(document.getElementById("l-luong-ngay").value);
        const ngayLam = parseFloat(document.getElementById("l-ngay-lam").value);

        if (isNaN(luongNgay) || luongNgay < 0 || isNaN(ngayLam) || ngayLam < 0) {
            showResult("result-tinh-luong", "result-title-l", "result-desc-l", "Lỗi nhập liệu", "Vui lòng nhập mức lương ngày và số ngày làm hợp lệ (>= 0).", true);
            return;
        }

        const tongLuong = luongNgay * ngayLam;
        showResult("result-tinh-luong", "result-title-l", "result-desc-l", "Tổng lương nhân viên", `Tổng tiền lương nhận được: ${formatVND(tongLuong)}`, false);
    });


    /* ==========================================================================
       4. Exercise 2: Tính Giá Trị Trung Bình
       ========================================================================== */
    const btnTrungBinh = document.getElementById("btn-trung-binh");

    btnTrungBinh.addEventListener("click", () => {
        const so1 = parseFloat(document.getElementById("tb-so-1").value);
        const so2 = parseFloat(document.getElementById("tb-so-2").value);
        const so3 = parseFloat(document.getElementById("tb-so-3").value);
        const so4 = parseFloat(document.getElementById("tb-so-4").value);
        const so5 = parseFloat(document.getElementById("tb-so-5").value);

        if (isNaN(so1) || isNaN(so2) || isNaN(so3) || isNaN(so4) || isNaN(so5)) {
            showResult("result-trung-binh", "result-title-tb", "result-desc-tb", "Lỗi nhập liệu", "Vui lòng nhập đầy đủ cả 5 số thực.", true);
            return;
        }

        const trungBinh = (so1 + so2 + so3 + so4 + so5) / 5;
        // Keep up to 4 decimal places if it's float, otherwise integer
        const ketQua = Number(trungBinh.toFixed(4));
        showResult("result-trung-binh", "result-title-tb", "result-desc-tb", "Giá trị trung bình", `Kết quả trung bình cộng của 5 số là: ${ketQua}`, false);
    });


    /* ==========================================================================
       5. Exercise 3: Quy Đổi Tiền (USD sang VND)
       ========================================================================== */
    const btnQuyDoi = document.getElementById("btn-quy-doi");

    btnQuyDoi.addEventListener("click", () => {
        const usd = parseFloat(document.getElementById("qd-usd").value);

        if (isNaN(usd) || usd < 0) {
            showResult("result-quy-doi", "result-title-qd", "result-desc-qd", "Lỗi nhập liệu", "Vui lòng nhập số tiền USD hợp lệ (>= 0).", true);
            return;
        }

        const tyGia = 23500;
        const vnd = usd * tyGia;
        showResult("result-quy-doi", "result-title-qd", "result-desc-qd", "Kết quả quy đổi", `${usd} USD quy đổi thành: ${formatVND(vnd)}`, false);
    });


    /* ==========================================================================
       6. Exercise 4: Tính Diện Tích & Chu Vi HCN
       ========================================================================== */
    const btnHcn = document.getElementById("btn-hcn");

    btnHcn.addEventListener("click", () => {
        const dai = parseFloat(document.getElementById("hcn-dai").value);
        const rong = parseFloat(document.getElementById("hcn-rong").value);

        if (isNaN(dai) || dai <= 0 || isNaN(rong) || rong <= 0) {
            showResult("result-hcn", "result-title-hcn", "result-desc-hcn", "Lỗi nhập liệu", "Vui lòng nhập chiều dài và chiều rộng hợp lệ (> 0).", true);
            return;
        }

        const dienTich = dai * rong;
        const chuVi = (dai + rong) * 2;

        showResult("result-hcn", "result-title-hcn", "result-desc-hcn", "Kết quả hình chữ nhật", `Diện tích: ${Number(dienTich.toFixed(4))} | Chu vi: ${Number(chuVi.toFixed(4))}`, false);
    });


    /* ==========================================================================
       7. Exercise 5: Tính Tổng 2 Ký Số
       ========================================================================== */
    const btnKySo = document.getElementById("btn-ky-so");

    btnKySo.addEventListener("click", () => {
        const soInput = document.getElementById("ks-so").value.trim();
        const so = parseInt(soInput);

        if (isNaN(so) || Math.abs(so) < 10 || Math.abs(so) > 99) {
            showResult("result-ky-so", "result-title-ks", "result-desc-ks", "Lỗi nhập liệu", "Vui lòng nhập một số có đúng 2 chữ số (từ 10 đến 99 hoặc -10 đến -99).", true);
            return;
        }

        const soTuyetDoi = Math.abs(so);
        const hangChuc = Math.floor(soTuyetDoi / 10);
        const hangDonVi = soTuyetDoi % 10;
        const tong = hangChuc + hangDonVi;

        showResult("result-ky-so", "result-title-ks", "result-desc-ks", "Tổng các chữ số", `Tổng 2 ký số của ${so} là: ${hangChuc} + ${hangDonVi} = ${tong}`, false);
    });
});
