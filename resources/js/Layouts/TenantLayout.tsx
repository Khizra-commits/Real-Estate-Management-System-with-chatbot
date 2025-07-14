import { Head, usePage } from '@inertiajs/react';
import MainMenu from '@/Components/TenantComponents/Manu/MainMenu';
import FlashMessages from '@/Components/Messages/FlashMessages';
import TopHeader from '@/Components/Header/TopHeader';
import BottomHeader from '@/Components/TenantComponents/Manu/BottomHeader';

interface MainLayoutProps {
  title?: string;
  children: React.ReactNode;
}

export default function TenantLayout({ title, children }: MainLayoutProps) {
    const { modules = {} } = usePage<{ modules: Record<string, boolean> }>().props;
  return (
    <>
      <Head title={title} />
      <div className="flex flex-col">
        <div className="flex flex-col h-screen">
          <div className="md:flex">
            <TopHeader />
            <BottomHeader />
          </div>
          <div className="flex flex-grow overflow-hidden">
            <MainMenu
              modules={modules}
              className="flex-shrink-0 hidden w-58 p-8 pr-10 overflow-y-auto bg-white md:block shadow-lg border border-gray-200 "
            />
            {/**
             * We need to scroll the content of the page, not the whole page.
             * So we need to add `scroll-region="true"` to the div below.
             *
             * [Read more](https://inertiajs.com/pages#scroll-regions)
             */}
            <div
              className="w-full px-2 py-2 overflow-hidden bg-white overflow-y-auto md:p-2"
              scroll-region="true"
            >
              <div className="pl-6 pt-6"><FlashMessages /></div>
              <div className="p-6">
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
