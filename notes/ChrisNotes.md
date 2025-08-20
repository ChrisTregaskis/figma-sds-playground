- Test figma code connect connection `npx figma connect parse --token {TokenString}`
- Publish to Figma: `npx figma connect publish --token {TokenString}`

- After making amends to figma primatives, run the following to resync: `npm run script:tokens` (FORCE REFRESH: `npm run script:tokens:rest`) - Having to Force refresh all the time...

- Changed Primative `brand/800` from `2C2C2C` to `0066FF` . Access in figma by local variables > click dropdown currently set to "Color" > Click "Color Primatives" > Amend 800 in brand to `0066FF`.

# If amending to another figma link! Run the following with your new file key (moved this script to scripts/chris/)

`node scripts/chris/resync-figma.mjs YOUR_NEW_FILE_KEY`

# Debugging specific variables getting pulled through:

1. Check if the token was extracted:
   `grep "sds-size-radius-200" src/theme.css`
2. See the exact value:
   `grep -A 1 -B 1 "sds-size-radius-200" src/theme.css`
3. Test token sync with verbose output:
   `npm run script:tokens | tail -20`
