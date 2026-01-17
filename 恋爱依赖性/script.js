document.addEventListener('DOMContentLoaded', () => {
    /* ========= 屏幕切换 ========= */
    const inviteScreen = document.getElementById('inviteScreen');
    const questionScreen = document.getElementById('questionScreen');
    const resultScreen = document.getElementById('resultScreen');
    
    /* ========= 邀请码验证 ========= */
    const inviteInput = document.getElementById('inviteInput');
    const inviteBtn = document.getElementById('inviteBtn');
    const inviteError = document.getElementById('inviteError');
    
    const validInviteCodes = [
      "VIP2026A",
      "LOVE2026",
      "HAPPY2026",
      "TEST2026",
      "RELATIONSHIP"
    ];
    
    inviteBtn.addEventListener('click', () => {
      const code = inviteInput.value.trim().toUpperCase();
      
      if (!code) {
        showError("请输入邀请码");
        return;
      }
      
      if (!validInviteCodes.includes(code)) {
        showError("邀请码无效，请使用提供的试用邀请码");
        return;
      }
      
      // 成功验证，切换到问题页面
      switchScreen(questionScreen);
      loadQuestion();
    });
    
    // 按回车键提交邀请码
    inviteInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        inviteBtn.click();
      }
    });
    
    function showError(message) {
      inviteError.textContent = message;
      inviteError.classList.add('show');
      
      // 3秒后自动隐藏错误信息
      setTimeout(() => {
        inviteError.classList.remove('show');
      }, 3000);
    }
    
    /* ========= 题库 ========= */
    const questions = [
      "当对方没有及时回复你时，你会感到不安吗？",
      "你会反复确认对方是否还喜欢你吗？",
      "你是否害怕被对方忽视或取代？",
      "对方情绪变化会明显影响你的心情吗？",
      "你会因为小事担心关系出问题吗？",
      "你是否需要频繁确认来获得安心？",
      "你会过度解读对方的一些行为吗？",
      "你是否害怕表达真实需求？",
      "你会压抑情绪以维持关系吗？",
      "你会担心自己不够好而被离开吗？",
      "你会因对方冷淡而自责吗？",
      "你是否害怕冲突？",
      "你会为了关系牺牲边界吗？",
      "你是否难以独处？",
      "你是否过度依赖伴侣？",
      "你是否容易患得患失？",
      "你会不断回想争执细节吗？",
      "你是否害怕被抛弃？",
      "你会把安全感完全寄托在对方身上吗？",
      "你是否对关系缺乏确定感？",
      "你是否容易焦虑？",
      "你是否担心未来？",
      "你是否难以信任？",
      "你是否渴望更多关注？",
      "你是否需要不断被证明重要？",
      "你是否难以放松？",
      "你是否害怕失去？",
      "你是否容易情绪波动？",
      "你是否担心关系突然结束？",
      "你是否在恋爱中感到不安？"
    ];
    
    let currentQuestionIndex = 0;
    let userAnswers = new Array(questions.length).fill(0);
    let score = 0;
    
    // 获取DOM元素
    const questionText = document.getElementById('questionText');
    const progressText = document.getElementById('progressText');
    const progressFill = document.getElementById('progressFill');
    const currentQuestionEl = document.getElementById('currentQuestion');
    const currentIndexEl = document.getElementById('currentIndex');
    const totalQuestionsEl = document.getElementById('totalQuestions');
    const options = document.querySelectorAll('.option');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    // 设置总问题数
    totalQuestionsEl.textContent = questions.length;
    
    function loadQuestion() {
      // 更新问题文本
      questionText.textContent = questions[currentQuestionIndex];
      
      // 更新进度
      const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
      progressFill.style.width = `${progress}%`;
      progressText.textContent = `已完成 ${Math.round(progress)}%`;
      
      // 更新问题编号
      currentQuestionEl.textContent = currentQuestionIndex + 1;
      currentIndexEl.textContent = currentQuestionIndex + 1;
      
      // 更新选项状态
      updateOptionSelection();
      
      // 更新按钮状态
      updateButtonState();
    }
    
    function updateOptionSelection() {
      const currentAnswer = userAnswers[currentQuestionIndex];
      
      options.forEach(option => {
        const value = parseInt(option.dataset.value);
        
        if (value === currentAnswer) {
          option.classList.add('selected');
        } else {
          option.classList.remove('selected');
        }
      });
    }
    
    function updateButtonState() {
      // 上一题按钮：如果当前是第一题，则禁用
      prevBtn.disabled = currentQuestionIndex === 0;
      
      // 下一题按钮：如果当前题目未选择答案，则禁用
      const currentAnswer = userAnswers[currentQuestionIndex];
      nextBtn.disabled = currentAnswer === 0;
      
      // 如果是最后一题，修改下一题按钮文字
      if (currentQuestionIndex === questions.length - 1) {
        nextBtn.innerHTML = '<span>完成测试</span><i class="fas fa-flag-checkered"></i>';
      } else {
        nextBtn.innerHTML = '<span>下一题</span><i class="fas fa-arrow-right"></i>';
      }
    }
    
    // 选项点击事件
    options.forEach(option => {
      option.addEventListener('click', () => {
        const value = parseInt(option.dataset.value);
        
        // 保存答案
        userAnswers[currentQuestionIndex] = value;
        
        // 更新选项状态
        updateOptionSelection();
        
        // 更新按钮状态（启用下一题按钮）
        updateButtonState();
        
        // 如果是最后一题且选择了答案，自动启用完成按钮
        if (currentQuestionIndex === questions.length - 1 && value > 0) {
          nextBtn.disabled = false;
        }
      });
    });
    
    // 上一题按钮点击事件
    prevBtn.addEventListener('click', () => {
      if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
      }
    });
    
    // 下一题按钮点击事件
    nextBtn.addEventListener('click', () => {
      // 如果当前是最后一题，则显示结果
      if (currentQuestionIndex === questions.length - 1) {
        calculateScore();
        showResult();
      } else {
        // 否则进入下一题
        currentQuestionIndex++;
        loadQuestion();
      }
    });
    
    // 按回车键也可以进入下一题
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && questionScreen.classList.contains('active')) {
        const currentAnswer = userAnswers[currentQuestionIndex];
        if (currentAnswer > 0 && !nextBtn.disabled) {
          nextBtn.click();
        }
      }
    });
    
    /* ========= 计算分数 ========= */
    function calculateScore() {
      score = userAnswers.reduce((total, answer) => total + answer, 0);
    }
    
    /* ========= 显示结果 ========= */
    function showResult() {
      // 计算分数和百分比
      const maxScore = questions.length * 4;
      const percentage = (score / maxScore) * 100;
      
      // 更新分数显示
      const scoreValue = document.getElementById('scoreValue');
      scoreValue.textContent = score;
      
      // 动画效果显示分数
      let animatedScore = 0;
      const increment = score / 50; // 分50步完成动画
      
      const scoreAnimation = setInterval(() => {
        animatedScore += increment;
        if (animatedScore >= score) {
          animatedScore = score;
          clearInterval(scoreAnimation);
        }
        scoreValue.textContent = Math.round(animatedScore);
      }, 20);
      
      // 根据分数确定结果等级
      const resultTitle = document.getElementById('resultTitle');
      const resultLevel = document.getElementById('resultLevel');
      const resultDesc = document.getElementById('resultDesc');
      const resultDetails = document.getElementById('resultDetails');
      
      let level, title, description, details;
      
      if (percentage < 45) {
        level = "安全感偏低";
        title = "你的恋爱安全感偏低";
        description = "你在亲密关系中容易感到不安和焦虑，可能过度关注伴侣的行为和反应。这可能导致您在关系中感到压力，甚至影响到日常情绪。建议关注自我价值感建立，学习情感边界设置。";
        details = [
          "您可能在关系中过度敏感，容易因小事感到不安",
          "您可能过度依赖伴侣的认可来获得自我价值感",
          "建议练习自我安抚技巧，减少对伴侣反应的过度关注",
          "考虑与伴侣开放沟通您的不安全感来源"
        ];
      } else if (percentage < 70) {
        level = "安全感中等";
        title = "你的恋爱安全感处于中等水平";
        description = "您在大多数时候能够在关系中保持平衡，但在压力情境或特定触发点下仍会感到焦虑。您有能力维持健康关系，但某些情境可能考验您的安全感。";
        details = [
          "您总体上能保持关系平衡，但某些情境可能引发焦虑",
          "您有一定自我调节能力，但仍有提升空间",
          "建议识别触发不安全感的特定情境",
          "学习更有效的沟通方式表达您的需求和担忧"
        ];
      } else {
        level = "安全感较高";
        title = "你的恋爱安全感较高";
        description = "您能够在亲密关系中保持情绪稳定，既信任伴侣也尊重自己的感受。您有健康的依恋模式，能够在关系中既保持亲密又维持个人边界。";
        details = [
          "您具有健康的依恋模式，能在关系中保持平衡",
          "您既信任伴侣也尊重自己的情感需求",
          "您有能力建立稳定而互相尊重的关系",
          "继续保持开放沟通和自我觉察有助于关系长期发展"
        ];
      }
      
      // 更新结果内容
      resultTitle.textContent = title;
      resultLevel.textContent = level;
      resultDesc.textContent = description;
      
      // 清空并添加详细要点
      resultDetails.innerHTML = '';
      details.forEach(detail => {
        const li = document.createElement('li');
        li.textContent = detail;
        resultDetails.appendChild(li);
      });
      
      // 切换到结果页面
      switchScreen(resultScreen);
    }
    
    /* ========= 重新测试 ========= */
    const restartBtn = document.getElementById('restartBtn');
    restartBtn.addEventListener('click', () => {
      // 重置所有数据
      currentQuestionIndex = 0;
      userAnswers = new Array(questions.length).fill(0);
      score = 0;
      
      // 切换到邀请页面
      switchScreen(inviteScreen);
      
      // 清空邀请码输入
      inviteInput.value = '';
      
      // 重置进度条
      progressFill.style.width = '0%';
    });
    
    /* ========= 分享功能 ========= */
    const shareBtn = document.getElementById('shareBtn');
    shareBtn.addEventListener('click', () => {
      // 简单分享功能
      if (navigator.share) {
        navigator.share({
          title: '我的恋爱安全感测试结果',
          text: `我在恋爱安全感测试中获得了${score}分，快来测试你的恋爱安全感吧！`,
          url: window.location.href
        });
      } else {
        // 备用方案：复制到剪贴板
        const shareText = `我的恋爱安全感测试结果：${score}分\n测试链接：${window.location.href}`;
        navigator.clipboard.writeText(shareText).then(() => {
          alert('结果已复制到剪贴板，可以分享给朋友了！');
        }).catch(err => {
          console.error('复制失败:', err);
          alert('请手动复制链接分享给朋友');
        });
      }
    });
    
    /* ========= 辅助函数 ========= */
    function switchScreen(screen) {
      // 隐藏所有屏幕
      document.querySelectorAll('.screen').forEach(s => {
        s.classList.remove('active');
      });
      
      // 显示目标屏幕
      screen.classList.add('active');
      
      // 滚动到顶部
      window.scrollTo(0, 0);
    }
    
    // 初始加载
    loadQuestion();
  });