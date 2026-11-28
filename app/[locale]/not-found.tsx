import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <h1 className="text-3xl font-bold">404</h1>
      <p className="mt-3 text-ink/70">Not found / غير موجود</p>
      <Link href="/" className="mt-6 inline-block font-medium text-cobalt hover:underline">
        Home / الرئيسية
      </Link>
    </div>
  );
}
