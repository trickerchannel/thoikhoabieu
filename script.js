// script.js
    document.addEventListener('DOMContentLoaded', function() {
        
        function updateWeeklyDates() {
            const today = new Date();
            const dayOfWeek = today.getDay();
            const diff = today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1); // Set Monday as the first day
            const monday = new Date(today.setDate(diff));
            const dates = [];
            for (let i = 0; i < 7; i++) {
                const day = new Date(monday);
                day.setDate(monday.getDate() + i);
                dates.push(day);
            }
            
            const dayNames = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];
            const formatDate = (date) => `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}`;
            
            document.getElementById('date-range').textContent = `(${formatDate(dates[0])} - ${formatDate(dates[6])})`;
            
            const desktopHeaders = document.querySelectorAll('#schedule-desktop thead th:not(.time-col)');
            desktopHeaders.forEach((th, index) => {
                if (dates[index]) {
                    th.innerHTML = `${dayNames[index]}<br>Ngày (${formatDate(dates[index])})`;
                }
            });
        }


        function generateMobileView() {
            const desktopSchedule = document.getElementById('schedule-desktop');
            const mobileContainer = document.getElementById('schedule-mobile');
            mobileContainer.innerHTML = '';
            const table = desktopSchedule.querySelector('table');
            const headers = Array.from(table.querySelectorAll('thead th')).slice(1);
            const rows = Array.from(table.querySelectorAll('tbody tr'));
            headers.forEach((header, dayIndex) => {
                const dayNameWithDate = header.innerHTML; // Use innerHTML to keep the <br>
                const classesForDay = [];
                rows.forEach(row => {
                    const cell = row.querySelector(`td:nth-child(${dayIndex + 2})`);
                    const scheduleItem = cell.querySelector('.schedule-item');
                    if (scheduleItem) {
                        classesForDay.push(scheduleItem.cloneNode(true));
                    }
                });
                if (classesForDay.length > 0) {
                    const dayGroup = document.createElement('div');
                    dayGroup.className = 'day-group';
                    const dayTitle = document.createElement('h2');
                    dayTitle.innerHTML = dayNameWithDate; // Use innerHTML here too
                    dayGroup.appendChild(dayTitle);
                    classesForDay.forEach(classItem => dayGroup.appendChild(classItem));
                    mobileContainer.appendChild(dayGroup);
                }
            });
        }

        // =========================================== //
        // == PHẦN JS ĐỂ XỬ LÝ POPUP (MODAL) == //
        // =========================================== //
        const modal = document.getElementById('course-modal');
        const modalCloseBtn = document.getElementById('modal-close-btn');

        function openModal(data) {
            document.getElementById('modal-code').textContent = data.code;
            document.getElementById('modal-name').textContent = data.name;
            document.getElementById('modal-location').textContent = data.location;
            document.getElementById('modal-time').textContent = data.time;
            modal.classList.add('active');
        }

        function closeModal() {
            modal.classList.remove('active');
        }

        // Gán sự kiện click cho tất cả các môn học (trên cả desktop và mobile)
        function addClickListenersToScheduleItems() {
             document.querySelectorAll('.schedule-item').forEach(item => {
                item.addEventListener('click', () => {
                    const courseData = {
                        code: item.dataset.code,
                        name: item.dataset.name,
                        location: item.dataset.location,
                        time: item.dataset.time
                    };
                    openModal(courseData);
                });
            });
        }
       
        // Đóng popup khi nhấn nút X hoặc click ra ngoài
        modalCloseBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
        
        // --- GỌI CÁC HÀM ĐỂ KHỞI TẠO TRANG ---
        updateWeeklyDates();
        generateMobileView();
        addClickListenersToScheduleItems();
    });