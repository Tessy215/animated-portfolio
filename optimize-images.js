
import fs from "node:fs"
import path from "node:path"
import sharp from "sharp"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const publicFolder = path.join(__dirname, "public")

async function optimizeImages() {
  const files = fs.readdirSync(publicFolder)

  for (const file of files) {
    if (!/\.(png|jpe?g)$/i.test(file)) continue

    const input = path.join(publicFolder, file)
    const output = path.join(
      publicFolder,
      `${path.parse(file).name}.webp`
    )

    await sharp(input)
      .webp({ quality: 80, effort: 6 })
      .toFile(output)

    console.log(`Optimized: ${file}`)
  }

  console.log("Image optimization complete!")
}

optimizeImages().catch(console.error)
