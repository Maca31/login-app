"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Apple, CircleUserRound } from "lucide-react"
import { supabase } from "@/lib/supabase"

interface RegistrationData {
  id: string
  email: string
  created_at: string
}

export default function LoginForm() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [registrationData, setRegistrationData] = useState<RegistrationData | null>(null)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setRegistrationData(null)

    try {
      // Insertar el email en la tabla 'emails'
      const { data, error } = await supabase
        .from('emails')
        .insert([
          { email: email }
        ])
        .select()
        .single()

      if (error) {
        throw error
      }

      setRegistrationData(data)
      setEmail("")
    } catch (error: any) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <Card className="w-full max-w-md border-input/30 bg-gradient-to-b from-background/60 to-background/30 backdrop-blur">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 grid size-9 place-items-center rounded-md bg-primary/20 text-primary">
            <CircleUserRound className="size-5" />
          </div>
          <CardTitle className="text-xl">Welcome to Acme Inc.</CardTitle>
          <CardDescription>Don’t have an account? Sign up</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="pl-9"
                />
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Saving..." : "Login"}
            </Button>

            <div className="relative py-1 text-center text-xs text-muted-foreground">
              <span className="bg-background px-2 relative z-10">or</span>
              <div className="absolute inset-0 top-1/2 -z-0 border-t border-border" />
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              <Button variant="outline" type="button">
                <Apple className="mr-2 size-4" /> Continue with Apple
              </Button>
              <Button variant="outline" type="button">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="mr-2 size-4"><path d="M12 2a10 10 0 100 20 10 10 0 000-20Zm4.93 6.588l-1.414 1.414A3.987 3.987 0 0016 12a4 4 0 11-4-4c.742 0 1.432.216 2.012.588l1.414-1.414A6.004 6.004 0 006 12a6 6 0 1010.93-3.412Z" fill="currentColor"/></svg>
                Continue with Google
              </Button>
            </div>
          </form>

          {error && (
            <div className="mt-4 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>
          )}

          {registrationData && (
            <div className="mt-4 rounded-md border border-emerald-500/20 bg-emerald-500/10 p-4">
              <h3 className="mb-2 text-sm font-medium text-emerald-300">Logged in</h3>
              <div className="space-y-1 text-xs text-emerald-200">
                <div className="break-all"><span className="font-semibold">UUID:</span> {registrationData.id}</div>
                <div><span className="font-semibold">Email:</span> {registrationData.email}</div>
                <div><span className="font-semibold">Timestamp:</span> {new Date(registrationData.created_at).toLocaleString('es-ES')}</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
