// 发现页卡片交互逻辑
class DiscoverPage {
    constructor() {
        this.cardsStack = document.getElementById('cardsStack');
        this.currentIndex = 0;
        this.users = [...usersData];
        
        this.init();
    }

    init() {
        this.renderCards();
        this.bindEvents();
    }

    renderCards() {
        this.cardsStack.innerHTML = '';
        
        // 渲染前3张卡片
        const visibleUsers = this.users.slice(this.currentIndex, this.currentIndex + 3);
        
        visibleUsers.forEach((user, index) => {
            const card = this.createCard(user, index);
            this.cardsStack.appendChild(card);
        });

        // 绑定第一张卡片的拖拽事件
        const topCard = this.cardsStack.querySelector('.profile-card');
        if (topCard) {
            this.bindCardDrag(topCard);
        }
    }

    createCard(user, stackIndex) {
        const card = document.createElement('div');
        card.className = 'profile-card';
        card.dataset.userId = user.id;
        
        const agentsHTML = user.agents.map(agent => `
            <div class="agent-item" onclick="openAgentChat(${user.id}, '${agent.type}')">
                <div class="agent-icon ${agent.type}">
                    <i class="fas ${agent.type === 'secretary' ? 'fa-user-tie' : 'fa-basketball-ball'}"></i>
                </div>
                <div class="agent-info">
                    <div class="agent-name">${agent.name}</div>
                    <div class="agent-status">${agent.status}</div>
                </div>
            </div>
        `).join('');

        card.innerHTML = `
            <img class="card-image" src="${user.avatar}" alt="${user.name}" onerror="this.src='https://via.placeholder.com/400x500/1a1a2e/6366f1?text=${encodeURIComponent(user.name)}'">
            <div class="card-content">
                <div class="card-header">
                    <div>
                        <div class="card-name">${user.name}</div>
                        <div class="card-title">${user.title}</div>
                    </div>
                    ${user.verified ? `
                        <div class="verify-badge" onclick="event.stopPropagation(); showVerifyPage(${user.id})" style="cursor:pointer;">
                            <i class="fas fa-check"></i>
                            <span>${user.verifyCount}人认证</span>
                        </div>
                    ` : ''}
                </div>
                
                <div class="card-school clickable" onclick="event.stopPropagation(); openProgramModal('${user.school}')">
                    <i class="fas fa-graduation-cap" style="color: var(--primary-color); margin-right: 6px;"></i>
                    <span style="color: var(--text-secondary); font-size: 13px;">${user.school} · ${user.program} · ${user.class}</span>
                    <i class="fas fa-chevron-right school-arrow"></i>
                </div>

                <div class="card-tags">
                    ${user.tags.map((tag, i) => `<span class="tag ${i === 0 ? 'highlight' : ''}">${tag}</span>`).join('')}
                </div>

                <div class="ai-summary">
                    <div class="ai-summary-header">
                        <i class="fas fa-robot"></i>
                        <span>AI 推荐摘要</span>
                    </div>
                    <div class="ai-summary-text">${user.aiSummary}</div>
                </div>

                ${user.posts && user.posts.length ? `
                <div class="latest-post" onclick="event.stopPropagation(); viewPosts(${user.id})">
                    <div class="post-icon"><i class="fas fa-pen-nib"></i></div>
                    <div class="post-preview">
                        <span class="post-label">最新动态</span>
                        <p class="post-text">${user.posts && user.posts.length}</p>
                    </div>
                    <i class="fas fa-chevron-right post-arrow"></i>
                </div>
                ` : ''}

                <div class="agent-cluster">
                    ${agentsHTML}
                </div>
            </div>
        `;

        return card;
    }

    bindEvents() {
    }

    bindCardDrag(card) {
        let startX = 0;
        let startY = 0;
        let currentX = 0;
        let isDragging = false;

        const onStart = (e) => {
            var target = e.target;
            while (target && target !== card) {
                if (target.classList && target.classList.contains('card-content')) return;
                target = target.parentElement;
            }
            isDragging = true;
            startX = e.type === 'mousedown' ? e.clientX : e.touches[0].clientX;
            startY = e.type === 'mousedown' ? e.clientY : e.touches[0].clientY;
            card.classList.add('dragging');
        };

        const onMove = (e) => {
            if (!isDragging) return;
            
            const clientX = e.type === 'mousemove' ? e.clientX : e.touches[0].clientX;
            currentX = clientX - startX;
            
            const rotation = currentX * 0.1;
            card.style.transform = `translateX(${currentX}px) rotate(${rotation}deg)`;
        };

        const onEnd = () => {
            if (!isDragging) return;
            isDragging = false;
            card.classList.remove('dragging');

            if (Math.abs(currentX) > 100) {
                this.swipeCard(currentX > 0 ? 'right' : 'left');
            } else {
                card.style.transform = '';
            }
            currentX = 0;
        };

        card.addEventListener('mousedown', onStart);
        card.addEventListener('touchstart', onStart, { passive: true });
        
        document.addEventListener('mousemove', onMove);
        document.addEventListener('touchmove', onMove, { passive: true });
        
        document.addEventListener('mouseup', onEnd);
        document.addEventListener('touchend', onEnd);
    }

    swipeCard(direction) {
        const topCard = this.cardsStack.querySelector('.profile-card');
        if (!topCard) return;

        topCard.classList.add(direction === 'left' ? 'swipe-left' : 'swipe-right');
        
        setTimeout(() => {
            this.currentIndex++;
            if (this.currentIndex >= this.users.length) {
                this.currentIndex = 0; // 循环
            }
            this.renderCards();
        }, 300);
    }

    openChat() {
        const topCard = this.cardsStack.querySelector('.profile-card');
        if (!topCard) return;
        
        const userId = topCard.dataset.userId;
        window.location.href = `pages/chat.html?userId=${userId}`;
    }
}

// 打开Agent聊天
function openAgentChat(userId, agentType) {
    window.location.href = `pages/chat.html?userId=${userId}&agent=${agentType}`;
}

// 打开MBA项目详情弹窗
function openProgramModal(school) {
    var data = typeof mbaProgramsData !== 'undefined' ? mbaProgramsData[school] : null;
    if (!data) {
        alert(school + ' 的项目信息即将上线…');
        return;
    }

    var programsHtml = data.programs.map(function(p) {
        return '<div class="pm-program-item">' +
            '<div class="pm-prog-left">' +
                '<div class="pm-prog-name">' + p.name + '</div>' +
                '<div class="pm-prog-meta">' + p.duration + ' · ' + p.language + '</div>' +
            '</div>' +
            '<div class="pm-prog-tuition">' + p.tuition + '</div>' +
        '</div>';
    }).join('');

    var highlightsHtml = data.highlights.map(function(h) {
        return '<span class="pm-highlight-tag">' + h + '</span>';
    }).join('');

    var overlay = document.createElement('div');
    overlay.className = 'program-modal-overlay';
    overlay.id = 'programModalOverlay';
    overlay.onclick = function(e) {
        if (e.target === overlay) closeProgramModal();
    };

    overlay.innerHTML = '<div class="program-modal">' +
        '<div class="pm-handle"><span></span></div>' +
        '<div class="pm-header">' +
            '<img class="pm-logo" src="' + data.logo + '" alt="' + data.fullName + '">' +
            '<div class="pm-title-block">' +
                '<h2>' + data.fullName + '</h2>' +
                '<div class="pm-ranking"><i class="fas fa-trophy"></i> ' + data.ranking + '</div>' +
            '</div>' +
        '</div>' +
        '<div class="pm-highlights">' + highlightsHtml + '</div>' +
        '<div class="pm-programs-title">招生项目</div>' +
        '<div class="pm-program-list">' + programsHtml + '</div>' +
        '<div class="pm-apply-area">' +
            '<button class="pm-apply-btn" onclick="applyProgram(\'' + data.applyUrl + '\')">' +
                '<i class="fas fa-paper-plane"></i> 立即申请' +
            '</button>' +
        '</div>' +
    '</div>';

    document.body.appendChild(overlay);
}

function closeProgramModal() {
    var overlay = document.getElementById('programModalOverlay');
    if (!overlay) return;
    overlay.classList.add('closing');
    setTimeout(function() { overlay.remove(); }, 250);
}

function applyProgram(url) {
    window.open(url, '_blank');
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    window.discoverPage = new DiscoverPage();
});
