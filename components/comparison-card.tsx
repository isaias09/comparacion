import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle2 } from "lucide-react"

interface ComparisonCardProps {
  title: string
  description: string
  type: "good" | "bad"
  examples: string[]
}

export function ComparisonCard({ title, description, type, examples }: ComparisonCardProps) {
  const isGood = type === "good"
  const Icon = isGood ? CheckCircle2 : AlertCircle

  return (
    <Card className={`border-2 ${isGood ? "border-green-500/50" : "border-red-500/50"}`}>
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <Icon className={`w-5 h-5 ${isGood ? "text-green-500" : "text-red-500"}`} aria-hidden="true" />
          <Badge variant={isGood ? "default" : "destructive"}>{isGood ? "Buena Práctica" : "Mala Práctica"}</Badge>
        </div>
        <CardTitle className="text-balance">{title}</CardTitle>
        <CardDescription className="text-pretty leading-relaxed">{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {examples.map((example, index) => (
            <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>{example}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
