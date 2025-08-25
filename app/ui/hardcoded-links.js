import Link from 'next/link';

export default function HardCodedLinks() {
    return (
        <>
            <ul>
                <li>
                    <Link
                        href="/demo-nested-layout/page1"
                        className="hover:text-blue-600"
                        >Page 1
                    </Link>
                </li>
                <li>
                    <Link
                        href="/demo-nested-layout/page2"
                        className="hover:text-blue-600"
                        >Page 2
                    </Link>
                </li>
            </ul>
        </>
    );
}