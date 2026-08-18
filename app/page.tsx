import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap } from "lucide-react"

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen p-8">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8" />
            <CardTitle className="text-2xl">School Management System</CardTitle>
          </div>
          <CardDescription>Design system successfully configured</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            All shadcn/ui components are installed and ready to use:
          </p>
          <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
            <li>Button</li>
            <li>Card</li>
            <li>Dialog</li>
            <li>Input</li>
            <li>Tabs</li>
            <li>Textarea</li>
            <li>ScrollArea</li>
          </ul>
          <Button className="w-full">Get Started</Button>
        </CardContent>
      </Card>
    </div>
  );
}
