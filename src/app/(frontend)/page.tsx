import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PlayCircle, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { LeadMagnetCard } from '@/components/LeadMagnetCard'
import type { Metadata } from 'next'
import { generateMeta } from '@/utilities/generateMeta'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getPayload({ config: configPromise })
  const page = await payload.find({
    collection: 'pages',
    where: {
      slug: {
        equals: 'home',
      },
    },
    limit: 1,
  })

  if (page.docs[0]) {
    return generateMeta({ doc: page.docs[0] })
  }

  return {
    title: 'MAMY jak TY - Wsparcie dla Mam',
    description: 'Platforma contentowa i społeczność dla mam.',
  }
}

export default async function Page() {
  const payload = await getPayload({ config: configPromise })

  // Fetch Latest Video
  const videoQuery = await payload.find({
    collection: 'videos',
    limit: 1,
    sort: '-publishedAt',
  })
  const latestVideo = videoQuery.docs[0]

  // Fetch Lead Magnets
  const leadMagnetsQuery = await payload.find({
    collection: 'lead-magnets',
    limit: 3,
  })

  // Fetch Latest Posts
  const postsQuery = await payload.find({
    collection: 'posts',
    limit: 3,
    sort: '-publishedAt',
  })

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full py-2 md:py-4 lg:py-8 xl:py-12 overflow-hidden">
        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16 items-center">
            
            {/* Tekst po lewej */}
            <div className="flex flex-col justify-center space-y-6 lg:order-1 order-2">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-7xl/none text-foreground">
                  MAMY jak TY
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl lg:text-2xl leading-relaxed">
                  Autentyczne wsparcie w macierzyństwie. <br/>
                  Dołącz do społeczności kobiet, które budują swoją drogę.
                </p>
              </div>
              <div className="flex flex-col gap-3 min-[400px]:flex-row pt-4">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 h-auto rounded-full shadow-lg hover:shadow-xl transition-all">
                  Dołącz do Newslettera
                </Button>
                <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 h-auto rounded-full border-2">
                  <Link href="#videos">Obejrzyj najnowszy odcinek</Link>
                </Button>
              </div>
            </div>

            {/* Twarze (Banner) po prawej */}
            <div className="flex items-center justify-center lg:justify-end lg:order-2 order-1 relative">
               {/* Decorative blob backing */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/10 rounded-full blur-3xl -z-10 opacity-70"></div>
               
               <div className="relative w-full max-w-[600px] aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-500 ease-out">
                 <Image 
                    src="/banner.jpg" 
                    alt="MAMY jak TY Banner" 
                    fill 
                    className="object-cover object-right"
                    priority
                 />
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Latest Video Section */}
      {latestVideo && (
        <section id="videos" className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-8 text-center text-foreground">
              Najnowszy Odcinek
            </h2>
            <div className="mx-auto max-w-4xl aspect-video rounded-xl overflow-hidden shadow-xl bg-black relative group cursor-pointer">
              {latestVideo.thumbnailUrl ? (
                <div className="relative w-full h-full">
                  <Image 
                    src={latestVideo.thumbnailUrl} 
                    alt={latestVideo.title} 
                    fill 
                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <PlayCircle className="w-20 h-20 text-white opacity-80 group-hover:scale-110 transition-transform" />
                  </div>
                  <a href={latestVideo.videoUrl} target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-10">
                    <span className="sr-only">Obejrzyj {latestVideo.title}</span>
                  </a>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-white">
                  Brak miniaturki
                </div>
              )}
            </div>
            <div className="mt-6 text-center">
              <h3 className="text-2xl font-bold">{latestVideo.title}</h3>
              {latestVideo.description && (
                <p className="text-muted-foreground mt-2 max-w-2xl mx-auto line-clamp-2">
                  {latestVideo.description}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Lead Magnets Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary/10">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-8 text-center text-foreground">
            Darmowe Materiały
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {leadMagnetsQuery.docs.map((magnet: any) => (
              <LeadMagnetCard key={magnet.id} magnet={magnet} />
            ))}
            {leadMagnetsQuery.docs.length === 0 && (
              <div className="col-span-full text-center text-muted-foreground">
                Jeszcze nie dodano żadnych materiałów.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Latest Posts Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex justify-between items-center mb-8">
             <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
               Z Bloga
             </h2>
             <Button variant="ghost" asChild>
               <Link href="/posts" className="gap-2">Zobacz wszystkie <ArrowRight className="w-4 h-4"/></Link>
             </Button>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {postsQuery.docs.map((post: any) => (
              <Card key={post.id} className="bg-card shadow-sm hover:shadow-md transition-shadow flex flex-col h-full border-none ring-1 ring-border/20">
                <div className="aspect-video relative bg-muted rounded-t-xl overflow-hidden">
                   {post.meta?.image && typeof post.meta.image !== 'string' && post.meta.image.url && (
                        <Image src={post.meta.image.url} alt={post.meta.image.alt || post.title} fill className="object-cover" />
                   )}
                </div>
                <CardHeader>
                  <div className="text-sm text-primary font-medium mb-2">
                    {new Date(post.publishedAt || post.createdAt).toLocaleDateString('pl-PL')}
                  </div>
                  <CardTitle className="line-clamp-2 leading-tight">
                    <Link href={`/posts/${post.slug}`} className="hover:text-primary transition-colors">
                      {post.title}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                   <p className="text-muted-foreground line-clamp-3 text-sm">
                     {post.meta?.description}
                   </p>
                </CardContent>
              </Card>
            ))}
             {postsQuery.docs.length === 0 && (
              <div className="col-span-full text-center text-muted-foreground">
                Jeszcze nie dodano żadnych wpisów.
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
