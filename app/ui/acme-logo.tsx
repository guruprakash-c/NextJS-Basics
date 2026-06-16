import { GlobeAltIcon } from '@heroicons/react/24/outline';
import { mozillaHeadline } from './font';

export default function AcmeLogo() {
  return (
    <div
      className="flex flex-row items-center leading-none text-white"
    >
      <GlobeAltIcon className="h-12 w-12 rotate-[15deg]" />
      <p className={`${mozillaHeadline.className} antialiased text-[44px] font-extrabold`}>Acme</p>
    </div>
  );
}
