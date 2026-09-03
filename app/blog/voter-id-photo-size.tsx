'use client'

export default function BlogPost() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-slate-900">Voter ID Photo Size Guide - 200×250px Requirements</h1>
          <p className="text-slate-600 mt-2">Official specifications and step-by-step guide for perfect voter ID photos</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <article className="bg-white rounded-lg p-8 shadow-md">
          
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Introduction</h2>
            <p className="text-slate-700 mb-4">When applying for a voter ID in India, your photograph must meet specific government specifications. Many people don't know the exact requirements and end up submitting incorrect photos, which leads to rejection and delays.</p>
            <p className="text-slate-700">This comprehensive guide explains everything you need to know about voter ID photo specifications, why these requirements exist, and how to prepare the perfect photo.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Official Voter ID Photo Specifications</h2>
            
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
              <h3 className="font-bold text-slate-900 mb-2">Dimensions</h3>
              <ul className="text-slate-700 space-y-1">
                <li>• Width: 200 pixels</li>
                <li>• Height: 250 pixels</li>
                <li>• Aspect Ratio: 4:5 (portrait orientation)</li>
              </ul>
            </div>

            <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4">
              <h3 className="font-bold text-slate-900 mb-2">File Requirements</h3>
              <ul className="text-slate-700 space-y-1">
                <li>• Format: JPG or JPEG only</li>
                <li>• File Size: Maximum 20 KB</li>
                <li>• Quality: Clear and recent photograph</li>
                <li>• Color: Color photo preferred</li>
              </ul>
            </div>

            <div className="bg-purple-50 border-l-4 border-purple-500 p-4">
              <h3 className="font-bold text-slate-900 mb-2">Photo Quality Requirements</h3>
              <ul className="text-slate-700 space-y-1">
                <li>• Face clearly visible (frontal view)</li>
                <li>• Recent photo (within 6 months)</li>
                <li>• White or light background</li>
                <li>• Good lighting (no harsh shadows)</li>
                <li>• Both ears visible</li>
                <li>• Natural expression (mouth closed)</li>
                <li>• No glasses with reflections</li>
                <li>• No head coverings (except religious)</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Why These Specifications?</h2>
            
            <h3 className="font-bold text-slate-900 mt-4 mb-2">Facial Recognition</h3>
            <p className="text-slate-700 mb-4">The 200×250px size provides optimal resolution for government facial recognition systems to accurately identify and verify your identity.</p>

            <h3 className="font-bold text-slate-900 mt-4 mb-2">Data Storage</h3>
            <p className="text-slate-700 mb-4">The 20 KB limit ensures efficient digital storage and quick access to voter records without requiring massive server infrastructure.</p>

            <h3 className="font-bold text-slate-900 mt-4 mb-2">Fraud Prevention</h3>
            <p className="text-slate-700 mb-4">Standard specifications make it harder to submit fake or altered photos. Frontal requirements and lighting standards prevent easy manipulation.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">How to Prepare Your Voter ID Photo</h2>
            
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold text-slate-900">Step 1: Take Quality Photograph</h3>
                <p className="text-slate-700">Use 12MP+ camera, bright lighting, white background, portrait orientation, face centered.</p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold text-slate-900">Step 2: Check Before Processing</h3>
                <p className="text-slate-700">Verify face is clear, ears visible, background plain, no reflections, expression natural.</p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold text-slate-900">Step 3: Use Free Photo Compressor</h3>
                <p className="text-slate-700">Visit our tool, select Voter ID preset, adjust quality (75-85%), download compressed photo.</p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold text-slate-900">Step 4: Verify Final Photo</h3>
                <p className="text-slate-700">Check dimensions are 200×250px, file size under 20KB, quality acceptable, face clear.</p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold text-slate-900">Step 5: Upload to Portal</h3>
                <p className="text-slate-700">Login to voter registration, upload photo, submit application. Done!</p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Common Mistakes to Avoid</h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-red-50 p-4 rounded">
                <h3 className="font-bold text-red-900">❌ Wrong Dimensions</h3>
                <p className="text-sm text-red-800">Using 200×300 instead of 200×250</p>
              </div>

              <div className="bg-green-50 p-4 rounded">
                <h3 className="font-bold text-green-900">✅ Solution</h3>
                <p className="text-sm text-green-800">Always use exactly 200×250px</p>
              </div>

              <div className="bg-red-50 p-4 rounded">
                <h3 className="font-bold text-red-900">❌ File Too Large</h3>
                <p className="text-sm text-red-800">Submitting 150KB photo</p>
              </div>

              <div className="bg-green-50 p-4 rounded">
                <h3 className="font-bold text-green-900">✅ Solution</h3>
                <p className="text-sm text-green-800">Compress to maximum 20KB</p>
              </div>

              <div className="bg-red-50 p-4 rounded">
                <h3 className="font-bold text-red-900">❌ Poor Quality</h3>
                <p className="text-sm text-red-800">Over-compressing to 30%</p>
              </div>

              <div className="bg-green-50 p-4 rounded">
                <h3 className="font-bold text-green-900">✅ Solution</h3>
                <p className="text-sm text-green-800">Use 75-85% quality</p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Use Our Free Photo Compressor</h2>
            
            <p className="text-slate-700 mb-4">Our online photo compressor is specifically designed for Indian government documents:</p>
            
            <div className="bg-blue-50 p-6 rounded-lg mb-4">
              <h3 className="font-bold text-slate-900 mb-3">Why Use Our Tool?</h3>
              <ul className="text-slate-700 space-y-2">
                <li>✓ Automatically resizes to 200×250px</li>
                <li>✓ Compresses to meet 20KB limit</li>
                <li>✓ Maintains photo quality (75-85%)</li>
                <li>✓ 100% browser-based (no uploads)</li>
                <li>✓ Completely free</li>
                <li>✓ No registration required</li>
              </ul>
            </div>

            <a href="/" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
              Compress Your Voter ID Photo Now →
            </a>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">FAQ</h2>
            
            <div className="space-y-4">
              <div className="border-b pb-4">
                <h3 className="font-bold text-slate-900 mb-2">Q: Can I use an old photograph?</h3>
                <p className="text-slate-700">A: No. Election Commission requires recent photos (within 6 months). Old photos will be rejected.</p>
              </div>

              <div className="border-b pb-4">
                <h3 className="font-bold text-slate-900 mb-2">Q: What if my photo is 25KB instead of 20KB?</h3>
                <p className="text-slate-700">A: Use our compressor. The tool automatically adjusts quality to meet the 20KB limit.</p>
              </div>

              <div className="border-b pb-4">
                <h3 className="font-bold text-slate-900 mb-2">Q: Can I use PNG format?</h3>
                <p className="text-slate-700">A: No. Only JPG/JPEG format is accepted. PNG files will be rejected.</p>
              </div>

              <div className="border-b pb-4">
                <h3 className="font-bold text-slate-900 mb-2">Q: Do I need the aspect ratio exactly?</h3>
                <p className="text-slate-700">A: Yes. The 4:5 aspect ratio (200×250px) is mandatory for facial recognition systems.</p>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 mb-2">Q: What if my application is rejected?</h3>
                <p className="text-slate-700">A: Most rejections are due to photo issues. Retake your photo following this guide and resubmit using our compressor.</p>
              </div>
            </div>
          </section>

          <section className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Conclusion</h2>
            <p className="text-slate-700 mb-4">Meeting voter ID photo requirements is simple when you know the exact specifications. The 200×250px dimension, 20KB file size limit, and photo quality requirements ensure secure voter verification.</p>
            <p className="text-slate-700 mb-4">By following this guide and using our free photo compressor, you can prepare a perfect voter ID photo that will be accepted on your first submission.</p>
            <a href="/" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
              Compress Your Photo Now →
            </a>
          </section>

        </article>
      </main>
    </div>
  )
}

