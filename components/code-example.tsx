import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface CodeExampleProps {
  title: string
  badCode: string
  goodCode: string
  explanation: string
}

export function CodeExample({ title, badCode, goodCode, explanation }: CodeExampleProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xl font-semibold mb-2 text-balance">{title}</h3>
        <p className="text-muted-foreground text-pretty leading-relaxed">{explanation}</p>
      </div>

      <Tabs defaultValue="bad" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="bad">Mal Ejemplo</TabsTrigger>
          <TabsTrigger value="good">Buen Ejemplo</TabsTrigger>
        </TabsList>

        <TabsContent value="bad">
          <Card className="bg-red-500/5 border-red-500/50">
            <pre className="p-4 overflow-x-auto">
              <code className="text-sm">{badCode}</code>
            </pre>
          </Card>
        </TabsContent>

        <TabsContent value="good">
          <Card className="bg-green-500/5 border-green-500/50">
            <pre className="p-4 overflow-x-auto">
              <code className="text-sm">{goodCode}</code>
            </pre>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
