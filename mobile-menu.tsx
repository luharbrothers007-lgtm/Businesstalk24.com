import { Link } from "wouter";
import { Button } from "@/components/ui/button";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: Array<{ href: string; label: string }>;
  currentLocation: string;
}

export default function MobileMenu({ isOpen, onClose, navLinks, currentLocation }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="md:hidden">
      <div className="px-2 pt-2 pb-3 space-y-1 border-t border-gray-200">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            data-testid={`mobile-nav-${link.label.toLowerCase()}`}
          >
            <a
              className={`block px-3 py-2 text-base font-medium transition-colors ${
                currentLocation === link.href
                  ? "text-warm-orange"
                  : "text-gray-900 hover:text-warm-orange"
              }`}
            >
              {link.label}
            </a>
          </Link>
        ))}
        <div className="pt-4 pb-3 border-t border-gray-200">
          <div className="flex items-center space-x-3 px-3">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 border-warm-orange text-warm-orange hover:bg-warm-orange hover:text-white"
              data-testid="mobile-button-login"
            >
              Login
            </Button>
            <Button
              size="sm"
              className="flex-1 bg-warm-orange hover:bg-warm-orange-hover text-white"
              data-testid="mobile-button-signup"
            >
              Sign Up
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
