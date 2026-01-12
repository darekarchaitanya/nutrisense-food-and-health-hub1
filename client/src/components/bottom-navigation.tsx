import { useLocation } from "wouter";
import { Home, Search, Camera, TrendingUp, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface BottomNavigationProps {
  currentPage: string;
}

export default function BottomNavigation({ currentPage }: BottomNavigationProps) {
  const [, setLocation] = useLocation();

  const navItems = [
    { id: 'home', label: 'Home', icon: Home, path: '/' },
    { id: 'search', label: 'Search', icon: Search, path: '/search' },
    { id: 'scan', label: 'Scan', icon: Camera, path: '/scan' },
    { id: 'stats', label: 'Stats', icon: TrendingUp, path: '/history' },
    { id: 'profile', label: 'Profile', icon: User, path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 max-w-md w-full bg-white border-t border-gray-200 px-4 py-2">
      <div className="flex justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          const isScanButton = item.id === 'scan';
          
          return (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              className={cn(
                "flex flex-col items-center space-y-1 py-2 px-3 h-auto",
                isActive ? "text-primary" : "text-gray-400 hover:text-primary",
                isScanButton && "relative"
              )}
              onClick={() => setLocation(item.path)}
            >
              {isScanButton ? (
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center -mt-6 shadow-lg">
                  <Icon className="h-6 w-6 text-white" />
                </div>
              ) : (
                <Icon className="h-5 w-5" />
              )}
              <span className={cn(
                "text-xs font-medium",
                isScanButton && "mt-1"
              )}>
                {item.label}
              </span>
            </Button>
          );
        })}
      </div>
    </nav>
  );
}
