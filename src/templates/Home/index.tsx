import { PageWrapper } from "@/components/PageWrapper";
import { Navbar } from "@/components/Navbar";
import { Logo } from "@/components/Logo";
import { QuickConfigFull } from "@/components/QuickConfigButton";

export const Home = async () => {
  return (
    <PageWrapper
      hasHeader={false}
      hasFooter={false}
      className="relative m-auto! flex h-dvh! w-screen! items-center justify-center"
    >
      <div className="animate-fade-in-fast max-w-175">
        <Logo />
      </div>
      <div className="animate-fade-in-slow mx-auto flex w-full flex-col items-center gap-6">
        <span className="rounded-full bg-background/50 px-6 py-2 shadow-lg backdrop-blur-md">
          <Navbar className="flex flex-col" />
        </span>
        <QuickConfigFull />
      </div>
    </PageWrapper>
  );
};
