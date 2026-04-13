// 示例问题
export const sampleQuestions = [
  '他回消息越来越慢，是不是不喜欢我了？',
  '前任突然点赞我朋友圈，什么意思？',
  '暧昧了三个月还不表白，我要不要主动？',
  '分手后他说"以后还是朋友"，是真心的吗？',
  '他对我很好但就是不确定关系，我该等吗？',
  '我总是忍不住想联系他，但又怕打扰，怎么办？',
  '他说最近很忙没时间见面，是借口吗？',
  '我们冷战三天了，该不该先低头？',
  '他跟前任还有联系，我该介意吗？',
  '喜欢一个人但不确定对方有没有感觉，要不要试探？',
];

// 品牌文案
export const brandCopy = {
  title: '祖宗请发言',
  subtitle: '古人锐评你的感情问题',
  description: '输入你的感情困惑，让李白、苏轼、诸葛亮帮你看清。',
  inputPlaceholder: '说说你的感情困惑...',
  ctaText: '请祖宗发言',
  loadingText: '祖宗正在沉思...',
  tribunalTitle: '三堂会审',
  tribunalDesc: '同一个问题，三位古人各执一词',
  shareTitle: '分享给朋友',
  shareDesc: '让朋友也听听祖宗怎么说',
  footerText: '祖宗请发言 — 古人锐评你的感情问题',
};

// 选择模式
export const selectionModes = [
  { id: 'libai' as const, label: '只问李白', description: '听诗仙浪漫锐评' },
  { id: 'sushi' as const, label: '只问苏轼', description: '听东坡温柔开解' },
  { id: 'zhugeliang' as const, label: '只问诸葛亮', description: '听军师冷静分析' },
  { id: 'all' as const, label: '三堂会审', description: '三位古人同时发言' },
];
