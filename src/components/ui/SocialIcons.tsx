import { Mail } from 'lucide-react'
import { FaLinkedinIn } from 'react-icons/fa'
import { aboutData } from '../../data/about'

export default function SocialIcons() {
  return (
    <div className="fixed left-5 bottom-6 z-50 hidden lg:flex flex-col items-center gap-5">
      <a href={aboutData.linkedin} target="_blank" rel="noreferrer" data-cursor="hover"
         className="text-subtle hover:text-cyan2 transition-colors" aria-label="LinkedIn">
        <FaLinkedinIn size={16} />
      </a>
      <a href={`mailto:${aboutData.email}`} data-cursor="hover"
         className="text-subtle hover:text-cyan2 transition-colors" aria-label="Email">
        <Mail size={17} />
      </a>
      <div className="w-px h-16 bg-gradient-to-b from-white/20 to-transparent" />
    </div>
  )
}
