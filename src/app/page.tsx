import { ArrowDownIcon, CodeBracketIcon, RocketLaunchIcon, UserIcon } from '@heroicons/react/24/outline'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-white">
              Portfolio
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-white hover:text-purple-300 transition-colors">About</a>
              <a href="#skills" className="text-white hover:text-purple-300 transition-colors">Skills</a>
              <a href="#projects" className="text-white hover:text-purple-300 transition-colors">Projects</a>
              <a href="#contact" className="text-white hover:text-purple-300 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center">
              <UserIcon className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
              Your Name
            </h1>
            <p className="text-xl md:text-2xl text-purple-200 mb-8">
              Frontend Developer & UI/UX Designer
            </p>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-12">
              美しく機能的なWebアプリケーションを作成することを情熱としています。
              モダンな技術スタックを使用して、ユーザー体験を重視した開発を行います。
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105">
              <RocketLaunchIcon className="w-5 h-5 inline mr-2" />
              プロジェクトを見る
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-purple-900 transition-all duration-300">
              <CodeBracketIcon className="w-5 h-5 inline mr-2" />
              コードを見る
            </button>
          </div>
          
          <div className="mt-16">
            <ArrowDownIcon className="w-8 h-8 text-white mx-auto animate-bounce" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-6">私について</h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                フロントエンド開発に情熱を注ぐエンジニアです。React、Next.js、TypeScriptなどの
                モダンな技術を使用して、ユーザー体験を重視したWebアプリケーションを開発しています。
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                デザインとコードの両方に興味があり、美しく機能的なインターフェースを作成することを
                心がけています。常に新しい技術を学び、スキルを向上させることに取り組んでいます。
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl p-8 backdrop-blur-sm">
              <h4 className="text-xl font-semibold text-white mb-4">技術スタック</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-lg p-4 text-center">
                  <div className="text-white font-semibold">React</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4 text-center">
                  <div className="text-white font-semibold">Next.js</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4 text-center">
                  <div className="text-white font-semibold">TypeScript</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4 text-center">
                  <div className="text-white font-semibold">Tailwind CSS</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">Skills</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-white mb-4">Frontend</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• React / Next.js</li>
                <li>• TypeScript / JavaScript</li>
                <li>• Tailwind CSS / CSS Modules</li>
                <li>• HTML5 / CSS3</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-white mb-4">Tools & Libraries</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Git / GitHub</li>
                <li>• Vercel / Netlify</li>
                <li>• Figma / Adobe XD</li>
                <li>• VS Code</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-white mb-4">Other</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• UI/UX Design</li>
                <li>• Responsive Design</li>
                <li>• Performance Optimization</li>
                <li>• SEO</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
              <div className="bg-gradient-to-r from-purple-400 to-pink-400 h-48 rounded-lg mb-4 flex items-center justify-center">
                <CodeBracketIcon className="w-16 h-16 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">E-Commerce App</h3>
              <p className="text-gray-300 mb-4">
                ReactとNext.jsを使用したモダンなECサイト。レスポンシブデザインと優れたUXを実現。
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-purple-500/20 text-purple-200 px-2 py-1 rounded text-sm">React</span>
                <span className="bg-purple-500/20 text-purple-200 px-2 py-1 rounded text-sm">Next.js</span>
                <span className="bg-purple-500/20 text-purple-200 px-2 py-1 rounded text-sm">TypeScript</span>
              </div>
              <div className="flex gap-4">
                <a href="#" className="text-purple-300 hover:text-purple-200 transition-colors">Live Demo</a>
                <a href="#" className="text-purple-300 hover:text-purple-200 transition-colors">GitHub</a>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
              <div className="bg-gradient-to-r from-blue-400 to-cyan-400 h-48 rounded-lg mb-4 flex items-center justify-center">
                <RocketLaunchIcon className="w-16 h-16 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Task Management</h3>
              <p className="text-gray-300 mb-4">
                チーム向けのタスク管理アプリ。リアルタイム更新と直感的なUIを提供。
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-blue-500/20 text-blue-200 px-2 py-1 rounded text-sm">React</span>
                <span className="bg-blue-500/20 text-blue-200 px-2 py-1 rounded text-sm">Firebase</span>
                <span className="bg-blue-500/20 text-blue-200 px-2 py-1 rounded text-sm">Tailwind</span>
              </div>
              <div className="flex gap-4">
                <a href="#" className="text-blue-300 hover:text-blue-200 transition-colors">Live Demo</a>
                <a href="#" className="text-blue-300 hover:text-blue-200 transition-colors">GitHub</a>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
              <div className="bg-gradient-to-r from-green-400 to-emerald-400 h-48 rounded-lg mb-4 flex items-center justify-center">
                <UserIcon className="w-16 h-16 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Portfolio Website</h3>
              <p className="text-gray-300 mb-4">
                このポートフォリオサイト。Next.jsとTailwind CSSで作成されたモダンなデザイン。
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-green-500/20 text-green-200 px-2 py-1 rounded text-sm">Next.js</span>
                <span className="bg-green-500/20 text-green-200 px-2 py-1 rounded text-sm">Tailwind</span>
                <span className="bg-green-500/20 text-green-200 px-2 py-1 rounded text-sm">TypeScript</span>
              </div>
              <div className="flex gap-4">
                <a href="#" className="text-green-300 hover:text-green-200 transition-colors">Live Demo</a>
                <a href="#" className="text-green-300 hover:text-green-200 transition-colors">GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-8">Contact</h2>
          <p className="text-xl text-gray-300 mb-12">
            お仕事のご相談やご質問がございましたら、お気軽にお問い合わせください。
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="mailto:your.email@example.com" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105">
              Email Me
            </a>
            <a href="https://github.com/yourusername" className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-purple-900 transition-all duration-300">
              GitHub
            </a>
            <a href="https://linkedin.com/in/yourusername" className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-purple-900 transition-all duration-300">
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-black/40 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2024 Your Name. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
