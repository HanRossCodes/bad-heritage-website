import Image from "next/image";
import logoImg from "@/assets/colour-logo.png";

export default function Logo() {
  return (
    <Image
      src={logoImg}
      alt="Bad Heritage Logo"
      width={300}
      height={58}
      className="object-cover"
    />
  );
}
