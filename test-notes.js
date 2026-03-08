// 创建测试笔记
const testNotes = {
  "2026-03-01": [
    {
      content: "今天完成了项目的需求分析，感觉进展顺利。团队合作很愉快，大家都很积极。",
      createdAt: "2026-03-01 10:30:00"
    }
  ],
  "2026-03-02": [
    {
      content: "遇到了一些技术难题，需要花时间解决。压力有点大，但我相信能够克服。",
      createdAt: "2026-03-02 14:20:00"
    }
  ],
  "2026-03-03": [
    {
      content: "今天学习了新的前端框架，感觉收获很大。技术在不断进步，我需要保持学习的热情。",
      createdAt: "2026-03-03 09:15:00"
    }
  ]
};

// 保存到localStorage
localStorage.setItem('notes', JSON.stringify(testNotes));
console.log('测试笔记已创建');
