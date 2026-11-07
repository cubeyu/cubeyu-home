export const sections = [
  // 2026-11-08 用户裁定：区块标题下的中英一句话小标题整体移除，区块只带 eyebrow。
  // tab 名从 eyebrow 派生（build.js），无 JS 态 eyebrow 就是区块唯一标题，内容仍可达。
  // 标题里不写数量词的旧判据（Task 7-8 审查项 9）对 eyebrow 同样成立：用户会换卡。
  { id: 'works',  eyebrow: '作品 / WORKS' },
  { id: 'skills', eyebrow: '技能 / SKILLS' },
  { id: 'sites',  eyebrow: '站点 / SITES' },
];

export const ui = {
  langZh: '中',
  langEn: 'EN',
  themeLabels: { zh: ['自动', '亮', '暗'], en: ['AUTO', 'LIGHT', 'DARK'] },
  copyright: { zh: '© 2026 麦希屿', en: '© 2026 Cubeyu' },
};

// 站点区链接，清单与取舍见 spec 7.2（条数不写死在这里，与卡数同一条不变量）。
// 判据：只放「只有在这里才能找到的入口」。因此——
//   已下线的不列：portfolio 子站、今日热榜（hot.techisle.top 实测 404）；
//   入口已在别处的不重复列：github.com/cubeyu 在导航右上角，邮箱在页脚。
export const links = [
  { name: '模力全开 · 小工具合集', url: 'https://cubeyu.rth1.xyz/', note: { zh: '即点即用的浏览器小工具', en: 'Small tools that run in your browser' } },
  { name: 'ClawBase',   url: 'https://clawbase.cc',                    note: { zh: 'AI Agent 目录与测评', en: 'AI agent directory & reviews' } },
  { name: '支持一下',    url: 'https://donate.techisle.top',            note: { zh: '赞赏', en: 'Buy me a coffee' } },
  { name: '站点监控',    url: 'https://check.techisle.top',             note: { zh: '可用性巡检', en: 'Uptime checks' } },
  { name: '小红书',      url: 'https://www.xiaohongshu.com/user/profile/6039c78700000000010013f3', note: { zh: '作品与参赛记录', en: 'Contest builds & notes' } },
  { name: '哔哩哔哩',     url: 'https://space.bilibili.com/88154706',   note: { zh: '视频', en: 'Video' } },
];
