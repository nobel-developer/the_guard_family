import { Shield } from 'lucide-react'

export default function PermissionShield({ size = 24, className = '', children }) {
  return (
    <div className="flex flex-col items-center">
      <Shield className={`mb-2 ${className}`} size={size} />
      {children}
    </div>
  )
}

