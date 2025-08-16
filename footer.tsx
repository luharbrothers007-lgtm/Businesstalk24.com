export default function Footer() {
  const footerLinks = [
    { href: "#", label: "About" },
    { href: "#", label: "Contact" },
    { href: "#", label: "Terms" },
    { href: "#", label: "Privacy" },
  ];

  return (
    <footer className="bg-warm-orange text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-orange-200 transition-colors"
                data-testid={`footer-${link.label.toLowerCase()}`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 text-orange-200">
            <p>&copy; 2024 Businesstalk24. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
