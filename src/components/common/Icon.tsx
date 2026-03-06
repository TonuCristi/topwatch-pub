import { ReactNode } from "react";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { BiSolidQuoteLeft } from "react-icons/bi";
import { BsBoxSeam } from "react-icons/bs";
import {
  FaApple,
  FaCheck,
  FaFacebook,
  FaUserCircle,
  FaViber,
  FaWhatsapp,
} from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { HiMiniStar, HiOutlineStar } from "react-icons/hi2";
import {
  LuChevronDown,
  LuChevronUp,
  LuShieldCheck,
  LuShoppingCart,
  LuTruck,
  LuPhone,
  LuMousePointerClick,
  LuUsersRound,
  LuTags,
  LuEye,
  LuEyeOff,
  LuArrowRight,
  LuUser,
  LuLogOut,
  LuSettings2,
  LuArrowLeft,
  LuTrash2,
  LuPlus,
  LuMinus,
  LuTag,
  LuChevronRight,
  LuChevronLeft,
  LuSend,
  LuMapPin,
  LuMapPinHouse,
  LuHandCoins,
  LuFilter,
  LuSearch,
  LuX,
  LuLock,
  LuRefreshCw,
  LuBadgeCheck,
  LuBadgeInfo,
  LuPencil,
  LuCalendarDays,
  LuClock,
  LuPackageOpen,
  LuPackage,
  LuArchive,
  LuReceiptText,
  LuInstagram,
  LuChartLine,
  LuUsers,
  LuShield,
  LuTicket,
  LuShoppingBag,
} from "react-icons/lu";

type IconName =
  | "heart"
  | "filledHeart"
  | "arrowUp"
  | "arrowDown"
  | "arrowRight"
  | "arrowLeft"
  | "left"
  | "right"
  | "cart"
  | "group"
  | "user"
  | "users"
  | "userCircle"
  | "truck"
  | "phone"
  | "click"
  | "tags"
  | "tag"
  | "shield"
  | "shieldCheck"
  | "check"
  | "eye"
  | "closedEye"
  | "logOut"
  | "settings"
  | "filledStar"
  | "emptyStar"
  | "trash"
  | "plus"
  | "minus"
  | "google"
  | "facebook"
  | "instagram"
  | "whatsapp"
  | "viber"
  | "paperPlane"
  | "pin"
  | "pinHouse"
  | "applePay"
  | "handCoins"
  | "filter"
  | "search"
  | "box"
  | "xMark"
  | "lock"
  | "refresh"
  | "badgeCheck"
  | "info"
  | "pencil"
  | "boxClosed"
  | "boxOpened"
  | "calendar"
  | "clock"
  | "archive"
  | "receipt"
  | "quoteLeft"
  | "chart"
  | "ticket"
  | "bag";

type Props = {
  name: IconName;
};

export default function Icon({ name }: Props) {
  const icons: Record<IconName, ReactNode> = {
    heart: <AiOutlineHeart />,
    filledHeart: <AiFillHeart />,
    arrowUp: <LuChevronUp />,
    arrowDown: <LuChevronDown />,
    arrowRight: <LuArrowRight />,
    arrowLeft: <LuArrowLeft />,
    right: <LuChevronRight />,
    left: <LuChevronLeft />,
    cart: <LuShoppingCart />,
    group: <LuUsersRound />,
    user: <LuUser />,
    users: <LuUsers />,
    userCircle: <FaUserCircle />,
    truck: <LuTruck />,
    phone: <LuPhone />,
    click: <LuMousePointerClick />,
    tags: <LuTags />,
    tag: <LuTag />,
    shield: <LuShield />,
    shieldCheck: <LuShieldCheck />,
    check: <FaCheck />,
    eye: <LuEye />,
    closedEye: <LuEyeOff />,
    logOut: <LuLogOut />,
    settings: <LuSettings2 />,
    filledStar: <HiMiniStar />,
    emptyStar: <HiOutlineStar />,
    trash: <LuTrash2 />,
    plus: <LuPlus />,
    minus: <LuMinus />,
    google: <FcGoogle />,
    facebook: <FaFacebook />,
    instagram: <LuInstagram />,
    viber: <FaViber />,
    whatsapp: <FaWhatsapp />,
    paperPlane: <LuSend />,
    pin: <LuMapPin />,
    pinHouse: <LuMapPinHouse />,
    applePay: <FaApple />,
    handCoins: <LuHandCoins />,
    filter: <LuFilter />,
    search: <LuSearch />,
    box: <BsBoxSeam />,
    xMark: <LuX />,
    lock: <LuLock />,
    refresh: <LuRefreshCw />,
    badgeCheck: <LuBadgeCheck />,
    info: <LuBadgeInfo />,
    pencil: <LuPencil />,
    boxClosed: <LuPackage />,
    boxOpened: <LuPackageOpen />,
    calendar: <LuCalendarDays />,
    clock: <LuClock />,
    archive: <LuArchive />,
    receipt: <LuReceiptText />,
    quoteLeft: <BiSolidQuoteLeft />,
    chart: <LuChartLine />,
    ticket: <LuTicket />,
    bag: <LuShoppingBag />,
  };

  return icons[name];
}
