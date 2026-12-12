# Midnight Majlis fitting review

This branch is for review only. Serve the checkout at the root of a local static server. Open /review/ for the two built-in models, / and /ar/ to dress Dog, and /dress-your-pet/ or /ar/dress-your-pet/ to try a guest photo. The Classic rack is separate.

## Fitting

- The four racks contain 35 choices each. The original artwork stays intact. The first ten garments have individual masks. The remaining 25 use transparent Magnific front and three-quarter sheets with measured neckline openings. Right-facing artwork is mirrored. The Adobe Firefly portrait is a concept study.
- An uploaded photo stays on the device. The estimator searches a reduced canvas for paired highlights in darker eye regions. It estimates the chin from eye spacing and looks for the edges of the torso on transparent or consistent backgrounds. This is an approximation. Distracting backgrounds, strong glare, crops, one visible eye or multiple animals can mislead it.
- For a better fit, mark both eyes, the chin, and the two outer shoulder edges. Use the angle selector to match the portrait, then adjust individual pieces. For a true profile use the manual controls. The same measurements apply when changing clothes. Switching samples or uploading a new photo starts a new fit.
- The renderer layers portions of the muzzle and sample spaniel ears over garments. It does not trace every hair. Quick Cutout is optional. A rectangular background in a group photo is expected for an uncut upload.

## Verification

The branch-only Chrome test in review/proof.cjs uses repository portraits, a generated sample selfie and a local HTTP server. It never needs personal photos. It checks the four routes, five-point corrections at mobile width, independent outfits, the three angles, preview visibility and downloaded JPEGs. The contact sheets are visual samples. Pixel differences establish visibility, not aesthetic quality.

Exclude review/ and the branch-only proof workflow from any production promotion. Recheck against current main before merging. No deployment is part of this review.
