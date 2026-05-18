import { ImageResponse } from '@vercel/og'

export const config = {
   runtime: 'edge',
}

export default async function handler(req) {
   try {
      const { searchParams } = new URL(req.url, `https://${req.headers.host}`)
      const rawImageUrl = searchParams.get('image')

      if (!rawImageUrl) {
         return new Response('Error: Missing "image" parameter', {
            status: 400,
         })
      }

      const imageUrl = decodeURIComponent(rawImageUrl)
      const width = parseInt(searchParams.get('width')) || 1200
      const height = parseInt(searchParams.get('height')) || 630
      const overlayWidth = (height * 9) / 16

      if (!isValidUrl(imageUrl)) {
         return new Response('Error: Invalid "image" URL', { status: 400 })
      }

      const imageResponse = await fetch(imageUrl)

      if (!imageResponse.ok) {
         return new Response(
            `Error: Unable to fetch image. Status: ${imageResponse.status}`,
            { status: 400 }
         )
      }

      const contentType =
         imageResponse.headers.get('Content-Type') || 'image/jpeg'
      const imageBuffer = await imageResponse.arrayBuffer()

      if (!imageBuffer || imageBuffer.byteLength === 0) {
         return new Response('Error: Image data is empty.', { status: 500 })
      }

      const ogImage = new ImageResponse(
         (
            <div
               style={{
                  position: 'relative',
                  width: `${width}px`,
                  height: `${height}px`,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  overflow: 'hidden',
                  background: '#f3f4f6',
               }}
            >
               <div
                  style={{
                     position: 'absolute',
                     top: 0,
                     left: 0,
                     width: '100%',
                     height: '100%',
                     backgroundImage: `url(${imageUrl})`,
                     backgroundSize: 'cover',
                     backgroundPosition: 'center',
                     filter: 'blur(15px)',
                  }}
               />
               <img
                  src={imageUrl}
                  alt="Main"
                  style={{
                     zIndex: 1,
                     width: `${overlayWidth}px`,
                     height: '100%',
                     objectFit: 'cover',
                     boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
                     borderRadius: '8px',
                  }}
               />
            </div>
         ),
         {
            width,
            height,
         }
      )

      // *** KEY CHANGE: Return the response directly from ImageResponse ***
      return ogImage
   } catch (error) {
      console.error('OG Image Generation Error:', error) // Log the full error for debugging
      return new Response(`Error: ${error.message}`, { status: 500 })
   }
}

function isValidUrl(string) {
   try {
      new URL(string)
      return true
   } catch (_) {
      return false
   }
}
