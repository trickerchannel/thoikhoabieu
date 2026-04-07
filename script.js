document.addEventListener('DOMContentLoaded', function() {

    /* Theme */
    const themeSwitch = document.getElementById('checkbox');
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'dark') themeSwitch.checked = true;
    }

    themeSwitch.addEventListener('change', e => {
        const theme = e.target.checked ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    });

    /* Date */
    const dayNames = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];
    const today = new Date();

    function updateWeeklyDates() {
        const dayOfWeek = today.getDay();
        const diff = today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
        const monday = new Date(today.setDate(diff));
        const dates = [];

        for (let i = 0; i < 7; i++) {
            const day = new Date(monday);
            day.setDate(monday.getDate() + i);
            dates.push(day);
        }

        const formatDate = d => `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}`;
        document.getElementById('date-range').innerHTML = `<i class="far fa-calendar-alt"></i> Ngày: ${formatDate(dates[0])} --> ${formatDate(dates[6])}`;

        document.querySelectorAll('#schedule-desktop thead th:not(.time-col)').forEach((th, i) => {
            if (dates[i]) {
                const isToday = dates[i].toDateString() === new Date().toDateString();
                th.innerHTML = `${dayNames[i]} <br><span style="font-weight:400; font-size:0.85em; ${isToday ? 'color:var(--brand-color); font-weight:bold;' : ''}">(${formatDate(dates[i])})</span>`;
            }
        });

        return dates;
    }

    /* Mobile */
    function generateMobileView(dates) {
        const desktopSchedule = document.getElementById('schedule-desktop');
        const mobileContainer = document.getElementById('schedule-mobile');
        mobileContainer.innerHTML = '';

        const rows = Array.from(desktopSchedule.querySelector('table').querySelectorAll('tbody tr'));

        for (let dayIndex = 0; dayIndex < 7; dayIndex++) {
            const currentDate = dates[dayIndex];
            const isToday = currentDate.toDateString() === new Date().toDateString();
            const formatDate = `${currentDate.getDate().toString().padStart(2, '0')}/${(currentDate.getMonth() + 1).toString().padStart(2, '0')}`;

            const dayGroup = document.createElement('div');
            dayGroup.className = 'day-group';

            const dayTitle = document.createElement('div');
            dayTitle.className = `day-title ${isToday ? 'is-today' : ''}`;
            dayTitle.innerHTML = `<i class="far ${isToday ? 'fa-calendar-check' : 'fa-calendar'}"></i> ${dayNames[dayIndex]} (${formatDate})`;
            dayGroup.appendChild(dayTitle);

            const cardWrapper = document.createElement('div');
            cardWrapper.className = 'day-cards-wrapper';

            let hasClasses = false;

            rows.forEach(row => {
                const timeColStr = row.querySelector('.time-col').textContent;
                const cell = row.querySelector(`td:nth-child(${dayIndex + 2})`);
                const scheduleItem = cell.querySelector('.schedule-item');

                if (scheduleItem) {
                    hasClasses = true;
                    const clonedItem = scheduleItem.cloneNode(true);
                    const timeSpan = document.createElement('div');
                    timeSpan.innerHTML = `<i class="far fa-clock"></i> Khung giờ: ${timeColStr}`;
                    clonedItem.querySelector('.course-details').prepend(timeSpan);
                    cardWrapper.appendChild(clonedItem);
                }
            });

            if (!hasClasses) {
                const emptyState = document.createElement('div');
                emptyState.className = 'empty-state';
                emptyState.innerHTML = `<i class="fas fa-mug-hot"></i><br>Hôm nay không có lịch học nào!`;
                cardWrapper.appendChild(emptyState);
            }

            dayGroup.appendChild(cardWrapper);
            mobileContainer.appendChild(dayGroup);
        }
    }

    /* Modal */
    const modal = document.getElementById('course-modal');

    function openModal(data) {
        document.getElementById('modal-code').textContent = data.code;
        document.getElementById('modal-name').textContent = data.name;
        document.getElementById('modal-location').textContent = data.location.replace(/<[^>]*>?/gm, '');
        document.getElementById('modal-time').textContent = data.time;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    function addClickListeners() {
        document.querySelectorAll('.schedule-item').forEach(item => {
            item.addEventListener('click', () => {
                openModal({
                    code: item.dataset.code || '?',
                    name: item.dataset.name || '?',
                    location: item.dataset.location || '?',
                    time: item.dataset.time || '?'
                });
            });
        });
    }

    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    modal.addEventListener('click', e => {
        if (e.target === modal) closeModal();
    });

    /* Init */
    generateMobileView(updateWeeklyDates());
    addClickListeners();
});