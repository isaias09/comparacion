import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

interface PageHeaderProps {
  title: string
  description: string
  showBackButton?: boolean
  backHref?: string
}

export function PageHeader({ title, description, showBackButton = false, backHref = "/" }: PageHeaderProps) {
  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-balance mb-1">{title}</h1>
            <p className="text-sm text-muted-foreground text-pretty">{description}</p>
          </div>
          {showBackButton && (
            <Button variant="ghost" size="sm" asChild>
              <Link href={backHref} className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Volver</span>
              </Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
