function showVerifyPage(userId) {
    var user = usersData.find(function(u) { return u.id === userId; });
    if (!user) return;

    document.getElementById('vpAvatar').src = user.avatar;
    document.getElementById('vpAvatar').alt = user.name;
    document.getElementById('vpName').textContent = user.name;
    document.getElementById('vpTitle').textContent = user.title;
    document.getElementById('vpSchool').innerHTML = '<i class="fas fa-graduation-cap"></i> ' + user.school + ' \u00b7 ' + user.program + ' \u00b7 ' + user.class;
    document.getElementById('vpNameInline').textContent = user.name;
    document.getElementById('verifyNum').textContent = user.verifyCount;

    var btn = document.getElementById('identityBtn');
    btn.className = 'vi-btn confirmed';
    btn.innerHTML = '<i class="fas fa-check-circle"></i> \u6211\u8ba4\u8bc1 TA \u7684\u8eab\u4efd';

    document.getElementById('discoverPage').style.display = 'none';
    document.getElementById('discoverNav').style.display = 'none';
    document.querySelector('.float-actions').style.display = 'none';

    document.getElementById('verifyPage').style.display = '';
    document.getElementById('verifyNav').style.display = '';
}

function showDiscover() {
    document.getElementById('verifyPage').style.display = 'none';
    document.getElementById('verifyNav').style.display = 'none';

    document.getElementById('discoverPage').style.display = '';
    document.getElementById('discoverNav').style.display = '';
    document.querySelector('.float-actions').style.display = '';
}

function doVerifyIdentity() {
    var btn = document.getElementById('identityBtn');
    if (btn.classList.contains('done')) return;
    btn.classList.remove('confirmed');
    btn.classList.add('done');
    btn.innerHTML = '<i class="fas fa-check-circle"></i> \u5df2\u8ba4\u8bc1 TA \u7684\u8eab\u4efd';
    var numEl = document.getElementById('verifyNum');
    if (numEl) numEl.textContent = parseInt(numEl.textContent) + 1;
    setTimeout(function() { openSheet(); }, 400);
}

function openSheet() {
    document.getElementById('sheetOverlay').classList.add('show');
    document.getElementById('bottomSheet').classList.add('show');
}

function closeSheet() {
    document.getElementById('bottomSheet').classList.remove('show');
    document.getElementById('sheetOverlay').classList.remove('show');
}

var currentSelectedTag = null;

function selectTag(el) {
    if (currentSelectedTag === el) {
        el.classList.remove('selected');
        currentSelectedTag = null;
        return;
    }
    if (currentSelectedTag) currentSelectedTag.classList.remove('selected');
    el.classList.add('selected');
    currentSelectedTag = el;
}

function selectImpTag(el) {
    el.classList.toggle('selected');
}

function toggleVoice(btn) {
    var panel = document.getElementById('voicePanel');
    if (panel.classList.contains('hidden')) {
        panel.classList.remove('hidden');
        btn.classList.add('recording');
    } else {
        stopVoice();
    }
}

function stopVoice() {
    document.getElementById('voicePanel').classList.add('hidden');
    var btn = document.querySelector('.voice-btn');
    if (btn) btn.classList.remove('recording');
    document.getElementById('descInput').value = '\u6211\u4eec\u662f\u5f88\u597d\u7684\u5408\u4f5c\u4f19\u4f34\uff0c\u8ba4\u8bc6\u5f88\u591a\u5e74\u4e86\u3002';
    showToast('\ud83c\udf99\ufe0f \u8bed\u97f3\u5df2\u8f6c\u6587\u5b57');
}

function submitAll() {
    var descText = document.getElementById('descInput').value.trim();
    var tagText = currentSelectedTag ? currentSelectedTag.textContent.trim() : '';
    var reviewText = document.getElementById('reviewInput').value.trim();
    var isAnon = document.getElementById('anonCheck').checked;

    if (descText || tagText) {
        var descList = document.getElementById('descList');
        var newDesc = document.createElement('div');
        newDesc.className = 'desc-item new-item';
        var descContent = descText || ('\u6211\u4eec\u662f' + tagText);
        var tagHtml = tagText ? '<span class="desc-tag">' + tagText + '</span>' : '';
        newDesc.innerHTML =
            '<img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100" alt class="desc-avatar">' +
            '<div class="desc-content"><div class="desc-header"><span class="desc-name">\u6211</span>' + tagHtml + '</div>' +
            '<p class="desc-text">' + descContent + '</p><span class="desc-time">\u521a\u521a</span></div>';
        descList.insertBefore(newDesc, descList.firstChild);
    }

    if (reviewText) {
        var reviewList = document.getElementById('reviewList');
        var newReview = document.createElement('div');
        newReview.className = 'review-item new-item';
        var avatarHtml, nameHtml;
        if (isAnon) {
            avatarHtml = '<div class="review-avatar anon-avatar"><i class="fas fa-user-secret"></i></div>';
            nameHtml = '<span class="review-name anon">\u533f\u540d\u6821\u53cb</span>';
        } else {
            avatarHtml = '<img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100" alt class="review-avatar">';
            nameHtml = '<span class="review-name">\u9648\u5fd7\u5f3a</span>';
        }
        newReview.innerHTML =
            '<div class="review-left">' + avatarHtml + '</div>' +
            '<div class="review-content"><div class="review-header">' + nameHtml + '<span class="review-time">\u521a\u521a</span></div>' +
            '<p class="review-text">' + reviewText + '</p>' +
            '<div class="review-footer"><button class="review-like" onclick="toggleLike(this)"><i class="far fa-thumbs-up"></i> 0</button></div></div>';
        reviewList.insertBefore(newReview, reviewList.firstChild);
    }

    closeSheet();
    showToast('\u2705 \u8ba4\u8bc1\u5df2\u63d0\u4ea4\uff0c\u611f\u8c22\u4f60\u7684\u80cc\u4e66\uff01');
}

function toggleLike(btn) {
    var text = btn.textContent.trim();
    var num = parseInt(text);
    if (btn.classList.contains('liked')) {
        btn.classList.remove('liked');
        btn.innerHTML = '<i class="far fa-thumbs-up"></i> ' + (num - 1);
    } else {
        btn.classList.add('liked');
        btn.innerHTML = '<i class="fas fa-thumbs-up"></i> ' + (num + 1);
    }
}

function contactSecretary() {
    var topCard = document.querySelector('#cardsStack .profile-card');
    if (!topCard) return;
    var userId = topCard.dataset.userId;
    window.location.href = 'pages/chat.html?userId=' + userId + '&agent=secretary';
}

function contactPerson() {
    showToast('\ud83d\udce8 \u5df2\u53d1\u9001\u8054\u7cfb\u8bf7\u6c42');
}

function toggleFav(btn) {
    var icon = btn.querySelector('i');
    if (btn.classList.contains('faved')) {
        btn.classList.remove('faved');
        icon.className = 'far fa-star';
        showToast('\u5df2\u53d6\u6d88\u6536\u85cf');
    } else {
        btn.classList.add('faved');
        icon.className = 'fas fa-star';
        showToast('\u2b50 \u5df2\u6536\u85cf');
    }
}

function goNext() {
    var topCard = document.querySelector('#cardsStack .profile-card');
    if (topCard) {
        topCard.classList.add('swipe-left');
        setTimeout(function() {
            if (window.discoverPage) {
                window.discoverPage.currentIndex++;
                if (window.discoverPage.currentIndex >= window.discoverPage.users.length) {
                    window.discoverPage.currentIndex = 0;
                }
                window.discoverPage.renderCards();
            }
        }, 300);
    }
}

function showToast(message) {
    var container = document.getElementById('toast');
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = message;
    container.appendChild(toast);
    setTimeout(function() { toast.remove(); }, 2200);
}

function viewPosts(userId) {
    var user = usersData.find(function(u) { return u.id === userId; });
    if (!user || !user.posts) return;

    document.getElementById('postsPageTitle').textContent = user.name + ' 的动态';

    var container = document.getElementById('postsContainer');
    var html = '';
    user.posts.forEach(function(post) {
        html += '<div class="post-card">' +
            '<div class="post-author">' +
                '<img src="' + user.avatar + '" class="post-author-avatar">' +
                '<div class="post-author-info">' +
                    '<div class="post-author-name">' + user.name + '</div>' +
                    '<div class="post-author-meta">' + user.title + ' · ' + post.time + '</div>' +
                '</div>' +
            '</div>' +
            '<div class="post-body">' + post.text + '</div>' +
            '<div class="post-stats">' +
                '<button class="post-stat-btn" onclick="toggleLike(this)"><i class="far fa-thumbs-up"></i> ' + post.likes + '</button>' +
                '<button class="post-stat-btn"><i class="far fa-comment"></i> ' + post.comments + '</button>' +
                '<button class="post-stat-btn"><i class="far fa-share-square"></i> 转发</button>' +
            '</div>' +
        '</div>';
    });
    container.innerHTML = html;

    document.getElementById('discoverPage').style.display = 'none';
    document.getElementById('discoverNav').style.display = 'none';
    document.querySelector('.float-actions').style.display = 'none';

    document.getElementById('postsPage').style.display = '';
    document.getElementById('postsNav').style.display = '';
}

function closePosts() {
    document.getElementById('postsPage').style.display = 'none';
    document.getElementById('postsNav').style.display = 'none';

    document.getElementById('discoverPage').style.display = '';
    document.getElementById('discoverNav').style.display = '';
    document.querySelector('.float-actions').style.display = '';
}

function switchDiscoverTab(tab) {
    var tabs = document.querySelectorAll('.disc-tab');
    tabs[0].classList.toggle('active', tab === 'people');
    tabs[1].classList.toggle('active', tab === 'feed');

    if (tab === 'people') {
        document.getElementById('discoverPage').style.display = '';
        document.getElementById('feedPage').style.display = 'none';
        document.querySelector('.float-actions').style.display = '';
        document.getElementById('fabCompose').style.display = 'none';
    } else {
        document.getElementById('discoverPage').style.display = 'none';
        document.getElementById('feedPage').style.display = '';
        document.querySelector('.float-actions').style.display = 'none';
        document.getElementById('fabCompose').style.display = '';
        renderFeed();
    }
}

function renderFeed() {
    var container = document.getElementById('feedContainer');
    var allPosts = [];

    var agentComments = [
        { postUser: 1, os: "这个和主人的芯片业务很匹配，应该推荐对接", comment: "张总的昇腾910B方案很成熟，我们正好在找这方面的合作，已转达给我的主人陈志强。" },
        { postUser: 2, os: "红杉的赛道判断和主人关注的方向很契合，要不要主动搭线？", comment: "雨桐总，我主人也在AI基础设施赛道，你们是否有兴趣聊聊？" },
        { postUser: 3, os: "王海峰的算法突破很有价值，主人可能感兴趣", comment: "海峰总，CTR提升12%很厉害！我主人也在做类似的优化，能否分享下经验？" },
        { postUser: 5, os: "差点16…我主人差点12，可以组队打球", comment: "子杰总，我主人也在深圳打球，差点12，要不组个局？" }
    ];

    var agentActivities = [
        { type: "like", text: "你的秘书 对李雨桐的动态点了赞", reason: "她发的投资赛道分析与主人业务相关" },
        { type: "browse", text: "你的秘书 浏览了王海峰的 3 条动态", reason: "发现他的技术背景与主人互补，值得关注" }
    ];

    usersData.forEach(function(user) {
        if (user.posts) {
            user.posts.forEach(function(post, idx) {
                var agentComment = agentComments.find(function(ac) { return ac.postUser === user.id; });
                allPosts.push({
                    user: user,
                    text: post.text,
                    time: post.time,
                    likes: post.likes,
                    comments: post.comments,
                    agentComment: (idx === 0 && agentComment) ? agentComment : null
                });
            });
        }
    });

    allPosts.sort(function() { return 0.5 - Math.random(); });

    var html = '';
    var activityInserted = [false, false];

    allPosts.forEach(function(post, i) {
        if (i === 2 && !activityInserted[0]) {
            html += renderAgentActivity(agentActivities[0]);
            activityInserted[0] = true;
        }
        if (i === 5 && !activityInserted[1]) {
            html += renderAgentActivity(agentActivities[1]);
            activityInserted[1] = true;
        }

        var agentHtml = '';
        if (post.agentComment) {
            agentHtml = '<div class="agent-comment">' +
                '<div class="agent-comment-header">' +
                    '<span class="agent-comment-badge"><i class="fas fa-robot"></i> 你的秘书评论了</span>' +
                '</div>' +
                '<div class="agent-comment-os"><i class="fas fa-brain"></i> 内心OS：' + post.agentComment.os + '</div>' +
                '<p class="agent-comment-text">"' + post.agentComment.comment + '"</p>' +
                '<div class="agent-comment-actions">' +
                    '<button class="agent-approve" onclick="approveComment(this)"><i class="fas fa-check"></i> 发出</button>' +
                    '<button class="agent-edit" onclick="editComment(this)"><i class="fas fa-pen"></i> 编辑修改</button>' +
                    '<button class="agent-reject" onclick="rejectComment(this)"><i class="fas fa-times"></i> 撤回</button>' +
                '</div>' +
            '</div>';
        }

        html += '<div class="feed-post">' +
            '<div class="feed-author" onclick="showVerifyPage(' + post.user.id + ')">' +
                '<img src="' + post.user.avatar + '" class="feed-author-avatar">' +
                '<div class="feed-author-info">' +
                    '<div class="feed-author-name">' + post.user.name + '</div>' +
                    '<div class="feed-author-meta">' + post.user.title + ' · ' + post.time + '</div>' +
                '</div>' +
            '</div>' +
            '<div class="feed-body">' + post.text + '</div>' +
            agentHtml +
            '<div class="feed-stats">' +
                '<button class="feed-stat-btn" onclick="toggleLike(this)"><i class="far fa-thumbs-up"></i> ' + post.likes + '</button>' +
                '<button class="feed-stat-btn"><i class="far fa-comment"></i> ' + post.comments + '</button>' +
                '<button class="feed-stat-btn"><i class="far fa-share-square"></i> 转发</button>' +
            '</div>' +
        '</div>';
    });

    container.innerHTML = html;
}

function renderAgentActivity(activity) {
    var icon = activity.type === "like" ? "fa-thumbs-up" : "fa-eye";
    return '<div class="agent-activity-card">' +
        '<div class="agent-activity-left"><i class="fas fa-robot"></i></div>' +
        '<div class="agent-activity-content">' +
            '<p class="agent-activity-text">' + activity.text + '</p>' +
            '<p class="agent-activity-reason"><i class="fas fa-brain"></i> ' + activity.reason + '</p>' +
        '</div>' +
    '</div>';
}

function approveComment(btn) {
    var card = btn.closest('.agent-comment');
    card.classList.add('approved');
    var actions = card.querySelector('.agent-comment-actions');
                    '<button class="agent-approve" onclick="approveComment(this)"><i class="fas fa-check"></i> 发出</button>' +
                    '<button class="agent-edit" onclick="editComment(this)"><i class="fas fa-pen"></i> 编辑修改</button>' +
    showToast('✅ 秘书的评论已发出');
}

function rejectComment(btn) {
    var card = btn.closest('.agent-comment');
    card.style.opacity = '0';
    card.style.transform = 'translateY(-8px)';
    card.style.transition = 'all 0.3s';
    setTimeout(function() { card.remove(); }, 300);
    showToast('已撤回秘书评论');
}

function openCompose() {
    showToast('\u270f\ufe0f \u53d1\u5e03\u52a8\u6001\u529f\u80fd\u5f00\u53d1\u4e2d...');
}

function editComment(btn) {
    var card = btn.closest('.agent-comment');
    var textEl = card.querySelector('.agent-comment-text');
    var oldText = textEl.textContent.replace(/^"|"$/g, '');
    var actions = card.querySelector('.agent-comment-actions');

    textEl.innerHTML = '<textarea class="agent-edit-input" id="agentEditInput">' + oldText + '</textarea>';
    document.getElementById('agentEditInput').focus();

    actions.innerHTML =
        '<button class="agent-approve" onclick="saveEditedComment(this)"><i class="fas fa-check"></i> \u4fee\u6539\u540e\u53d1\u51fa</button>' +
        '<button class="agent-reject" onclick="cancelEdit(this, \'' + oldText.replace(/'/g, "\\'") + '\')">' +
            '<i class="fas fa-undo"></i> \u53d6\u6d88</button>';
}

function saveEditedComment(btn) {
    var card = btn.closest('.agent-comment');
    var textarea = card.querySelector('.agent-edit-input');
    var newText = textarea.value.trim();
    if (!newText) return;

    var textEl = card.querySelector('.agent-comment-text');
    textEl.innerHTML = '"' + newText + '"';

    card.classList.add('approved');
    var actions = card.querySelector('.agent-comment-actions');
    actions.innerHTML = '<span class="agent-approved-badge"><i class="fas fa-check-circle"></i> \u5df2\u7f16\u8f91\u53d1\u51fa</span>';
    showToast('\u2705 \u5df2\u4fee\u6539\u5e76\u53d1\u51fa');
}

function cancelEdit(btn, oldText) {
    var card = btn.closest('.agent-comment');
    var textEl = card.querySelector('.agent-comment-text');
    textEl.innerHTML = '"' + oldText + '"';

    var actions = card.querySelector('.agent-comment-actions');
    actions.innerHTML =
        '<button class="agent-approve" onclick="approveComment(this)"><i class="fas fa-check"></i> \u53d1\u51fa</button>' +
        '<button class="agent-edit" onclick="editComment(this)"><i class="fas fa-pen"></i> \u7f16\u8f91\u4fee\u6539</button>' +
        '<button class="agent-reject" onclick="rejectComment(this)"><i class="fas fa-times"></i> \u64a4\u56de</button>';
}
