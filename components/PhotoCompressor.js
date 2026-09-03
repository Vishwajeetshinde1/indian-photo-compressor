import React, { useState, useRef } from 'react';
import { Download, Upload, RotateCcw, Copy, Check, Settings } from 'lucide-react';

const PhotoCompressor = () => {
  const [image, setImage] = useState(null);
  const [compressed, setCompressed] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showCustomOptions, setShowCustomOptions] = useState(false);
  const [customWidth, setCustomWidth] = useState('200');
  const [customHeight, setCustomHeight] = useState('250');
  const [targetFileSize, setTargetFileSize] = useState('20');
  const [quality, setQuality] = useState('85');
  const fileInputRef = useRef(null);

  const presets = {
    voter_id: { name: 'Voter ID Photo', width: 200, height: 250, maxSize: 20, format: 'JPG', dpi: 72, description: 'Government of India Voter ID' },
    passport: { name: 'Passport Photo', width: 200, height: 230, maxSize: 10, format: 'JPG', dpi: 72, description: '35mm x 45mm equivalent' },
    aadhar: { name: 'Aadhaar Card', width: 245, height: 245, maxSize: 50, format: 'JPG', dpi: 72, description: 'Square format for Aadhaar' },
    driving_license: { name: 'Driving License', width: 100, height: 150, maxSize: 10, format: 'JPG', dpi: 72, description: 'Thumb size photo' },
    pan_card: { name: 'PAN Card Photo', width: 150, height: 200, maxSize: 100, format: 'JPG', dpi: 72, description: '50mm x 60mm' },
    signature: { name: 'Digital Signature', width: 140, height: 60, maxSize: 2, format: 'PNG', dpi: 72, description: 'For official documents' }
  };

  const compressImage = async (file, preset) => {
    setLoading(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = preset.width;
        canvas.height = preset.height;
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, preset.width, preset.height);
        
        let qualityLevel = 0.95;
        const tryCompress = () => {
          canvas.toBlob((blob) => {
            const sizeInKB = blob.size / 1024;
            if (sizeInKB <= preset.maxSize || qualityLevel <= 0.05) {
              setCompressed({
                blob, name: `compressed_${preset.name.replace(/\s+/g, '_').toLowerCase()}.jpg`,
                sizeKB: sizeInKB.toFixed(2), originalSizeKB: (file.size / 1024).toFixed(2),
                quality: (qualityLevel * 100).toFixed(0), dimensions: `${preset.width}×${preset.height}px`
              });
              setLoading(false);
            } else {
              qualityLevel -= 0.03;
              tryCompress();
            }
          }, 'image/jpeg', qualityLevel);
        };
        tryCompress();
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  };

  const compressImageCustom = async (file, width, height, maxSizeKB, qualityLevel) => {
    setLoading(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = width;
        canvas.height = height;
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        const aspectRatio = img.width / img.height;
        const canvasAspect = width / height;
        let drawWidth, drawHeight, drawX, drawY;
        
        if (aspectRatio > canvasAspect) {
          drawHeight = height;
          drawWidth = height * aspectRatio;
          drawX = (width - drawWidth) / 2;
          drawY = 0;
        } else {
          drawWidth = width;
          drawHeight = width / aspectRatio;
          drawX = 0;
          drawY = (height - drawHeight) / 2;
        }
        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
        
        let quality = qualityLevel / 100;
        const tryCompress = () => {
          canvas.toBlob((blob) => {
            const sizeInKB = blob.size / 1024;
            if (sizeInKB <= maxSizeKB || quality <= 0.05) {
              setCompressed({
                blob, name: `compressed_${width}x${height}.jpg`,
                sizeKB: sizeInKB.toFixed(2), originalSizeKB: (file.size / 1024).toFixed(2),
                quality: (quality * 100).toFixed(0), dimensions: `${width}×${height}px`
              });
              setLoading(false);
            } else {
              quality -= 0.03;
              tryCompress();
            }
          }, 'image/jpeg', quality);
        };
        tryCompress();
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage({ src: event.target.result, file, sizeKB: (file.size / 1024).toFixed(2) });
        setCompressed(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const downloadCompressed = () => {
    if (!compressed) return;
    const url = URL.createObjectURL(compressed.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = compressed.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    setImage(null);
    setCompressed(null);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">📸</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Indian Photo Compressor</h1>
              <p className="text-xs text-slate-500">Government document specifications</p>
            </div>
          </div>
          {image && (
            <button onClick={reset} className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition">
              New Image
            </button>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {!image ? (
          <div className="space-y-8">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Compress Photos for Indian Government Documents</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">Resize and compress your photos for Voter ID, Passport, Aadhaar, and more</p>
            </div>

            <div className="border-2 border-dashed border-slate-300 rounded-xl p-12 text-center hover:border-blue-500 hover:bg-blue-50 transition cursor-pointer bg-white" onClick={() => fileInputRef.current?.click()}>
              <Upload size={48} className="mx-auto mb-4 text-slate-400" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Drop your photo here</h3>
              <p className="text-slate-600 mb-4">or click to browse</p>
              <p className="text-sm text-slate-500">Supports: JPG, PNG, WebP, GIF</p>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-lg p-4 border border-slate-200"><div className="text-2xl mb-2">📐</div><h4 className="font-semibold text-slate-900 mb-1">Custom Size</h4><p className="text-sm text-slate-600">Set any width & height</p></div>
              <div className="bg-white rounded-lg p-4 border border-slate-200"><div className="text-2xl mb-2">⚙️</div><h4 className="font-semibold text-slate-900 mb-1">Target File Size</h4><p className="text-sm text-slate-600">20KB, 50KB, 100KB, 200KB</p></div>
              <div className="bg-white rounded-lg p-4 border border-slate-200"><div className="text-2xl mb-2">✨</div><h4 className="font-semibold text-slate-900 mb-1">Quality Control</h4><p className="text-sm text-slate-600">Smart slider (20-100%)</p></div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-900">Select a document type:</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(presets).map(([key, preset]) => (
                  <div key={key} className="bg-white rounded-lg p-6 border border-slate-200 hover:border-blue-400 hover:shadow-lg transition cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                    <h4 className="font-semibold text-slate-900 mb-2">{preset.name}</h4>
                    <div className="space-y-1 text-sm text-slate-600 mb-4">
                      <p>📐 {preset.width}×{preset.height}px</p>
                      <p>💾 Max {preset.maxSize}KB</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg p-6 border border-slate-200">
                <h3 className="font-semibold text-slate-900 mb-4">Original Image</h3>
                <img src={image.src} alt="Original" className="w-full h-64 object-contain rounded-lg bg-slate-50 mb-4" />
                <p className="text-sm text-slate-600"><span className="font-medium">Size:</span> {image.sizeKB} KB</p>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-slate-900">Select target format:</h3>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(presets).map(([key, preset]) => (
                    <button key={key} onClick={() => compressImage(image.file, preset)} disabled={loading} className="p-4 rounded-lg border-2 border-slate-200 hover:border-blue-400 bg-white disabled:opacity-50">
                      <p className="font-medium text-sm text-slate-900">{preset.name}</p><input type="number" value={customWidth} onChange={(e) => setCustomWidth(e.target.value)} min="50" max="2000" className="px-3 py-2 border-2 border-blue-500 rounded text-sm bg-white text-blue-900 font-semibold focus:outline-none focus:border-blue-700" placeholder="Width" />
                      <p className="text-xs text-slate-600 mt-1">{preset.width}×{preset.height}px</p>
                      <p className="text-xs text-slate-500">≤{preset.maxSize}KB</p>
                    </button>
                  ))}
                </div>

                <button onClick={() => setShowCustomOptions(!showCustomOptions)} className="w-full py-2 px-3 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 transition text-sm">
                  ⚙️ Custom Size
                </button>

                {showCustomOptions && (
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg border-2 border-blue-200 space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                   <input type="number" value={customWidth} onChange={(e) => setCustomWidth(e.target.value)} min="50" max="2000" className="px-3 py-2 border-2 border-blue-500 rounded text-sm bg-white text-blue-900 font-semibold focus:outline-none focus:border-blue-700" placeholder="Width" />
                  <input type="number" value={customWidth} onChange={(e) => setCustomWidth(e.target.value)} min="50" max="2000" className="px-3 py-2 border-2 border-blue-500 rounded text-sm bg-white text-blue-900 font-semibold focus:outline-none focus:border-blue-700" placeholder="hight" />
                    </div>
                    <div className="grid grid-cols-4 gap-1">
                      {['20', '50', '100', '200'].map((size) => (
                        <button key={size} onClick={() => setTargetFileSize(size)} className={`py-1 rounded text-xs font-medium ${targetFileSize === size ? 'bg-blue-500 text-white' : 'bg-white border border-slate-300'}`}>
                          {size}KB
                        </button>
                      ))}
                    </div>
                    <input type="range" min="20" max="100" value={quality} onChange={(e) => setQuality(e.target.value)} className="w-full" />
                    <p className="text-xs text-slate-600">Quality: {quality}%</p>
                    <button onClick={() => compressImageCustom(image.file, parseInt(customWidth), parseInt(customHeight), parseInt(targetFileSize), parseInt(quality))} disabled={loading || !customWidth || !customHeight} className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded transition disabled:opacity-50">
                      {loading ? 'Compressing...' : '🚀 Compress'}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {compressed && (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6 border-2 border-green-200">
                <div className="grid md:grid-cols-2 gap-6">
                  <img src={URL.createObjectURL(compressed.blob)} alt="Compressed" className="w-full h-64 object-contain rounded-lg bg-white" />
                  <div className="flex flex-col justify-between">
                    <div className="bg-white rounded p-4 space-y-2">
                      <p className="text-sm"><span className="font-medium">Dimensions:</span> <span className="text-slate-600">{compressed.dimensions}</span></p>
                      <p className="text-sm"><span className="font-medium">Original:</span> <span className="text-slate-600">{image.sizeKB} KB</span></p>
                      <p className="text-sm"><span className="font-medium">Compressed:</span> <span className="text-green-600 font-semibold">{compressed.sizeKB} KB</span></p>
                      <p className="text-sm"><span className="font-medium">Quality:</span> <span className="text-blue-600">{compressed.quality}%</span></p>
                    </div>
                    <button onClick={downloadCompressed} className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition">
                      <Download size={20} /> Download
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="bg-slate-900 text-slate-300 mt-16">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div><h4 className="font-semibold text-white mb-3">About</h4><p className="text-sm">Free photo compressor for Indian government documents. 100% secure - no uploads.</p></div>
            <div><h4 className="font-semibold text-white mb-3">Supported</h4><ul className="text-sm space-y-1"><li>✓ Voter ID</li><li>✓ Passport</li><li>✓ Aadhaar</li><li>✓ License</li><li>✓ PAN</li></ul></div>
            <div><h4 className="font-semibold text-white mb-3">Privacy</h4><p className="text-sm">Photos processed locally. Never sent to servers.</p></div>
          </div>
          <div className="border-t border-slate-700 pt-6 text-center text-sm"><p>© 2024 Indian Photo Compressor</p></div>
        </div>
      </footer>
    </div>
  );
};

export default PhotoCompressor;
