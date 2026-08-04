import type { ReactNode, SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function createIcon(name: string, paths: ReactNode) {
  function Icon({ size = 24, ...props }: IconProps) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        {paths}
      </svg>
    )
  }
  Icon.displayName = name
  return Icon
}

export const ArrowDown = createIcon('ArrowDown', <><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></>)
export const Download = createIcon('Download', <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" /><path d="M12 15V3" /></>)
export const ShieldCheck = createIcon('ShieldCheck', <><path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3z" /><path d="m9 12 2 2 4-4" /></>)
export const Check = createIcon('Check', <path d="m20 6-11 11-5-5" />)
export const BriefcaseBusiness = createIcon('BriefcaseBusiness', <><path d="M12 12h.01" /><path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /><path d="M22 13a18 18 0 0 1-20 0" /><rect width="20" height="14" x="2" y="6" rx="2" /></>)
export const MapPin = createIcon('MapPin', <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>)
export const Bot = createIcon('Bot', <><rect width="18" height="10" x="3" y="11" rx="2" /><circle cx="12" cy="5" r="2" /><path d="M12 7v4M8 16h.01M16 16h.01" /></>)
export const Braces = createIcon('Braces', <><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" /><path d="M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" /></>)
export const DatabaseZap = createIcon('DatabaseZap', <><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v7c0 1.7 4 3 9 3" /><path d="M3 12v7c0 1.7 4 3 9 3" /><path d="m19 16-3 5h4l-3 5" /></>)
export const Workflow = createIcon('Workflow', <><rect width="8" height="6" x="3" y="3" rx="1" /><path d="M7 9v4a2 2 0 0 0 2 2h6" /><rect width="6" height="6" x="15" y="12" rx="1" /></>)
export const ExternalLink = createIcon('ExternalLink', <><path d="M15 3h6v6" /><path d="m10 14 11-11" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></>)
export const GitBranch = createIcon('GitBranch', <><line x1="6" x2="6" y1="3" y2="15" /><circle cx="18" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M18 9a9 9 0 0 1-9 9" /></>)
export const Award = createIcon('Award', <><circle cx="12" cy="8" r="6" /><path d="M15.5 13 17 22l-5-3-5 3 1.5-9" /></>)
export const GraduationCap = createIcon('GraduationCap', <><path d="m2 10 10-5 10 5-10 5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></>)
export const FileText = createIcon('FileText', <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h8M8 9h2" /></>)
export const Mail = createIcon('Mail', <><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-10 6L2 7" /></>)
export const Menu = createIcon('Menu', <><path d="M4 6h16M4 12h16M4 18h16" /></>)
export const X = createIcon('X', <><path d="M18 6 6 18M6 6l12 12" /></>)
