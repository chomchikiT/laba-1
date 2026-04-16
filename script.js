console.log('Система учёта консультаций запущена');

const consultations = [];

const addBtn = document.getElementById('add-btn');
const listContainer = document.getElementById('list-container');
const totalCount = document.getElementById('total-count');

function renderList() {
    if (consultations.length === 0) {
        listContainer.innerHTML = '<p class="empty-msg">Консультации пока не добавлены.</p>';
        totalCount.textContent = '0';
        return;
    }

    totalCount.textContent = consultations.length;
    listContainer.innerHTML = '';

    consultations.forEach(function(item, index) {
        const div = document.createElement('div');
        div.className = 'consult-item';

        const statusClass = item.status === 'Запланирована' ? 'status-scheduled' : 'status-completed';

        div.innerHTML =
            '<div class="consult-info">' +
                '<p class="client">' + item.client + '</p>' +
                '<p class="topic">' + item.topic + '</p>' +
                '<p class="meta">Специалист: ' + item.specialist + ' | Дата: ' + item.date + '</p>' +
            '</div>' +
            '<span class="status-badge ' + statusClass + '" data-index="' + index + '">' + item.status + '</span>';

        listContainer.appendChild(div);
    });

    const badges = document.querySelectorAll('.status-badge');
    badges.forEach(function(badge) {
        badge.addEventListener('click', function() {
            const i = parseInt(this.getAttribute('data-index'));
            if (consultations[i].status === 'Запланирована') {
                consultations[i].status = 'Завершена';
            } else {
                consultations[i].status = 'Запланирована';
            }
            renderList();
        });
    });
}

addBtn.addEventListener('click', function() {
    const client = document.getElementById('client-name').value.trim();
    const specialist = document.getElementById('specialist').value.trim();
    const topic = document.getElementById('topic').value.trim();
    const date = document.getElementById('consult-date').value;

    if (!client || !specialist || !topic || !date) {
        alert('Пожалуйста, заполните все поля.');
        return;
    }

    consultations.push({
        client: client,
        specialist: specialist,
        topic: topic,
        date: date,
        status: 'Запланирована'
    });

    document.getElementById('client-name').value = '';
    document.getElementById('specialist').value = '';
    document.getElementById('topic').value = '';
    document.getElementById('consult-date').value = '';

    renderList();
});
