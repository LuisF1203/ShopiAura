import { 
  FiMonitor, FiTablet, FiSmartphone, FiDownload, FiFileText, FiShoppingBag, 
  FiArchive, FiBox, FiLayers, FiSettings, FiEdit3, FiZap, FiStar, FiSearch,
  FiUser, FiHeart, FiShoppingCart, FiMenu, FiX, FiChevronDown, FiChevronUp,
  FiChevronLeft, FiChevronRight, FiPlus, FiMinus, FiCheck, FiClock, FiMail,
  FiPhone, FiMapPin, FiGlobe, FiFacebook, FiTwitter, FiInstagram, FiYoutube,
  FiLinkedin, FiGithub, FiExternalLink, FiArrowRight, FiArrowLeft, FiHome,
  FiTag, FiPercent, FiTruck, FiShield, FiAward, FiThumbsUp, FiMessageCircle,
  FiBell, FiBookmark, FiCalendar, FiCamera, FiCreditCard, FiDollarSign,
  FiEye, FiFilter, FiGift, FiHeadphones, FiHelpCircle, FiInfo, FiLock,
  FiMaximize, FiMinimize, FiPause, FiPlay, FiRefreshCw, FiSave, FiShare2,
  FiTrash2, FiUnlock, FiVolume2, FiWifi, FiWifiOff, FiXCircle, FiAlertCircle,
  FiAlertTriangle, FiCheckCircle, FiLoader, FiRotateCcw, FiRotateCw, FiZoomIn, 
  FiZoomOut, FiGrid, FiList, FiMaximize2, FiMinimize2, FiMove, FiCopy, FiEdit, 
  FiEyeOff, FiFlag, FiFolder, FiImage, FiInbox, FiLink, FiLink2, FiMap, FiMic, 
  FiMicOff, FiMoon, FiMoreHorizontal, FiMoreVertical, FiNavigation, FiPaperclip,
  FiPieChart, FiPrinter, FiRadio, FiRepeat, FiRewind, FiRss, FiScissors,
  FiSend, FiServer, FiShuffle, FiSkipBack, FiSkipForward, FiSliders,
  FiSpeaker, FiSquare, FiStopCircle, FiSun, FiTarget, FiTerminal, FiToggleLeft, 
  FiToggleRight, FiTrendingDown, FiTrendingUp, FiTv, FiType, FiUmbrella, 
  FiUnderline, FiUpload, FiVideo, FiVideoOff, FiVolume1, FiVolumeX, FiWatch, 
  FiWind
} from 'react-icons/fi';

import {
  HiHome, HiUser, HiShoppingCart, HiHeart, HiSearch, HiMenu, HiX,
  HiChevronDown, HiChevronUp, HiChevronLeft, HiChevronRight, HiPlus,
  HiMinus, HiCheck, HiClock, HiMail, HiPhone, HiLocationMarker, HiGlobe,
  HiTag, HiTruck, HiThumbUp, HiChat, HiBell, HiBookmark, HiCalendar, 
  HiCamera, HiCreditCard, HiCurrencyDollar, HiEye, HiFilter, HiGift, 
  HiQuestionMarkCircle, HiInformationCircle, HiLockClosed, HiPause, HiPlay, 
  HiRefresh, HiSave, HiShare, HiTrash, HiVolumeUp, HiWifi, HiXCircle, 
  HiExclamationCircle, HiCheckCircle, HiArrowRight, HiArrowLeft,
  HiZoomIn, HiZoomOut, HiDotsHorizontal, HiDotsVertical, HiFolder, HiInbox, 
  HiLink, HiMap, HiMicrophone, HiMoon, HiPaperClip, HiChartPie, HiPrinter,
  HiRss, HiScissors, HiServer, HiAdjustments, HiStar, HiStop, 
  HiSun, HiTerminal, HiTrendingDown, HiTrendingUp, HiUpload, HiVolumeOff
} from 'react-icons/hi';

import {
  FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaLinkedin, FaGithub,
  FaPinterest, FaSnapchat, FaTiktok, FaWhatsapp, FaTelegram, FaDiscord,
  FaTwitch, FaReddit, FaSkype, FaViber, FaWeibo, FaQq, FaAlipay, FaPaypal, 
  FaStripe, FaAmazon, FaEbay, FaEtsy, FaShopify, FaWordpress, FaDrupal, 
  FaJoomla, FaMagento, FaOpencart, FaGoogle, FaGooglePlay, FaAppStore, 
  FaWindows, FaApple, FaLinux, FaAndroid, FaChrome, FaFirefox, FaSafari, 
  FaEdge, FaOpera, FaInternetExplorer, FaHtml5, FaCss3Alt, FaJs, FaReact, 
  FaVuejs, FaAngular, FaNodeJs, FaPhp, FaPython, FaJava, FaRust, FaSwift,
  FaGoogle as FaGoogleIcon, FaApple as FaAppleIcon, FaLinux as FaLinuxIcon
} from 'react-icons/fa';

// Icon categories and their mappings
export const ICON_CATEGORIES = {
  'Feather Icons (Fi)': {
    prefix: 'Fi',
    icons: {
      'Monitor': FiMonitor,
      'Tablet': FiTablet,
      'Smartphone': FiSmartphone,
      'Download': FiDownload,
      'File Text': FiFileText,
      'Shopping Bag': FiShoppingBag,
      'Archive': FiArchive,
      'Box': FiBox,
      'Layers': FiLayers,
      'Settings': FiSettings,
      'Edit': FiEdit3,
      'Zap': FiZap,
      'Star': FiStar,
      'Search': FiSearch,
      'User': FiUser,
      'Heart': FiHeart,
      'Shopping Cart': FiShoppingCart,
      'Menu': FiMenu,
      'X': FiX,
      'Chevron Down': FiChevronDown,
      'Chevron Up': FiChevronUp,
      'Chevron Left': FiChevronLeft,
      'Chevron Right': FiChevronRight,
      'Plus': FiPlus,
      'Minus': FiMinus,
      'Check': FiCheck,
      'Clock': FiClock,
      'Mail': FiMail,
      'Phone': FiPhone,
      'Map Pin': FiMapPin,
      'Globe': FiGlobe,
      'Facebook': FiFacebook,
      'Twitter': FiTwitter,
      'Instagram': FiInstagram,
      'Youtube': FiYoutube,
      'Linkedin': FiLinkedin,
      'Github': FiGithub,
      'External Link': FiExternalLink,
      'Arrow Right': FiArrowRight,
      'Arrow Left': FiArrowLeft,
      'Home': FiHome,
      'Tag': FiTag,
      'Percent': FiPercent,
      'Truck': FiTruck,
      'Shield': FiShield,
      'Award': FiAward,
      'Thumbs Up': FiThumbsUp,
      'Message Circle': FiMessageCircle,
      'Bell': FiBell,
      'Bookmark': FiBookmark,
      'Calendar': FiCalendar,
      'Camera': FiCamera,
      'Credit Card': FiCreditCard,
      'Dollar Sign': FiDollarSign,
      'Eye': FiEye,
      'Filter': FiFilter,
      'Gift': FiGift,
      'Headphones': FiHeadphones,
      'Help Circle': FiHelpCircle,
      'Info': FiInfo,
      'Lock': FiLock,
      'Maximize': FiMaximize,
      'Minimize': FiMinimize,
      'Pause': FiPause,
      'Play': FiPlay,
      'Refresh': FiRefreshCw,
      'Save': FiSave,
      'Share': FiShare2,
      'Trash': FiTrash2,
      'Unlock': FiUnlock,
      'Volume': FiVolume2,
      'Wifi': FiWifi,
      'Wifi Off': FiWifiOff,
      'X Circle': FiXCircle,
      'Alert Circle': FiAlertCircle,
      'Alert Triangle': FiAlertTriangle,
      'Check Circle': FiCheckCircle,
      'Loader': FiLoader,
      'Rotate CCW': FiRotateCcw,
      'Rotate CW': FiRotateCw,
      'Zoom In': FiZoomIn,
      'Zoom Out': FiZoomOut,
      'Grid': FiGrid,
      'List': FiList,
      'Maximize 2': FiMaximize2,
      'Minimize 2': FiMinimize2,
      'Move': FiMove,
      'Copy': FiCopy,
      'Eye Off': FiEyeOff,
      'Flag': FiFlag,
      'Folder': FiFolder,
      'Image': FiImage,
      'Inbox': FiInbox,
      'Link': FiLink,
      'Link 2': FiLink2,
      'Map': FiMap,
      'Mic': FiMic,
      'Mic Off': FiMicOff,
      'Moon': FiMoon,
      'More Horizontal': FiMoreHorizontal,
      'More Vertical': FiMoreVertical,
      'Navigation': FiNavigation,
      'Paperclip': FiPaperclip,
      'Pie Chart': FiPieChart,
      'Printer': FiPrinter,
      'Radio': FiRadio,
      'Repeat': FiRepeat,
      'Rewind': FiRewind,
      'RSS': FiRss,
      'Scissors': FiScissors,
      'Send': FiSend,
      'Server': FiServer,
      'Shuffle': FiShuffle,
      'Skip Back': FiSkipBack,
      'Skip Forward': FiSkipForward,
      'Sliders': FiSliders,
      'Speaker': FiSpeaker,
      'Square': FiSquare,
      'Stop Circle': FiStopCircle,
      'Sun': FiSun,
      'Target': FiTarget,
      'Terminal': FiTerminal,
      'Toggle Left': FiToggleLeft,
      'Toggle Right': FiToggleRight,
      'Trending Down': FiTrendingDown,
      'Trending Up': FiTrendingUp,
      'TV': FiTv,
      'Type': FiType,
      'Umbrella': FiUmbrella,
      'Underline': FiUnderline,
      'Upload': FiUpload,
      'Video': FiVideo,
      'Video Off': FiVideoOff,
      'Volume 1': FiVolume1,
      'Volume X': FiVolumeX,
      'Watch': FiWatch,
      'Wind': FiWind
    }
  },
  'Hero Icons (Hi)': {
    prefix: 'Hi',
    icons: {
      'Home': HiHome,
      'User': HiUser,
      'Shopping Cart': HiShoppingCart,
      'Heart': HiHeart,
      'Search': HiSearch,
      'Menu': HiMenu,
      'X': HiX,
      'Chevron Down': HiChevronDown,
      'Chevron Up': HiChevronUp,
      'Chevron Left': HiChevronLeft,
      'Chevron Right': HiChevronRight,
      'Plus': HiPlus,
      'Minus': HiMinus,
      'Check': HiCheck,
      'Clock': HiClock,
      'Mail': HiMail,
      'Phone': HiPhone,
      'Location Marker': HiLocationMarker,
      'Globe': HiGlobe,
      'Tag': HiTag,
      'Truck': HiTruck,
      'Thumb Up': HiThumbUp,
      'Chat': HiChat,
      'Bell': HiBell,
      'Bookmark': HiBookmark,
      'Calendar': HiCalendar,
      'Camera': HiCamera,
      'Credit Card': HiCreditCard,
      'Currency Dollar': HiCurrencyDollar,
      'Eye': HiEye,
      'Filter': HiFilter,
      'Gift': HiGift,
      'Question Mark Circle': HiQuestionMarkCircle,
      'Information Circle': HiInformationCircle,
      'Lock Closed': HiLockClosed,
      'Pause': HiPause,
      'Play': HiPlay,
      'Refresh': HiRefresh,
      'Save': HiSave,
      'Share': HiShare,
      'Trash': HiTrash,
      'Volume Up': HiVolumeUp,
      'Wifi': HiWifi,
      'X Circle': HiXCircle,
      'Exclamation Circle': HiExclamationCircle,
      'Check Circle': HiCheckCircle,
      'Arrow Right': HiArrowRight,
      'Arrow Left': HiArrowLeft,
      'Zoom In': HiZoomIn,
      'Zoom Out': HiZoomOut,
      'Dots Horizontal': HiDotsHorizontal,
      'Dots Vertical': HiDotsVertical,
      'Folder': HiFolder,
      'Inbox': HiInbox,
      'Link': HiLink,
      'Map': HiMap,
      'Microphone': HiMicrophone,
      'Moon': HiMoon,
      'Paper Clip': HiPaperClip,
      'Chart Pie': HiChartPie,
      'Printer': HiPrinter,
      'RSS': HiRss,
      'Scissors': HiScissors,
      'Server': HiServer,
      'Adjustments': HiAdjustments,
      'Star': HiStar,
      'Stop': HiStop,
      'Sun': HiSun,
      'Terminal': HiTerminal,
      'Trending Down': HiTrendingDown,
      'Trending Up': HiTrendingUp,
      'Upload': HiUpload,
      'Volume Off': HiVolumeOff
    }
  },
  'Font Awesome (Fa)': {
    prefix: 'Fa',
    icons: {
      'Facebook': FaFacebook,
      'Twitter': FaTwitter,
      'Instagram': FaInstagram,
      'Youtube': FaYoutube,
      'Linkedin': FaLinkedin,
      'Github': FaGithub,
      'Pinterest': FaPinterest,
      'Snapchat': FaSnapchat,
      'Tiktok': FaTiktok,
      'Whatsapp': FaWhatsapp,
      'Telegram': FaTelegram,
      'Discord': FaDiscord,
      'Twitch': FaTwitch,
      'Reddit': FaReddit,
      'Skype': FaSkype,
      'Viber': FaViber,
      'Weibo': FaWeibo,
      'QQ': FaQq,
      'Alipay': FaAlipay,
      'Paypal': FaPaypal,
      'Stripe': FaStripe,
      'Amazon': FaAmazon,
      'Ebay': FaEbay,
      'Etsy': FaEtsy,
      'Shopify': FaShopify,
      'Wordpress': FaWordpress,
      'Drupal': FaDrupal,
      'Joomla': FaJoomla,
      'Magento': FaMagento,
      'Opencart': FaOpencart,
      'Google': FaGoogle,
      'Google Play': FaGooglePlay,
      'App Store': FaAppStore,
      'Windows': FaWindows,
      'Apple': FaApple,
      'Linux': FaLinux,
      'Android': FaAndroid,
      'Chrome': FaChrome,
      'Firefox': FaFirefox,
      'Safari': FaSafari,
      'Edge': FaEdge,
      'Opera': FaOpera,
      'Internet Explorer': FaInternetExplorer,
      'HTML5': FaHtml5,
      'CSS3': FaCss3Alt,
      'JavaScript': FaJs,
      'React': FaReact,
      'Vue': FaVuejs,
      'Angular': FaAngular,
      'Node.js': FaNodeJs,
      'PHP': FaPhp,
      'Python': FaPython,
      'Java': FaJava,
      'Rust': FaRust,
      'Swift': FaSwift
    }
  }
};

export interface IconInfo {
  category: string;
  name: string;
  component: any;
  prefix: string;
}

export function getAllIcons(): IconInfo[] {
  const allIcons: IconInfo[] = [];
  
  Object.entries(ICON_CATEGORIES).forEach(([categoryName, categoryData]) => {
    Object.entries(categoryData.icons).forEach(([iconName, iconComponent]) => {
      allIcons.push({
        category: categoryName,
        name: iconName,
        component: iconComponent,
        prefix: categoryData.prefix
      });
    });
  });
  
  return allIcons;
}

export function searchIcons(query: string): IconInfo[] {
  const allIcons = getAllIcons();
  const lowercaseQuery = query.toLowerCase();
  
  return allIcons.filter(icon => 
    icon.name.toLowerCase().includes(lowercaseQuery) ||
    icon.category.toLowerCase().includes(lowercaseQuery) ||
    icon.prefix.toLowerCase().includes(lowercaseQuery)
  );
}

export function getIconByKey(category: string, name: string): IconInfo | null {
  const categoryData = ICON_CATEGORIES[category as keyof typeof ICON_CATEGORIES];
  if (!categoryData) return null;
  
  const iconComponent = categoryData.icons[name as keyof typeof categoryData.icons];
  if (!iconComponent) return null;
  
  return {
    category,
    name,
    component: iconComponent,
    prefix: categoryData.prefix
  };
}

export function convertIconToLiquid(iconInfo: IconInfo, size: number = 24, color: string = 'currentColor'): string {
  const { category, name, prefix } = iconInfo;
  
  // Generate a unique snippet name (without .liquid extension for the render call)
  const snippetName = `icon-${prefix.toLowerCase()}-${name.toLowerCase().replace(/\s+/g, '-')}`;
  
  return `{% render '${snippetName}' %}`;
}

// SVG path data for common icons
const ICON_SVGS: { [key: string]: string } = {
  'FiLinkedin': '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  'FiSearch': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
  'FiUser': '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  'FiShoppingCart': '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="m1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
  'FiHeart': '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  'FiMenu': '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
  'FiX': '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  'FiHome': '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/>',
  'FiMail': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 5L2 7"/>',
  'FiPhone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  'FiGlobe': '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  'FiFacebook': '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  'FiTwitter': '<path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>',
  'FiInstagram': '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
  'FiYoutube': '<path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75,15.02 15.5,11.75 9.75,8.48 9.75,15.02"/>',
  'FiGithub': '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  'FiStar': '<polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2"/>',
  'FiSettings': '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  'FiEdit3': '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
  'FiZap': '<polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2"/>',
  'FiDownload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7,10 12,15 17,10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  'FiFileText': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10,9 9,9 8,9"/>',
  'FiShoppingBag': '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  'FiArchive': '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
  'FiBox': '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27,6.96 12,12.01 20.73,6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
  'FiLayers': '<polygon points="12,2 2,7 12,12 22,7 12,2"/><polyline points="2,17 12,22 22,17"/><polyline points="2,12 12,17 22,12"/>',
  'FiMonitor': '<rect width="20" height="14" x="2" y="3" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
  'FiTablet': '<rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
  'FiSmartphone': '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>'
};

export function generateIconSnippet(iconInfo: IconInfo, size: number = 24, color: string = 'currentColor'): string {
  const { category, name, prefix } = iconInfo;
  
  // Create a unique key for the icon
  const iconKey = `${prefix}${name}`;
  
  // Get the SVG path data for this icon
  const svgPath = ICON_SVGS[iconKey];
  
  if (svgPath) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  ${svgPath}
</svg>`;
  }
  
  // Fallback: return a generic SVG with the icon name
  return `<!-- Icon: ${prefix}${name} -->
<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="12" cy="12" r="10"/>
  <text x="12" y="16" text-anchor="middle" font-size="8" fill="${color}">${prefix}</text>
</svg>`;
}
