import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function NotFound() {
  return (
    <div className="container mx-auto max-w-md py-16 px-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-4xl">404</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-center text-muted-foreground">
            Página não encontrada
          </p>
          <div className="flex justify-center">
            <Button asChild>
              <Link to="/">Voltar para a Home</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
