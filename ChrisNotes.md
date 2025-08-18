- Test figma code connect connection `npx figma connect parse --token {TokenString}`
- Publish to Figma: `npx figma connect publish --token {TokenString}`

- After making amends to figma primatives, run the following to resync: `npm run script:tokens` (FORCE REFRESH: `npm run script:tokens:rest`)

- Changed Primative `brand/800` from `2C2C2C` to `0066FF` . Access in figma by local variables > click dropdown currently set to "Color" > Click "Color Primatives" > Amend 800 in brand to `0066FF`.

- If amending to another figma link! Run the following:

```
# Run with your new file key
node resync-figma.mjs YOUR_NEW_FILE_KEY
```
