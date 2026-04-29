(() => {
    'use strict';

    const AREA_LABEL    = { mapo:'마포역', gongdeok:'공덕역', yeouido:'여의도' };
    const CUISINE_LABEL = { korean:'한식', japanese:'일식', western:'양식', chinese:'중식' };
    const MOOD_LABEL    = { meal:'식사', date:'데이트', vibe:'분위기', room:'룸' };
    const MOOD_COLOR    = { meal:'#e85d4a', date:'#8a6f3a', vibe:'#4a7fc1', room:'#5a9e6f' };

    const MAP_CENTER = [37.534, 126.938];

    let state = { area:'all', cuisine:'all', mood:'all' };
    let map = null;
    let clusterGroup = null;

    function filtered() {
        return RESTAURANTS.filter(r => {
            const areaOk    = state.area    === 'all' || r.area    === state.area;
            const cuisineOk = state.cuisine === 'all' || r.cuisine === state.cuisine;
            const moodOk    = state.mood    === 'all' || r.moods.includes(state.mood);
            return areaOk && cuisineOk && moodOk;
        });
    }

    function initMap() {
        map = L.map('map', { center: MAP_CENTER, zoom: 13 });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            maxZoom: 19
        }).addTo(map);

        clusterGroup = L.markerClusterGroup({
            maxClusterRadius: 60,
            iconCreateFunction(cluster) {
                return L.divIcon({
                    html: `<div class="cluster-icon">${cluster.getChildCount()}</div>`,
                    className: '',
                    iconSize: [44, 44]
                });
            }
        });
        map.addLayer(clusterGroup);

        render();
    }

    function makeMarkerIcon(r) {
        const color = state.mood !== 'all' ? MOOD_COLOR[state.mood]
            : r.moods.includes('date') ? MOOD_COLOR.date
            : r.moods.includes('vibe') ? MOOD_COLOR.vibe
            : r.moods.includes('room') ? MOOD_COLOR.room
            : MOOD_COLOR.meal;

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="36" viewBox="0 0 28 36">
            <path d="M14 0C6.27 0 0 6.27 0 14c0 9.33 14 22 14 22S28 23.33 28 14C28 6.27 21.73 0 14 0z" fill="${color}"/>
            <circle cx="14" cy="14" r="6" fill="#fff" opacity="0.9"/>
        </svg>`;

        return L.divIcon({
            html: svg,
            className: '',
            iconSize: [28, 36],
            iconAnchor: [14, 36]
        });
    }

    function openDetail(r) {
        const panel = document.getElementById('detail-panel');
        const body  = document.getElementById('panel-body');
        const moodBadges = r.moods.map(m => `<span class="badge badge-${m}">${MOOD_LABEL[m]}</span>`).join('');
        body.innerHTML = `
            <p class="panel-name">${r.name}</p>
            <p class="panel-desc">${r.desc}</p>
            <div class="panel-info">
                <span>📍 <strong>${r.address}</strong></span>
                <span>🍽 <strong>${CUISINE_LABEL[r.cuisine]}</strong> · ${r.menu}</span>
                <span>💰 <strong>${r.price}</strong> · ⭐ ${r.rating}</span>
            </div>
            <div class="panel-badges">
                <span class="badge badge-area">${AREA_LABEL[r.area]}</span>
                ${moodBadges}
            </div>`;
        panel.hidden = false;

        document.querySelectorAll('.restaurant-list li').forEach(el => {
            el.classList.toggle('highlighted', el.dataset.id === String(r.id));
        });
        const li = document.querySelector(`.restaurant-list li[data-id="${r.id}"]`);
        if (li) li.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function render() {
        const list  = filtered();
        const count = list.length;

        document.getElementById('total-count').textContent = RESTAURANTS.length;
        document.getElementById('list-count').textContent  = count;

        clusterGroup.clearLayers();
        document.getElementById('detail-panel').hidden = true;

        list.forEach(r => {
            const marker = L.marker([r.lat, r.lng], { icon: makeMarkerIcon(r), title: r.name });
            marker.on('click', () => {
                map.panTo([r.lat, r.lng]);
                openDetail(r);
            });
            clusterGroup.addLayer(marker);
        });

        const ul = document.getElementById('restaurant-list');
        if (!list.length) {
            ul.innerHTML = '<div class="empty-state">조건에 맞는 맛집이 없어요.<br>필터를 조정해 보세요.</div>';
            return;
        }
        ul.innerHTML = list.map(r => {
            const moodBadges = r.moods.map(m => `<span class="badge badge-${m}">${MOOD_LABEL[m]}</span>`).join('');
            return `<li data-id="${r.id}">
                <div class="r-name">${r.name}</div>
                <div class="r-meta">
                    <span class="badge badge-area">${AREA_LABEL[r.area]}</span>
                    <span class="badge badge-cuisine">${CUISINE_LABEL[r.cuisine]}</span>
                    ${moodBadges}
                    <span class="r-rating">★ ${r.rating}</span>
                    <span>${r.price}</span>
                </div>
            </li>`;
        }).join('');

        ul.querySelectorAll('li').forEach(li => {
            li.addEventListener('click', () => {
                const r = RESTAURANTS.find(x => x.id === Number(li.dataset.id));
                if (!r) return;
                map.setView([r.lat, r.lng], 16);
                openDetail(r);
            });
        });
    }

    function bindFilter(groupId, key) {
        document.getElementById(groupId).addEventListener('click', e => {
            const btn = e.target.closest('.filter-btn');
            if (!btn) return;
            document.querySelectorAll(`#${groupId} .filter-btn`).forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state[key] = btn.dataset[key];
            if (map) render();
        });
    }

    bindFilter('filter-area',    'area');
    bindFilter('filter-cuisine', 'cuisine');
    bindFilter('filter-mood',    'mood');

    document.getElementById('panel-close').addEventListener('click', () => {
        document.getElementById('detail-panel').hidden = true;
        document.querySelectorAll('.restaurant-list li').forEach(el => el.classList.remove('highlighted'));
    });

    initMap();
})();
