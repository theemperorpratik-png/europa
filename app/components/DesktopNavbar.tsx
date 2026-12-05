import { BellIcon, HomeIcon, UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { SignInButton } from "@clerk/nextjs";
import {ModeToggle} from "./mode";
import { currentUser } from "@clerk/nextjs/server";
import UserMenu from "./UserMenu";

async function DesktopNavbar() {
  const user = await currentUser();

  return (
    <div className="hidden md:flex items-center space-x-4">
      <ModeToggle />

      <Button nativeButton={false} variant="ghost" className="flex items-center gap-2" render={<Link href="/">
          <HomeIcon className="w-4 h-4" />
          <span className="hidden lg:inline">Home</span>
        </Link>}>
        
      </Button>

      {user ? (
        <>
          <Button nativeButton={false} variant="ghost" className="flex items-center gap-2" render={<Link href="/notifications">
              <BellIcon className="w-4 h-4" />
              <span className="hidden lg:inline">Notifications</span>
            </Link>}>
            
          </Button>
          <Button nativeButton={false} variant="ghost" className="flex items-center gap-2" render={<Link
              href={`/profile/${
                user.username ?? user.emailAddresses[0].emailAddress.split("@")[0]
              }`}
            >
              <UserIcon className="w-4 h-4" />
              <span className="hidden lg:inline">Profile</span>
            </Link>}>
            
          </Button>
          <UserMenu />
        </>
      ) : (
        <SignInButton mode="modal">
          <Button variant="default">Sign In</Button>
        </SignInButton>
      )}
    </div>
  );
}
export default DesktopNavbar;