import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="Visio Sonics Home"
      className="inline-flex items-center"
    >
      <Image
        src="/branding/visio-sonics-logo.svg"
        alt="Visio Sonics"
        width={520}
        height={120}
        priority
        className="block h-auto w-[220px] lg:w-[260px]"
      />
    </Link>
  );
}