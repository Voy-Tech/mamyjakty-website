import type { Metadata } from 'next'

import { RelatedPosts } from '@/blocks/RelatedPosts/Component'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import RichText from '@/components/RichText'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PlayCircle } from 'lucide-react'

import type { Post } from '@/payload-types'

import { PostHero } from '@/heros/PostHero'
import { generateMeta } from '@/utilities/generateMeta'
import PageClient from './page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const posts = await payload.find({
    collection: 'posts',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = posts.docs.map(({ slug }) => {
    return { slug }
  })

  return params
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function Post({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const url = '/posts/' + decodedSlug
  const post = await queryPostBySlug({ slug: decodedSlug })

  if (!post) return <PayloadRedirects url={url} />

  return (
    <article className="pt-16 pb-16">
      <PageClient />

      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <PostHero post={post} />

      <div className="flex flex-col items-center gap-4 pt-8">
        <div className="container relative">
          <RichText className="max-w-[48rem] mx-auto mb-12" data={post.content} enableGutter={false} />
          
          {/* Related Video Section */}
          {post.relatedVideo && typeof post.relatedVideo === 'object' && (
            <div className="max-w-[48rem] mx-auto mb-12">
               <Card className="bg-card shadow-lg border-primary/20">
                 <CardHeader>
                   <CardTitle className="flex items-center gap-2">
                     <PlayCircle className="w-6 h-6 text-primary" />
                     Obejrzyj Odcinek
                   </CardTitle>
                   <CardDescription>
                     Ten wpis jest rozwinięciem tematu z filmu.
                   </CardDescription>
                 </CardHeader>
                 <CardContent>
                    <div className="aspect-video w-full rounded-md overflow-hidden bg-black">
                       <iframe 
                         width="100%" 
                         height="100%" 
                         src={`https://www.youtube.com/embed/${getYouTubeId(post.relatedVideo.videoUrl)}`} 
                         title={post.relatedVideo.title} 
                         frameBorder="0" 
                         allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                         allowFullScreen
                       ></iframe>
                    </div>
                 </CardContent>
                 <CardFooter className="justify-center">
                    <Button variant="outline" asChild>
                      <a href={post.relatedVideo.videoUrl} target="_blank" rel="noopener noreferrer">
                        Obejrzyj na YouTube
                      </a>
                    </Button>
                 </CardFooter>
               </Card>
            </div>
          )}

          {/* Newsletter CTA */}
          <div className="max-w-[48rem] mx-auto mb-12 bg-secondary/20 p-8 rounded-xl text-center">
             <h3 className="text-2xl font-bold mb-4">Dołącz do społeczności MAMY jak TY</h3>
             <p className="mb-6 text-muted-foreground">Otrzymuj darmowe materiały i powiadomienia o nowych treściach.</p>
             <div className="flex flex-col sm:flex-row gap-2 max-w-sm mx-auto">
               <Input placeholder="Twój adres email" type="email" />
               <Button>Zapisz się</Button>
             </div>
          </div>

          {post.relatedPosts && post.relatedPosts.length > 0 && (
            <RelatedPosts
              className="mt-12 max-w-[52rem] lg:grid lg:grid-cols-subgrid col-start-1 col-span-3 grid-rows-[2fr]"
              docs={post.relatedPosts.filter((post) => typeof post === 'object')}
            />
          )}
        </div>
      </div>
    </article>
  )
}

function getYouTubeId(url: string) {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const post = await queryPostBySlug({ slug: decodedSlug })

  return generateMeta({ doc: post })
}

const queryPostBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'posts',
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})
