import data from '../data/portfolioData.js'

export default function Footer() {
  return (
    <footer className="border-t border-line/70">
      <div className="container-x flex flex-col items-center justify-between gap-3 py-8 text-sm text-mute sm:flex-row">
        <p>© {new Date().getFullYear()} {data.meta.name}</p>
        <a href="#top" className="hover:text-accent">Back to top</a>
      </div>
    </footer>
  )
}
