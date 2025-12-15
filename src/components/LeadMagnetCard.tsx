'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Download, Lock, CheckCircle } from 'lucide-react'
import Image from 'next/image'

interface LeadMagnet {
  id: string
  title: string
  description?: string
  coverImage?: any
  file?: any
  accessType?: 'open' | 'gated'
}

export function LeadMagnetCard({ magnet }: { magnet: LeadMagnet }) {
  const [isOpen, setIsOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const isGated = magnet.accessType === 'gated'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })
      setIsSubmitted(true)
    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const downloadUrl = magnet.file?.url

  return (
    <Card className="bg-card shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
      <CardHeader>
        <CardTitle>{magnet.title}</CardTitle>
        <CardDescription>{isGated ? 'Dostęp wymaga zapisu' : 'Darmowy dostęp'}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="aspect-[4/3] relative bg-muted rounded-md mb-4 flex items-center justify-center overflow-hidden">
          {magnet.coverImage && typeof magnet.coverImage !== 'string' && magnet.coverImage.url ? (
            <Image src={magnet.coverImage.url} alt={magnet.coverImage.alt || magnet.title} fill className="object-cover" />
          ) : (
            <Download className="w-12 h-12 text-muted-foreground" />
          )}
        </div>
        <p className="text-sm text-muted-foreground line-clamp-3">
          {magnet.description}
        </p>
      </CardContent>
      <CardFooter>
        {!isGated ? (
           <Button className="w-full gap-2" asChild>
             <a href={downloadUrl} target="_blank" rel="noopener noreferrer">
               <Download className="w-4 h-4" /> Pobierz
             </a>
           </Button>
        ) : (
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button className="w-full gap-2">
                <Lock className="w-4 h-4" /> Odblokuj Dostęp
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>{isSubmitted ? 'Sukces!' : 'Pobierz Materiał'}</DialogTitle>
                <DialogDescription>
                  {isSubmitted 
                    ? 'Dziękujemy za zapis. Możesz teraz pobrać plik.' 
                    : 'Podaj swój adres e-mail, aby otrzymać darmowy dostęp do materiałów.'}
                </DialogDescription>
              </DialogHeader>
              
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="email">Adres Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="twoj@email.com" 
                      required 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? 'Zapisywanie...' : 'Zapisz się i Pobierz'}
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    Zapisując się, akceptujesz naszą Politykę Prywatności.
                  </p>
                </form>
              ) : (
                <div className="flex flex-col gap-4 py-4 items-center">
                  <CheckCircle className="w-16 h-16 text-green-500" />
                  <Button className="w-full gap-2" asChild>
                    <a href={downloadUrl} target="_blank" rel="noopener noreferrer">
                      <Download className="w-4 h-4" /> Pobierz Plik
                    </a>
                  </Button>
                </div>
              )}
            </DialogContent>
          </Dialog>
        )}
      </CardFooter>
    </Card>
  )
}
