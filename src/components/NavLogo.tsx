import Image from 'next/image';
import logoImg from '@/assets/colour-logo.png';

export default function Logo() {
  return (
    <div className="relative w-[231px] h-[58px]">
      <Image
        src={logoImg}
        alt="Bad Heritage Logo"
        width={231}
        height={58}
        className="object-cover"
      />
    </div>
  );
}