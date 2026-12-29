const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
  'aria-hidden': 'true',
};

const S = ({ children, ...rest }) => (
  <svg {...base} {...rest}>{children}</svg>
);

export const IconSearch = (p) => <S {...p}><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></S>;
export const IconUser = (p) => <S {...p}><circle cx="12" cy="8" r="3.6" /><path d="M4.8 20c.9-3.6 3.7-5.6 7.2-5.6s6.3 2 7.2 5.6" /></S>;
export const IconHeart = (p) => <S {...p}><path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 3C19.5 15.4 12 20 12 20z" /></S>;
export const IconBag = (p) => <S {...p}><path d="M5.6 8h12.8l1 12H4.6l1-12z" /><path d="M8.8 8V6.4a3.2 3.2 0 0 1 6.4 0V8" /></S>;
export const IconMenu = (p) => <S {...p}><path d="M3.5 7h17M3.5 12h17M3.5 17h17" /></S>;
export const IconClose = (p) => <S {...p}><path d="M5.5 5.5l13 13M18.5 5.5l-13 13" /></S>;
export const IconArrowRight = (p) => <S {...p}><path d="M3.5 12h17M14.5 6l6 6-6 6" /></S>;
export const IconArrowLeft = (p) => <S {...p}><path d="M20.5 12h-17M9.5 6l-6 6 6 6" /></S>;
export const IconChevron = (p) => <S {...p}><path d="M8 4.5l7.5 7.5L8 19.5" /></S>;
export const IconPlus = (p) => <S {...p}><path d="M12 4.5v15M4.5 12h15" /></S>;
export const IconMinus = (p) => <S {...p}><path d="M4.5 12h15" /></S>;
export const IconCheck = (p) => <S {...p}><path d="M4.5 12.5l5 5 10-11" /></S>;
export const IconStar = ({ filled, ...p }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.1">
    <path d="M12 3.6l2.5 5.5 6 .7-4.4 4.1 1.2 5.9L12 16.9l-5.3 2.9 1.2-5.9L3.5 9.8l6-.7z" />
  </svg>
);
export const IconDiamond = (p) => <S {...p}><path d="M12 3l7 7-7 11-7-11z" /><path d="M5 10h14M12 3v18" /></S>;
export const IconTruck = (p) => <S {...p}><path d="M2.8 6.5h10v9.5H2.8zM12.8 10h4l3.2 3.4v2.6h-7.2z" /><circle cx="6.4" cy="17.6" r="1.8" /><circle cx="16.6" cy="17.6" r="1.8" /></S>;
export const IconGift = (p) => <S {...p}><path d="M3.8 9.4h16.4v3H3.8zM5.2 12.4v7.8h13.6v-7.8M12 9.4v10.8" /><path d="M12 9.4S10.6 4 8.4 4a2.2 2.2 0 0 0 0 5.4M12 9.4S13.4 4 15.6 4a2.2 2.2 0 0 1 0 5.4" /></S>;
export const IconReturn = (p) => <S {...p}><path d="M4.5 9.5h9a5 5 0 0 1 0 10H8" /><path d="M8.5 5.5l-4 4 4 4" /></S>;
export const IconLeaf = (p) => <S {...p}><path d="M20 4.5c-8.5 0-13 4-13 9a6 6 0 0 0 6 6c5 0 7-4.5 7-15z" /><path d="M4 20c2.4-5 5.6-7.6 9.5-9.4" /></S>;
export const IconShield = (p) => <S {...p}><path d="M12 3l7 2.8v5.6c0 4.3-2.8 7.6-7 9.6-4.2-2-7-5.3-7-9.6V5.8z" /><path d="M9 12l2.2 2.2L15.4 10" /></S>;
export const IconLock = (p) => <S {...p}><rect x="4.6" y="10.2" width="14.8" height="9.6" /><path d="M8.4 10.2V7.6a3.6 3.6 0 0 1 7.2 0v2.6" /></S>;
export const IconSparkle = (p) => <S {...p}><path d="M12 3.5l1.7 5.2 5.2 1.7-5.2 1.7L12 17.3l-1.7-5.2L5.1 10.4l5.2-1.7z" /><path d="M18.6 15.6l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" /></S>;
export const IconInstagram = (p) => <S {...p}><rect x="3.6" y="3.6" width="16.8" height="16.8" rx="4.6" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" /></S>;
export const IconFacebook = (p) => <S {...p}><path d="M14.5 8.2h2.2V4.8h-2.6c-2.6 0-4.2 1.6-4.2 4.3v2H7.6v3.3h2.3v6.4h3.4v-6.4h2.6l.5-3.3h-3.1V9.4c0-.8.4-1.2 1.2-1.2z" /></S>;
export const IconPinterest = (p) => <S {...p}><circle cx="12" cy="12" r="8.6" /><path d="M9.8 20.2l2.6-8.4M10.4 11.8c-.5-1.6.3-3.4 2-3.8 1.6-.4 3.1.6 3.3 2.3.2 1.9-1 3.6-2.6 3.6-.9 0-1.6-.6-1.4-1.5" /></S>;
export const IconYouTube = (p) => <S {...p}><rect x="2.8" y="5.8" width="18.4" height="12.4" rx="3.4" /><path d="M10.4 9.6l4.6 2.4-4.6 2.4z" /></S>;
export const IconTikTok = (p) => <S {...p}><path d="M14.4 3.6v10.6a3.5 3.5 0 1 1-3.5-3.5" /><path d="M14.4 5.4a5 5 0 0 0 4.6 3.6" /></S>;
export const IconClock = (p) => <S {...p}><circle cx="12" cy="12" r="8.4" /><path d="M12 7.6V12l3 1.8" /></S>;
export const IconPin = (p) => <S {...p}><path d="M12 21s6.4-6 6.4-11a6.4 6.4 0 0 0-12.8 0C5.6 15 12 21 12 21z" /><circle cx="12" cy="10" r="2.3" /></S>;
export const IconMail = (p) => <S {...p}><rect x="3" y="5.4" width="18" height="13.2" /><path d="M3.6 6.2L12 12.6l8.4-6.4" /></S>;
export const IconPhone = (p) => <S {...p}><path d="M6.4 3.6h3l1.4 3.8-2 1.4a11 11 0 0 0 5.4 5.4l1.4-2 3.8 1.4v3a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.4 5.8a2 2 0 0 1 2-2.2z" /></S>;
export const IconZoom = (p) => <S {...p}><circle cx="11" cy="11" r="6" /><path d="M15.6 15.6L21 21M11 8.6v4.8M8.6 11h4.8" /></S>;
export const IconSliders = (p) => <S {...p}><path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h9M17 17h3" /><circle cx="16" cy="7" r="1.8" /><circle cx="10" cy="12" r="1.8" /><circle cx="15" cy="17" r="1.8" /></S>;
