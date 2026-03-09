// 运动Agent设置页交互逻辑

// 语音录制
let isRecording = false;

function toggleVoiceRecord() {
    const btn = document.getElementById('voiceBtn');
    const hint = document.querySelector('.voice-hint');
    
    if (!isRecording) {
        isRecording = true;
        btn.classList.add('recording');
        btn.innerHTML = '<i class="fas fa-stop"></i>';
        hint.textContent = '正在录音...点击停止';
        
        // 模拟录音3秒后自动停止
        setTimeout(() => {
            if (isRecording) {
                stopRecording();
            }
        }, 5000);
    } else {
        stopRecording();
    }
}

function stopRecording() {
    const btn = document.getElementById('voiceBtn');
    const hint = document.querySelector('.voice-hint');
    const textInput = document.getElementById('voiceText');
    
    isRecording = false;
    btn.classList.remove('recording');
    btn.innerHTML = '<i class="fas fa-microphone"></i>';
    hint.textContent = '点击开始说话';
    
    // 模拟AI转写结果
    textInput.value = '我打羽毛球大概有6年了，每周打两次左右，水平大概在业余中级，喜欢双打，一般晚上或周末有空。';
    
    // 触发AI提取
    setTimeout(() => {
        showAIExtractResult();
    }, 500);
}

// AI提取结果显示
function showAIExtractResult() {
    const result = document.getElementById('aiExtractResult');
    const items = document.getElementById('extractItems');
    
    result.style.display = 'block';
    items.innerHTML = `
        <span class="extract-tag">🏸 羽毛球</span>
        <span class="extract-tag">⏰ 6年经验</span>
        <span class="extract-tag">📅 每周1-2次</span>
        <span class="extract-tag">⭐ 业余中级</span>
        <span class="extract-tag">👥 偏好双打</span>
        <span class="extract-tag">🌙 晚上/周末</span>
    `;
    
    // 自动填充表单
    document.getElementById('yearsSlider').value = 6;
    updateSliderValue('years');
    
    // 选中频率按钮
    document.querySelectorAll('.freq-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector('.freq-btn[data-freq="2"]').classList.add('active');
    
    // 选中评分
    document.querySelectorAll('.rating-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector('.rating-btn[data-rating="4"]').classList.add('active');
}

// 滑块值更新
function updateSliderValue(type) {
    if (type === 'years') {
        const value = document.getElementById('yearsSlider').value;
        document.getElementById('yearsValue').textContent = value + '年';
    }
}

// 运动类型选择
document.querySelectorAll('.sport-type-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.sport-type-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    });
});

// 频率选择
document.querySelectorAll('.freq-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.freq-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    });
});

// 时间选择（多选）
document.querySelectorAll('.time-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        this.classList.toggle('active');
    });
});

// 评分选择
const ratingDescriptions = {
    1: '入门级：刚开始接触，正在学习基本规则',
    2: '初级：了解基本规则，动作还不熟练',
    3: '业余初级：能进行简单对打，技术还在提升',
    4: '业余中级：掌握基本技术，有稳定的打法风格',
    5: '业余高级：技术全面，能参加业余比赛',
    6: '半专业：接受过系统训练，有赛事经验',
    7: '专业级：专业运动员或教练水平'
};

document.querySelectorAll('.rating-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.rating-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        const rating = this.dataset.rating;
        document.getElementById('ratingDesc').textContent = ratingDescriptions[rating];
    });
});

// 视频上传
function triggerVideoUpload() {
    document.getElementById('videoInput').click();
}

function handleVideoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const placeholder = document.getElementById('uploadPlaceholder');
    const preview = document.getElementById('videoPreview');
    const video = document.getElementById('previewVideo');
    
    placeholder.style.display = 'none';
    preview.style.display = 'block';
    
    const url = URL.createObjectURL(file);
    video.src = url;
    
    // 模拟AI分析
    setTimeout(() => {
        showAIAnalysis();
    }, 2000);
}

function removeVideo(event) {
    event.stopPropagation();
    
    const placeholder = document.getElementById('uploadPlaceholder');
    const preview = document.getElementById('videoPreview');
    const video = document.getElementById('previewVideo');
    const analysis = document.getElementById('aiAnalysisResult');
    
    placeholder.style.display = 'flex';
    preview.style.display = 'none';
    video.src = '';
    analysis.style.display = 'none';
    
    document.getElementById('videoInput').value = '';
}

function showAIAnalysis() {
    const analysis = document.getElementById('aiAnalysisResult');
    analysis.style.display = 'block';
    analysis.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// 保存Agent
function saveAgent() {
    // 收集所有数据
    const sportType = document.querySelector('.sport-type-btn.active')?.dataset.sport;
    const years = document.getElementById('yearsSlider').value;
    const frequency = document.querySelector('.freq-btn.active')?.dataset.freq;
    const rating = document.querySelector('.rating-btn.active')?.dataset.rating;
    const times = Array.from(document.querySelectorAll('.time-btn.active')).map(b => b.dataset.time);
    const description = document.getElementById('voiceText').value;
    
    console.log('Saving agent:', { sportType, years, frequency, rating, times, description });
    
    alert('Agent 保存成功！\n\n你的运动搭子 Agent 已启用，\n将帮你匹配水平相当的运动伙伴。');
    
    // 返回个人页
    setTimeout(() => {
        location.href = 'profile.html';
    }, 1000);
}

// 文本输入监听（模拟AI实时提取）
document.getElementById('voiceText')?.addEventListener('input', function() {
    // 输入超过20个字后触发AI提取
    if (this.value.length > 20) {
        clearTimeout(this.extractTimer);
        this.extractTimer = setTimeout(() => {
            showAIExtractResult();
        }, 1000);
    }
});
