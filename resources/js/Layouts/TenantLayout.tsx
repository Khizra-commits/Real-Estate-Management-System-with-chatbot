import { Head, Link, usePage } from '@inertiajs/react';
import MainMenu from '@/Components/TenantComponents/Manu/MainMenu';
import FlashMessages from '@/Components/Messages/FlashMessages';
import TopHeader from '@/Components/Header/TopHeader';
import BottomHeader from '@/Components/TenantComponents/Manu/BottomHeader';
import { Bot } from 'lucide-react';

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
              className="w-full px-4 py-8 overflow-hidden bg-white overflow-y-auto md:p-2"
              scroll-region="true"
            >
              <div className="ml-6"><FlashMessages /></div>
              <div className="ml-8 mt-4 mr-8">{children}</div>

               {/* EstaTech Bot icon that click will open chat */}
              <div className="fixed bottom-5 right-4 group border-b backdrop-blur-md bg-white/20 border-white/30 shadow-lg rounded-t-2xl">
                {/* Bot Button */}
                <Link href={route('llm.query')}>
                  <button className="bg-white/60 text-[#0082BE] p-2 border border-grey rounded-full shadow-lg animate-bounce hover:animate-none">
                    <Bot size={30} />
                  </button>
                </Link>
                {/* Chat Bubble */}
                <div className="absolute bottom-10 right-8
                                rounded-full
                                text-[#0082BE] font-bold border border-gray bg-white/60 text-sm px-10 py-2
                                shadow-lg
                                opacity-0 group-hover:opacity-100
                                transition-all duration-300 ease-out">
                  Ask EstaTech Bot
                  {/* Tail — seamlessly attached */}
                  <div className="absolute -bottom-1.5 right-6 w-2 h-2 bg-[#0082BE] rounded-full"></div>
                  <div className="absolute -bottom-3 right-4 w-2 h-2 bg-[#0082BE] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
