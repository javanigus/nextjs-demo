
import { lusitana } from '@/app/ui/fonts';
import { inter } from '@/app/ui/fonts';
 
export default function Page() {
  return (
    <>
        <p
          className={`${lusitana.className} text-xl text-gray-800 md:text-3xl md:leading-normal`}
        >
            This text uses the Lusitana font
        </p>
        <p
            className={`${inter.className} text-xl text-gray-800 md:text-3xl md:leading-normal`}
        >
            This text uses the Inter font
        </p>
    </>
  );
}