'use client'

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-char-800 px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-2xl">🔥</span>
            <span className="font-display font-bold text-lg">Roast My Landing Page</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-char-400">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              Twitter
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-char-800 text-center text-char-500 text-sm">
          <p>© {new Date().getFullYear()} Roast My Landing Page. All rights reserved.</p>
          <p className="mt-2">Made with 🔥 and a lot of brutal honesty.</p>
        </div>
      </div>
    </footer>
  )
}
