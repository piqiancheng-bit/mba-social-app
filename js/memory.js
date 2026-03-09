/* ==================== */
/* 私密记忆库 - 核心逻辑   */
/* ==================== */

var MemoryBank = (function () {
    var STORAGE_KEY = 'mbai_memory_bank';

    function _load() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (e) {
            return [];
        }
    }

    function _save(list) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }

    function _genId() {
        return 'mem_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
    }

    function getAll() {
        return _load();
    }

    function getPending() {
        return _load().filter(function (m) { return m.status === 'pending'; });
    }

    function getAccepted() {
        return _load().filter(function (m) { return m.status === 'accepted'; });
    }

    function add(item) {
        var list = _load();
        var mem = {
            id: _genId(),
            content: item.content,
            source: item.source || '聊天',
            sourceName: item.sourceName || '',
            status: 'pending',
            createdAt: new Date().toISOString()
        };
        list.unshift(mem);
        _save(list);
        return mem;
    }

    function accept(id) {
        var list = _load();
        list.forEach(function (m) {
            if (m.id === id) m.status = 'accepted';
        });
        _save(list);
    }

    function reject(id) {
        var list = _load();
        list = list.filter(function (m) { return m.id !== id; });
        _save(list);
    }

    return {
        getAll: getAll,
        getPending: getPending,
        getAccepted: getAccepted,
        add: add,
        accept: accept,
        reject: reject
    };
})();

/* ---------- 顶部弹窗组件 ---------- */

var MemoryToast = (function () {
    var overlay = null;
    var queue = [];
    var showing = false;

    function _ensureOverlay() {
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'memory-toast-overlay';
            document.body.appendChild(overlay);
        }
    }

    function _formatTime() {
        var now = new Date();
        return now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    }

    function _buildToast(mem) {
        var html = '<div class="memory-toast" id="memToast_' + mem.id + '">' +
            '<div class="memory-toast-header">' +
                '<div class="memory-toast-icon"><i class="fas fa-brain"></i></div>' +
                '<div class="memory-toast-title">' +
                    '<h4>\u79c1\u5bc6\u8bb0\u5fc6\u66f4\u65b0</h4>' +
                    '<span>Agent \u6355\u6349\u5230\u65b0\u4fe1\u606f</span>' +
                '</div>' +
                '<button class="memory-toast-close" onclick="MemoryToast.dismiss(\'' + mem.id + '\')">' +
                    '<i class="fas fa-times"></i>' +
                '</button>' +
            '</div>' +
            '<div class="memory-toast-body">' +
                '<div class="memory-content">' + mem.content + '</div>' +
            '</div>' +
            '<div class="memory-toast-source">' +
                '<i class="fas fa-link"></i> \u6765\u6e90\uff1a' + (mem.sourceName ? mem.sourceName + ' \u00b7 ' : '') + mem.source +
                ' \u00b7 ' + _formatTime() +
            '</div>' +
            '<div class="memory-toast-actions">' +
                '<button class="memory-reject-btn" onclick="MemoryToast.handleReject(\'' + mem.id + '\')">' +
                    '<i class="fas fa-times"></i> \u62d2\u7edd' +
                '</button>' +
                '<button class="memory-accept-btn" onclick="MemoryToast.handleAccept(\'' + mem.id + '\')">' +
                    '<i class="fas fa-check"></i> \u63a5\u53d7' +
                '</button>' +
            '</div>' +
        '</div>';
        return html;
    }

    function show(memoryItem) {
        _ensureOverlay();
        if (showing) {
            queue.push(memoryItem);
            return;
        }
        showing = true;
        overlay.innerHTML = _buildToast(memoryItem);
    }

    function _hide(id, callback) {
        var el = document.getElementById('memToast_' + id);
        if (!el) {
            showing = false;
            _processQueue();
            return;
        }
        el.classList.add('hiding');
        setTimeout(function () {
            el.remove();
            showing = false;
            if (callback) callback();
            _processQueue();
        }, 300);
    }

    function _processQueue() {
        if (queue.length > 0) {
            var next = queue.shift();
            setTimeout(function () { show(next); }, 200);
        }
    }

    function dismiss(id) {
        _hide(id);
    }

    function handleAccept(id) {
        MemoryBank.accept(id);
        _hide(id);
    }

    function handleReject(id) {
        MemoryBank.reject(id);
        _hide(id);
    }

    return {
        show: show,
        dismiss: dismiss,
        handleAccept: handleAccept,
        handleReject: handleReject
    };
})();

/* ---------- 记忆捕捉快捷方法 ---------- */

function captureMemory(content, source, sourceName) {
    var mem = MemoryBank.add({
        content: content,
        source: source || '聊天',
        sourceName: sourceName || ''
    });
    MemoryToast.show(mem);
    return mem;
}

/* ---------- Profile 页记忆列表渲染 ---------- */

var MemoryListRenderer = (function () {
    var currentTab = 'pending';

    function render(containerId) {
        var container = document.getElementById(containerId);
        if (!container) return;

        var pending = MemoryBank.getPending();
        var accepted = MemoryBank.getAccepted();
        var pendingCount = pending.length;

        var html = '<div class="memory-bank-header">' +
            '<div class="memory-bank-header-left">' +
                '<div class="mem-icon"><i class="fas fa-brain"></i></div>' +
                '<h3>\u79c1\u5bc6\u8bb0\u5fc6\u5e93</h3>' +
            '</div>' +
            (pendingCount > 0
                ? '<div class="memory-bank-badge"><i class="fas fa-clock"></i> ' + pendingCount + ' \u5f85\u5904\u7406</div>'
                : '') +
        '</div>';

        html += '<div class="memory-bank-tabs">' +
            '<button class="mem-tab' + (currentTab === 'pending' ? ' active' : '') + '" onclick="MemoryListRenderer.switchTab(\'pending\', \'' + containerId + '\')">' +
                '\u5f85\u5904\u7406' + (pendingCount > 0 ? ' (' + pendingCount + ')' : '') +
            '</button>' +
            '<button class="mem-tab' + (currentTab === 'accepted' ? ' active' : '') + '" onclick="MemoryListRenderer.switchTab(\'accepted\', \'' + containerId + '\')">' +
                '\u5df2\u63a5\u53d7 (' + accepted.length + ')' +
            '</button>' +
        '</div>';

        var items = currentTab === 'pending' ? pending : accepted;

        if (items.length === 0) {
            html += '<div class="memory-empty">' +
                '<i class="fas fa-box-open"></i>' +
                (currentTab === 'pending' ? '\u6682\u65e0\u5f85\u5904\u7406\u7684\u8bb0\u5fc6' : '\u6682\u65e0\u5df2\u63a5\u53d7\u7684\u8bb0\u5fc6') +
            '</div>';
        } else {
            html += '<div class="memory-list">';
            items.forEach(function (m) {
                var iconClass = m.source === '\u804a\u5929' ? 'fa-comments'
                    : m.source === '\u52a8\u6001' ? 'fa-newspaper'
                    : m.source === '\u65e5\u5fd7' ? 'fa-book'
                    : 'fa-brain';
                var time = _timeAgo(m.createdAt);

                html += '<div class="memory-item' + (m.status === 'accepted' ? ' mem-accepted' : '') + '" id="memItem_' + m.id + '">' +
                    '<div class="memory-item-top">' +
                        '<div class="mem-item-icon"><i class="fas ' + iconClass + '"></i></div>' +
                        '<div class="mem-item-text">' + m.content + '</div>' +
                    '</div>' +
                    '<div class="mem-item-meta">' +
                        '<span class="mem-item-source">' + (m.sourceName ? m.sourceName + ' \u00b7 ' : '') + m.source + ' \u00b7 ' + time + '</span>';

                if (m.status === 'pending') {
                    html += '<div class="mem-item-actions">' +
                            '<button class="mem-item-reject" onclick="MemoryListRenderer.reject(\'' + m.id + '\', \'' + containerId + '\')">' +
                                '<i class="fas fa-times"></i> \u62d2\u7edd' +
                            '</button>' +
                            '<button class="mem-item-accept" onclick="MemoryListRenderer.accept(\'' + m.id + '\', \'' + containerId + '\')">' +
                                '<i class="fas fa-check"></i> \u63a5\u53d7' +
                            '</button>' +
                        '</div>';
                }

                html += '</div></div>';
            });
            html += '</div>';
        }

        container.innerHTML = html;
    }

    function _timeAgo(isoStr) {
        var diff = Date.now() - new Date(isoStr).getTime();
        var mins = Math.floor(diff / 60000);
        if (mins < 1) return '\u521a\u521a';
        if (mins < 60) return mins + '\u5206\u949f\u524d';
        var hours = Math.floor(mins / 60);
        if (hours < 24) return hours + '\u5c0f\u65f6\u524d';
        return Math.floor(hours / 24) + '\u5929\u524d';
    }

    function switchTab(tab, containerId) {
        currentTab = tab;
        render(containerId);
    }

    function accept(id, containerId) {
        MemoryBank.accept(id);
        render(containerId);
    }

    function reject(id, containerId) {
        MemoryBank.reject(id);
        render(containerId);
    }

    return {
        render: render,
        switchTab: switchTab,
        accept: accept,
        reject: reject
    };
})();
