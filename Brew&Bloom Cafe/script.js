document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar Shadow Effect on Scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Navigation Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // ปิดเมนูมือถืออัตโนมัติเมื่อคลิกลิงก์นำทาง
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // 3. Order & Reservation Modal Logic
    const orderModal = document.getElementById('orderModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');
    const selectedItemText = document.getElementById('selectedItemText');
    const orderForm = document.getElementById('orderForm');

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const itemName = btn.getAttribute('data-item') || 'จองโต๊ะ / สั่งซื้อล่วงหน้า';
            selectedItemText.textContent = itemName;
            orderModal.classList.add('active');
            navMenu.classList.remove('active');
        });
    });

    const closeModal = () => {
        orderModal.classList.remove('active');
    };

    closeModalBtn.addEventListener('click', closeModal);

    // ปิด Modal เมื่อคลิกพื้นที่ด้านนอกกล่อง
    orderModal.addEventListener('click', (e) => {
        if (e.target === orderModal) {
            closeModal();
        }
    });

    // 4. Form Submission Handling
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('customerName').value;
        const phone = document.getElementById('customerPhone').value;
        const service = document.getElementById('serviceType').value;
        const item = selectedItemText.textContent;

        alert(`ขอบคุณคุณ ${name}!\nทางร้าน Brew & Bloom Cafe ได้รับรายการ "${item}" (${service}) เรียบร้อยแล้ว\nเจ้าหน้าที่จะติดต่อกลับที่เบอร์ ${phone} โดยเร็วที่สุดครับ`);

        orderForm.reset();
        closeModal();
    });
});