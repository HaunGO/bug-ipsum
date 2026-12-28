import Foundation
import Vision
import CoreImage

let args = CommandLine.arguments
let ctx = CIContext()
for path in args.dropFirst(2) {
  let url = URL(fileURLWithPath: path)
  let name = url.deletingPathExtension().lastPathComponent
  let handler = VNImageRequestHandler(url: url)
  let req = VNGenerateForegroundInstanceMaskRequest()
  do {
    try handler.perform([req])
    guard let r = req.results?.first else { print(name, "no subject"); continue }
    let buf = try r.generateScaledMaskForImage(forInstances: r.allInstances, from: handler)
    let img = CIImage(cvPixelBuffer: buf)
    let out = URL(fileURLWithPath: args[1]).appendingPathComponent(name + ".png")
    try ctx.writePNGRepresentation(of: img, to: out, format: .L8, colorSpace: CGColorSpace(name: CGColorSpace.linearGray)!)
    print(name, r.allInstances.count, img.extent.size)
  } catch { print(name, "error", error) }
}
