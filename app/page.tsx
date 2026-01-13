import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, XCircle, CheckCircle } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance mb-6">
            Comparación de Buenas vs Malas Prácticas Web
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground text-pretty max-w-2xl mx-auto mb-12 leading-relaxed">
            Explora dos implementaciones del mismo concepto: una que muestra errores comunes y otra que demuestra las
            mejores prácticas.
          </p>

          {/* Comparison Cards */}
          <div className="grid md:grid-cols-2 gap-6 mt-16">
            {/* Bad Example Card */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-destructive/20 rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
              <div className="relative bg-card border-2 border-destructive/40 rounded-xl p-8 hover:border-destructive/60 transition-colors">
                <div className="flex items-center justify-center w-16 h-16 bg-destructive/10 rounded-lg mb-6 mx-auto">
                  <XCircle className="w-8 h-8 text-destructive" />
                </div>
                <h2 className="text-2xl font-bold mb-3 text-destructive">Versión Incorrecta</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Múltiples problemas de diseño, accesibilidad, código y responsive. Un ejemplo de cómo NO construir
                  sitios web.
                </p>
                <div className="space-y-2 text-sm text-left mb-6">
                  <div className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Diseño visual pobre</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Sin accesibilidad</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Código desorganizado</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">No responsive</span>
                  </div>
                </div>
                <Button asChild variant="destructive" size="lg" className="w-full group">
                  <Link href="/bad-example" className="flex items-center justify-center gap-2">
                    Ver Ejemplo Malo
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Good Example Card */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-primary/20 rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
              <div className="relative bg-card border-2 border-primary/40 rounded-xl p-8 hover:border-primary/60 transition-colors">
                <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-lg mb-6 mx-auto">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold mb-3 text-primary">Versión Correcta</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Implementación profesional siguiendo todas las mejores prácticas de diseño, accesibilidad y desarrollo
                  web moderno.
                </p>
                <div className="space-y-2 text-sm text-left mb-6">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Diseño profesional</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Totalmente accesible</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Código limpio y organizado</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Completamente responsive</span>
                  </div>
                </div>
                <Button asChild size="lg" className="w-full group">
                  <Link href="/good-example" className="flex items-center justify-center gap-2">
                    Ver Ejemplo Bueno
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
