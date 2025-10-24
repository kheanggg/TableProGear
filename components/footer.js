export default function Footer() {
  return (
    <footer className="bg-secondary border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms of Use
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Sales Policy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Legal
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Site Map
            </a>
          </div>
          <div className="text-sm text-muted-foreground">© 2025 Phone Inc. All rights reserved.</div>
        </div>
      </div>
    </footer>
  )
}
