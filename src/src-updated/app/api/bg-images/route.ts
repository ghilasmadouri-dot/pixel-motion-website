import { NextResponse } from 'next/server'
import { readdirSync } from 'fs'
import { join } from 'path'

export async function GET() {
  try {
    const bgImagesDir = join(process.cwd(), 'public', 'images', 'bg')
    console.log('📂 Lecture du dossier:', bgImagesDir)
    
    const files = readdirSync(bgImagesDir)
    const pngFiles = files
      .filter(file => file.toLowerCase().endsWith('.png'))
      .map(file => `/images/bg/${file}`)
    
    console.log(`✅ ${pngFiles.length} images PNG trouvées:`, pngFiles)
    
    return NextResponse.json({ 
      success: true,
      images: pngFiles,
      count: pngFiles.length
    })
    
  } catch (error) {
    console.error('❌ Erreur API bg-images:', error)
    
    return NextResponse.json({ 
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      images: [
        '/images/bg/clap-reel.png',
        '/images/bg/clap-reels.png',
        '/images/bg/film-strips.png',
        '/images/bg/reel-colorful.png',
        '/images/bg/timeline.png'
      ]
    }, { status: 200 })
  }
}