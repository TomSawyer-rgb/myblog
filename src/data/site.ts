export interface HuePreset {
  name: string;
  hue: number;
  swatch: string;
}

export const SITE = {
  name: 'tomsawyer',
  title: 'tomsawyer · 暮樱与星夜',
  description: '记录思考、技术与远方 —— tomsawyer 的日系个人博客',
  subtitle: '这个世界很复杂——我想逃离，但也想了解。',
  bio: 'Because my dream is around the world.',
  url: 'https://tomsawyer.fun',
  author: 'tomsawyer',
  defaultHue: 238,
  defaultOgImage: '/images/theme/banner-night.jpg',
  avatarDay: '/images/theme/avatar-day.jpg',
  avatarNight: '/images/theme/avatar-night.jpg',
  bannerDay: '/images/theme/banner-day.jpg',
  bannerNight: '/images/theme/banner-night.jpg',
} as const;

export const SOCIAL = {
  github: {
    label: 'GitHub',
    handle: 'TomSawyer-rgb',
    url: 'https://github.com/TomSawyer-rgb',
  },
  x: {
    label: 'X',
    handle: '@TomSawyercvla',
    url: 'https://x.com/TomSawyercvla',
  },
  gmail: {
    label: 'Google 邮箱',
    address: 'liu390483@gmail.com',
    mailto: 'mailto:liu390483@gmail.com',
  },
  wechat: {
    label: '微信',
    nickname: '揽月闲',
    id: 'xy2830888132',
    qr: '/images/social/wechat-qr.jpg',
  },
  qq: {
    label: 'QQ',
    id: '2830888132',
    email: '2830888132@qq.com',
  },
} as const;

export const HUE_PRESETS: HuePreset[] = [
  { name: '紫阳花', hue: 238, swatch: 'hsl(238 80% 66%)' },
  { name: '暮樱粉', hue: 334, swatch: 'hsl(334 72% 68%)' },
  { name: '晴空青', hue: 202, swatch: 'hsl(202 82% 58%)' },
  { name: '薄荷翠', hue: 162, swatch: 'hsl(162 60% 48%)' },
  { name: '晚霞金', hue: 28, swatch: 'hsl(28 84% 62%)' },
];

export const DEFAULT_COVERS = [
  '/images/theme/cover-seaside.jpg',
  '/images/theme/cover-station.jpg',
  '/images/theme/cover-starlight.jpg',
  '/images/theme/cover-rainy.jpg',
] as const;

export const PROFILE_PILLS = [
  { label: '学习笔记', cat: '学习笔记', tone: 'blue' },
  { label: '随笔', cat: '随笔', tone: 'pink' },
  { label: '项目', cat: '项目', tone: 'cyan' },
  { label: '生活', cat: '生活', tone: 'peach' },
] as const;

export const NAV_LINKS = [
  { href: '/', label: '首页' },
  { href: '/blog/', label: '归档' },
  { href: '/about/', label: '关于' },
] as const;
