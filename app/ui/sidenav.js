import HardcodedLinks from '@/app/ui/hardcoded-links';
import LoopedLinks from '@/app/ui/looped-links-with-active-state';

export default function SideNav() {
  return (
    <div className="flex h-full flex-col px-3 py-4 md:px-2 bg-gray-200">
      <HardcodedLinks />
      <hr className='my-10'/>
      <LoopedLinks />
    </div>
  );
}