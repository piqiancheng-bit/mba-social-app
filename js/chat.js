class ChatPage {
    constructor() {
        this.chatMessages = document.getElementById('chatMessages');
        this.messageInput = document.getElementById('messageInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.targetAvatar = document.getElementById('targetAvatar');
        this.targetName = document.getElementById('targetName');
        this.targetStatus = document.getElementById('targetStatus');
        this.agentCardName = document.getElementById('agentCardName');
        this.agentCardDesc = document.getElementById('agentCardDesc');
        this.quickReplies = document.getElementById('quickReplies');
        this.currentUser = null;
        this.agentType = 'secretary';
        this.messageCount = 0;
        this.init();
    }

    init() {
        this.parseUrlParams();
        this.loadUserData();
        this.bindEvents();
        this.loadInitialMessages();
    }

    parseUrlParams() {
        var params = new URLSearchParams(window.location.search);
        var userId = parseInt(params.get('userId')) || 1;
        this.agentType = params.get('agent') || 'secretary';
        this.currentUser = usersData.find(function(u) { return u.id === userId; }) || usersData[0];
    }

    loadUserData() {
        if (!this.currentUser) return;
        var user = this.currentUser;
        var agent = user.agents.find(function(a) { return a.type === 'secretary'; }) || user.agents[0];
        this.targetAvatar.src = user.avatar;
        this.targetAvatar.alt = user.name;
        this.targetName.textContent = user.name + '\u7684' + agent.name;
        this.targetStatus.textContent = agent.status;
        this.agentCardName.textContent = user.name + '\u7684' + agent.name;
        this.agentCardDesc.textContent = '\u57fa\u4e8e' + user.name + '\u6388\u6743\u4fe1\u606f\u8bad\u7ec3\u7684AI\u5546\u52a1\u52a9\u624b\uff0c\u53ef\u4ee3\u8868\u7528\u6237\u8fdb\u884c\u521d\u6b65\u6c9f\u901a';
    }

    bindEvents() {
        var self = this;
        this.sendBtn.addEventListener('click', function() { self.sendMessage(); });
        this.messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') self.sendMessage();
        });
    }

    loadInitialMessages() {
        var self = this;
        var user = this.currentUser;

        this.addSystemMessage('\u4f60\u6b63\u5728\u4e0e ' + user.name + ' \u7684\u79d8\u4e66Agent\u5bf9\u8bdd\uff0cAgent\u57fa\u4e8e\u7528\u6237\u6388\u6743\u4fe1\u606f\u56de\u7b54');

        var msgs = [
            '\u60a8\u597d\uff01\u6211\u662f' + user.name + '\u7684\u5546\u52a1\u79d8\u4e66\u3002',
            user.name + '\u76ee\u524d\u5728' + user.title + '\uff0c' + user.school + ' ' + user.program + '\u5c31\u8bfb\u3002',
            user.aiSummary
        ];

        msgs.forEach(function(msg, i) {
            setTimeout(function() {
                self.addMessage(msg, 'received');
                if (i === msgs.length - 1) {
                    setTimeout(function() { self.showAgentReport(); }, 800);
                }
            }, (i + 1) * 800);
        });
    }

    showAgentReport() {
        var user = this.currentUser;
        var reportHtml = '<div class="agent-report">' +
            '<div class="report-header"><i class="fas fa-clipboard-list"></i> \u79d8\u4e66\u5de5\u4f5c\u6c47\u62a5</div>' +
            '<div class="report-items">' +
                '<div class="report-item"><i class="fas fa-eye"></i> \u5df2\u6d4f\u89c8 ' + user.name + ' \u7684 ' + (user.posts ? user.posts.length : 0) + ' \u6761\u52a8\u6001</div>' +
                '<div class="report-item"><i class="fas fa-search"></i> \u5206\u6790\u4e86 TA \u7684\u4e1a\u52a1\u80cc\u666f\u4e0e\u4f60\u7684\u5339\u914d\u5ea6</div>' +
                '<div class="report-item match"><i class="fas fa-check-circle"></i> \u5339\u914d\u5ea6\uff1a<strong>' + user.connectionWeight + '%</strong>\uff0c\u5728\u300c' + user.tags[0] + '\u300d\u9886\u57df\u6709\u5408\u4f5c\u53ef\u80fd</div>' +
            '</div>' +
        '</div>';
        this.addRichMessage(reportHtml, 'received');

        var self = this;

        if (typeof captureMemory === 'function') {
            setTimeout(function() {
                captureMemory(
                    user.name + '\uff08' + user.title + '\uff09\u4e0e\u4f60\u5728\u300c' + user.tags[0] + '\u300d\u9886\u57df\u5339\u914d\u5ea6 ' + user.connectionWeight + '%\uff0c\u6709\u5408\u4f5c\u6f5c\u529b',
                    '\u804a\u5929',
                    user.name + '\u7684\u79d8\u4e66'
                );
            }, 2000);
        }
        setTimeout(function() { self.showAgentDialog(); }, 1200);
    }

    showAgentDialog() {
        var user = this.currentUser;
        var dialogHtml = '<div class="agent-dialog">' +
            '<div class="dialog-header"><i class="fas fa-comments"></i> Agent\u2194Agent \u5bf9\u8bdd\u8bb0\u5f55</div>' +
            '<div class="dialog-log">' +
                '<div class="dialog-msg mine"><span class="dialog-role">\u4f60\u7684\u79d8\u4e66</span><p>\u6211\u4e3b\u4eba\u5728' + user.tags[0] + '\u9886\u57df\u6709\u5408\u4f5c\u9700\u6c42\uff0c\u4f60\u4e3b\u4eba\u76ee\u524d\u7684\u4e1a\u52a1\u91cd\u70b9\u662f\u4ec0\u4e48\uff1f</p></div>' +
                '<div class="dialog-msg theirs"><span class="dialog-role">' + user.name + '\u7684\u79d8\u4e66</span><p>' + user.aiSummary + '</p></div>' +
                '<div class="dialog-msg mine"><span class="dialog-role">\u4f60\u7684\u79d8\u4e66</span><p>\u770b\u8d77\u6765\u5f88\u5339\u914d\uff01\u6211\u4e3b\u4eba\u64c5\u957f\u7684\u65b9\u5411\u6b63\u597d\u80fd\u4e92\u8865\uff0c\u5efa\u8bae\u5b89\u6392\u4e00\u6b21\u6df1\u5165\u4ea4\u6d41\u3002</p></div>' +
                '<div class="dialog-msg theirs"><span class="dialog-role">' + user.name + '\u7684\u79d8\u4e66</span><p>\u6211\u4e3b\u4eba\u5bf9\u8fd9\u4e2a\u65b9\u5411\u4e5f\u5f88\u611f\u5174\u8da3\uff0c\u53ef\u4ee5\u5148\u804a\u804a\u3002</p></div>' +
            '</div>' +
            '<div class="dialog-summary"><i class="fas fa-lightbulb"></i> \u7ed3\u8bba\uff1a\u53cc\u65b9\u79d8\u4e66\u8ba4\u4e3a\u5728\u300c' + user.tags[0] + '\u300d\u9886\u57df\u6709\u5408\u4f5c\u7a7a\u95f4\uff0c\u5efa\u8bae\u8fdb\u4e00\u6b65\u6c9f\u901a</div>' +
        '</div>';
        this.addRichMessage(dialogHtml, 'received');

        this.addMessage('\u8bf7\u95ee\u60a8\u60f3\u4e86\u89e3\u54ea\u65b9\u9762\u7684\u4fe1\u606f\uff1f\u6216\u8005\u60a8\u53ef\u4ee5\u5148\u4ecb\u7ecd\u4e00\u4e0b\u60a8\u7684\u9700\u6c42\uff0c\u6211\u6765\u5224\u65ad\u662f\u5426\u6709\u5408\u4f5c\u53ef\u80fd\u3002', 'received');

        this.setQuickReplies([
            { text: '\u5e2e\u6211\u7ea6 TA \u804a\u804a', icon: 'fa-calendar-check' },
            { text: '\u8be6\u7ec6\u4ecb\u7ecd\u4e00\u4e0b\u4e1a\u52a1', icon: 'fa-briefcase' },
            { text: 'TA \u6700\u8fd1\u5728\u5173\u6ce8\u4ec0\u4e48', icon: 'fa-search' },
            { text: '\u6709\u54ea\u4e9b\u5408\u4f5c\u6848\u4f8b', icon: 'fa-handshake' }
        ]);
    }

    setQuickReplies(replies) {
        var html = '';
        replies.forEach(function(r) {
            html += '<button class="quick-reply-btn" onclick="sendQuickReply(\'' + r.text.replace(/'/g, "\\'") + '\'")><i class="fas ' + r.icon + '"></i> ' + r.text + '</button>';
        });
        this.quickReplies.innerHTML = html;
    }

    addSystemMessage(text) {
        var el = document.createElement('div');
        el.className = 'system-message';
        el.innerHTML = '<span>' + text + '</span>';
        this.chatMessages.appendChild(el);
    }

    addMessage(text, type) {
        var msg = document.createElement('div');
        msg.className = 'message ' + type;
        var avatarHTML = type === 'received'
            ? '<div class="message-avatar agent"><i class="fas fa-robot"></i></div>'
            : '<div class="message-avatar"><img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100" alt="Me"></div>';
        msg.innerHTML = avatarHTML +
            '<div class="message-content">' +
                '<div class="message-bubble">' + text + '</div>' +
                '<span class="message-time">' + this.getCurrentTime() + '</span>' +
            '</div>';
        this.chatMessages.appendChild(msg);
        this.scrollToBottom();
    }

    addRichMessage(html, type) {
        var msg = document.createElement('div');
        msg.className = 'message ' + type;
        var avatarHTML = '<div class="message-avatar agent"><i class="fas fa-robot"></i></div>';
        msg.innerHTML = avatarHTML +
            '<div class="message-content">' +
                '<div class="message-bubble rich">' + html + '</div>' +
                '<span class="message-time">' + this.getCurrentTime() + '</span>' +
            '</div>';
        this.chatMessages.appendChild(msg);
        this.scrollToBottom();
    }

    sendMessage() {
        var text = this.messageInput.value.trim();
        if (!text) return;
        this.addMessage(text, 'sent');
        this.messageInput.value = '';
        this.messageCount++;
        this.showTypingIndicator();
        var self = this;
        setTimeout(function() {
            self.hideTypingIndicator();
            self.generateAIResponse(text);
        }, 1200 + Math.random() * 800);
    }

    generateAIResponse(userMessage) {
        var user = this.currentUser;
        var self = this;

        if (userMessage.indexOf('\u7ea6') >= 0 || userMessage.indexOf('\u804a\u804a') >= 0) {
            this.addMessage('\u597d\u7684\uff01\u6211\u5df2\u7ecf\u5411' + user.name + '\u7684\u79d8\u4e66\u53d1\u8d77\u4e86\u7ea6\u89c1\u8bf7\u6c42\u3002\u5bf9\u65b9\u79d8\u4e66\u786e\u8ba4\u540e\uff0c\u6211\u4f1a\u5e2e\u60a8\u4eec\u62c9\u4e00\u4e2a\u5fae\u4fe1\u7fa4\u3002', 'received');
            setTimeout(function() {
                self.addRichMessage(
                    '<div class="match-hint">' +
                        '<div class="match-hint-header"><i class="fas fa-calendar-check"></i> <span>\u7ea6\u89c1\u8bf7\u6c42\u5df2\u53d1\u9001</span></div>' +
                        '<div class="match-hint-content">\u5bf9\u65b9\u79d8\u4e66\u6b63\u5728\u786e\u8ba4' + user.name + '\u7684\u65f6\u95f4\u5b89\u6392\uff0c\u9884\u8ba1 2 \u5c0f\u65f6\u5185\u7ed9\u60a8\u53cd\u9988\u3002</div>' +
                    '</div>', 'received');
                self.setQuickReplies([
                    { text: '\u6211\u5e0c\u671b\u7ebf\u4e0b\u89c1\u9762', icon: 'fa-coffee' },
                    { text: '\u5148\u89c6\u9891\u901a\u8bdd\u5c31\u597d', icon: 'fa-video' }
                ]);
            }, 1000);
                if (typeof captureMemory === 'function') {
                    captureMemory(
                        '\u5df2\u5411' + user.name + '\u7684\u79d8\u4e66\u53d1\u8d77\u7ea6\u89c1\u8bf7\u6c42\uff0c\u7b49\u5f85\u786e\u8ba4\u4e2d',
                        '\u804a\u5929',
                        user.name + '\u7684\u79d8\u4e66'
                    );
                }
            return;
        }

        if (userMessage.indexOf('\u4e1a\u52a1') >= 0 || userMessage.indexOf('\u4ecb\u7ecd') >= 0) {
            this.addMessage(user.name + '\u76ee\u524d\u4e3b\u8981\u8d1f\u8d23' + user.tags.join('\u3001') + '\u7b49\u65b9\u5411\u3002', 'received');
            setTimeout(function() {
                self.addMessage(user.aiSummary + '\n\n\u5982\u679c\u60a8\u5728\u8fd9\u4e9b\u65b9\u9762\u6709\u9700\u6c42\uff0c\u6211\u53ef\u4ee5\u5e2e\u60a8\u5b89\u6392\u4e00\u6b21\u6df1\u5165\u4ea4\u6d41\u3002', 'received');
            }, 800);
                if (typeof captureMemory === 'function') {
                    setTimeout(function() {
                        captureMemory(
                            user.name + '\u4e3b\u8425\u4e1a\u52a1\uff1a' + user.tags.join('\u3001') + '\u3002' + user.aiSummary,
                            '\u804a\u5929',
                            user.name + '\u7684\u79d8\u4e66'
                        );
                    }, 1500);
                }
            return;
        }

        if (userMessage.indexOf('\u5173\u6ce8') >= 0 || userMessage.indexOf('\u6700\u8fd1') >= 0) {
            var latestPost = (user.posts && user.posts[0]) ? user.posts[0].text : '\u6682\u65e0\u52a8\u6001';
            this.addMessage(user.name + '\u6700\u8fd1\u53d1\u5e03\u7684\u52a8\u6001\uff1a\n\n\u300c' + latestPost + '\u300d\n\n\u770b\u8d77\u6765 TA \u5bf9\u8fd9\u4e2a\u65b9\u5411\u5f88\u4e0a\u5fc3\u3002', 'received');
            return;
        }

        if (userMessage.indexOf('\u6848\u4f8b') >= 0 || userMessage.indexOf('\u5408\u4f5c') >= 0) {
            this.addMessage('\u636e\u6211\u6240\u77e5\uff0c' + user.name + '\u8fd1\u671f\u5728\u300c' + user.tags[0] + '\u300d\u9886\u57df\u6709\u591a\u4e2a\u6210\u529f\u5408\u4f5c\u6848\u4f8b\u3002\u5177\u4f53\u7ec6\u8282\u6d89\u53ca\u4fdd\u5bc6\uff0c\u5efa\u8bae\u60a8\u76f4\u63a5\u548c' + user.name + '\u4ea4\u6d41\u3002\u9700\u8981\u6211\u5e2e\u60a8\u7ea6 TA \u5417\uff1f', 'received');
            self.setQuickReplies([
                { text: '\u597d\u7684\uff0c\u5e2e\u6211\u7ea6', icon: 'fa-calendar-check' },
                { text: '\u6211\u518d\u8003\u8651\u4e00\u4e0b', icon: 'fa-clock' }
            ]);
            return;
        }

        var responses = [
            '\u611f\u8c22\u60a8\u7684\u5206\u4eab\uff01\u6839\u636e\u60a8\u7684\u63cf\u8ff0\uff0c\u6211\u89c9\u5f97\u60a8\u548c' + user.name + '\u5728\u300c' + user.tags[0] + '\u300d\u65b9\u5411\u4e0a\u53ef\u80fd\u6709\u5f88\u597d\u7684\u5408\u4f5c\u57fa\u7840\u3002',
            user.name + '\u4e4b\u524d\u4e5f\u63d0\u5230\u8fc7\u5bf9\u8fd9\u4e2a\u9886\u57df\u5f88\u611f\u5174\u8da3\u3002\u6211\u53ef\u4ee5\u5e2e\u60a8\u4e24\u4f4d\u5b89\u6392\u4e00\u6b21\u6df1\u5165\u4ea4\u6d41\uff0c\u60a8\u89c9\u5f97\u5982\u4f55\uff1f',
            '\u8fd9\u4e2a\u65b9\u5411\u786e\u5b9e\u4e0e' + user.name + '\u7684\u4e1a\u52a1\u76f8\u5173\u3002\u8981\u4e0d\u8981\u6211\u8ba9\u60a8\u7684\u79d8\u4e66\u548c' + user.name + '\u7684\u79d8\u4e66\u5148\u804a\u4e00\u8f6e\uff0c\u63a2\u7d22\u4e00\u4e0b\u5177\u4f53\u5408\u4f5c\u70b9\uff1f'
        ];
        this.addMessage(responses[Math.floor(Math.random() * responses.length)], 'received');

        if (this.messageCount >= 2 && Math.random() > 0.5) {
            setTimeout(function() {
                self.addRichMessage(
                    '<div class="match-hint">' +
                        '<div class="match-hint-header"><i class="fas fa-sparkles"></i> <span>AI \u5339\u914d\u53d1\u73b0</span></div>' +
                        '<div class="match-hint-content">\u901a\u8fc7\u5206\u6790\u60a8\u7684\u9700\u6c42\u548c' + user.name + '\u7684\u80cc\u666f\uff0c\u53d1\u73b0\u4f60\u4eec\u5728\u300c' + user.tags[0] + '\u300d\u9886\u57df\u5b58\u5728\u6f5c\u5728\u7684\u5408\u4f5c\u673a\u4f1a\u3002\u5efa\u8bae\u521b\u5efa\u4e00\u4e2a\u5408\u4f5c\u9879\u76ee\uff0c\u5e73\u53f0\u53ef\u4ee5\u5e2e\u4f60\u4eec\u62c9\u4e00\u4e2a\u5fae\u4fe1\u7fa4\u3002</div>' +
                        '<button class="match-action-btn" onclick="createProject()">\u521b\u5efa\u5408\u4f5c\u9879\u76ee</button>' +
                    '</div>', 'received');
            }, 1200);
        }
    }

    showTypingIndicator() {
        var el = document.createElement('div');
        el.className = 'message received';
        el.id = 'typingIndicator';
        el.innerHTML = '<div class="message-avatar agent"><i class="fas fa-robot"></i></div>' +
            '<div class="typing-indicator"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>';
        this.chatMessages.appendChild(el);
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        var el = document.getElementById('typingIndicator');
        if (el) el.remove();
    }

    getCurrentTime() {
        var now = new Date();
        return now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    }

    scrollToBottom() {
        var el = this.chatMessages;
        el.scrollTop = el.scrollHeight;
    }
}

function sendQuickReply(text) {
    document.getElementById('messageInput').value = text;
    document.getElementById('sendBtn').click();
}

function toggleAgentCard() {
    var card = document.getElementById('agentInfoCard');
    card.classList.toggle('collapsed');
    var btn = card.querySelector('.collapse-btn i');
    btn.className = card.classList.contains('collapsed') ? 'fas fa-chevron-down' : 'fas fa-chevron-up';
}

function createProject() {
    alert('\u5373\u5c06\u8df3\u8f6c\u5230\u9879\u76ee\u521b\u5efa\u9875\u9762...\n\n\u521b\u5efa\u540e\u5e73\u53f0\u5c06\u81ea\u52a8\u4e3a\u4f60\u4eec\u62c9\u5efa\u5fae\u4fe1\u7fa4\u3002');
}

document.addEventListener('DOMContentLoaded', function() {
    new ChatPage();
});
