import { FiArrowRight, FiArrowUpRight, FiBriefcase, FiGift, FiShoppingBag, FiStar } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import { GiCakeSlice, GiChocolateBar } from "react-icons/gi";
import { HiOutlineSparkles } from "react-icons/hi2";

function SiteIcon({ icon: Icon, className = "" }) {
  return <Icon aria-hidden="true" focusable="false" className={`ui-icon ${className}`.trim()} />;
}

export function ArrowRightIcon(props) {
  return <SiteIcon icon={FiArrowRight} {...props} />;
}

export function ArrowUpRightIcon(props) {
  return <SiteIcon icon={FiArrowUpRight} {...props} />;
}

export function BriefcaseIcon(props) {
  return <SiteIcon icon={FiBriefcase} {...props} />;
}

export function CakeIcon(props) {
  return <SiteIcon icon={GiCakeSlice} {...props} />;
}

export function ChocolateBarIcon(props) {
  return <SiteIcon icon={GiChocolateBar} {...props} />;
}

export function GiftIcon(props) {
  return <SiteIcon icon={FiGift} {...props} />;
}

export function ShoppingBagIcon(props) {
  return <SiteIcon icon={FiShoppingBag} {...props} />;
}

export function SparklesIcon(props) {
  return <SiteIcon icon={HiOutlineSparkles} {...props} />;
}

export function StarIcon(props) {
  return <SiteIcon icon={FiStar} {...props} />;
}

export function WhatsAppIcon(props) {
  return <SiteIcon icon={FaWhatsapp} {...props} />;
}
