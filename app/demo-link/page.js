import Link from 'next/link';

export default function Page() {
  return (
    <>
       <Link
            href="/demo-font"
            className="hover:text-blue-600"
            >
            Click here to go to the demo font page.
        </Link>
    </>
  );
}