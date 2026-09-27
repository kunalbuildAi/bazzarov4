const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function processIcons() {
  const srcPath = 'C:/Users/ks209/.gemini/antigravity-ide/brain/ed5f0c3a-b3a8-411e-bfec-ac7eebd072dd/.user_uploaded/media_1790542784874.png';
  
  if (!fs.existsSync(srcPath)) {
    throw new Error('Source image not found: ' + srcPath);
  }

  // 1. Crop tightly to bounding box (778 x 813)
  const cropped = await sharp(srcPath)
    .extract({ left: 138, top: 82, width: 778, height: 813 })
    .toBuffer();

  // 2. Center inside a 1024x1024 square with breathing room (symbol ~720px tall)
  const targetSymbolHeight = 720;
  const resizedSymbol = await sharp(cropped)
    .resize({ height: targetSymbolHeight, fit: 'contain' })
    .toBuffer();

  const symbolMeta = await sharp(resizedSymbol).metadata();
  const left = Math.round((1024 - symbolMeta.width) / 2);
  const top = Math.round((1024 - symbolMeta.height) / 2);

  // A: White symbol on transparent 1024x1024
  const whiteOnTrans = await sharp({
    create: { width: 1024, height: 1024, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } }
  })
    .composite([{ input: resizedSymbol, left, top }])
    .png()
    .toBuffer();

  // B: Black/Ink symbol on transparent (invert colors)
  const rawWhite = await sharp(resizedSymbol).raw().toBuffer({ resolveWithObject: true });
  const rawInk = Buffer.from(rawWhite.data);
  for (let i = 0; i < rawInk.length; i += 4) {
    const a = rawInk[i + 3];
    if (a > 0) {
      // Signature dark ink #14120f
      rawInk[i] = 20;
      rawInk[i + 1] = 18;
      rawInk[i + 2] = 15;
    }
  }
  const resizedInkSymbol = await sharp(rawInk, {
    raw: { width: symbolMeta.width, height: symbolMeta.height, channels: 4 }
  }).png().toBuffer();

  const inkOnTrans = await sharp({
    create: { width: 1024, height: 1024, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } }
  })
    .composite([{ input: resizedInkSymbol, left, top }])
    .png()
    .toBuffer();

  // C: White symbol on solid black/ink background (1024x1024)
  const whiteOnBlack = await sharp({
    create: { width: 1024, height: 1024, channels: 4, background: { r: 15, g: 14, b: 12, alpha: 1 } }
  })
    .composite([{ input: resizedSymbol, left, top }])
    .png()
    .toBuffer();

  // Ensure directories exist
  fs.mkdirSync('public/images/logos', { recursive: true });

  // Write high-res outputs to public/images/logos/
  fs.writeFileSync('public/images/logos/bazzaro-mark-white.png', whiteOnTrans);
  fs.writeFileSync('public/images/logos/bazzaro-mark-dark.png', inkOnTrans);
  fs.writeFileSync('public/images/logos/bazzaro-icon.png', whiteOnBlack);
  fs.writeFileSync('public/logo-mark.png', whiteOnBlack);

  // Write Next.js App Router icons
  await sharp(whiteOnBlack).resize(512, 512).png().toFile('app/icon.png');
  await sharp(whiteOnBlack).resize(180, 180).png().toFile('app/apple-icon.png');
  await sharp(whiteOnBlack).resize(48, 48).png().toFile('public/favicon.ico');

  // Also create a crisp SVG for app/icon.svg and public/logo-mark.svg
  const png512 = await sharp(whiteOnBlack).resize(512, 512).png().toBuffer();
  const b64 = png512.toString('base64');
  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <image width="512" height="512" href="data:image/png;base64,${b64}"/>
</svg>
`;
  fs.writeFileSync('app/icon.svg', svgContent);
  fs.writeFileSync('public/logo-mark.svg', svgContent);

  console.log('Successfully generated all icon and favicon assets!');
}

processIcons().catch(err => {
  console.error(err);
  process.exit(1);
});
