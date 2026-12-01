from PIL import Image

im1 = Image.open(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\.user_uploaded\media_1796063014232_0f630dba.jpg')
# Sample background pixels near top left
print('Image 1 size:', im1.size)
# Sample near x=50, y=50, x=50, y=100
pixels = [im1.getpixel((50, 50)), im1.getpixel((50, 100)), im1.getpixel((200, 50))]
print('Image 1 bg pixels:', pixels)
# Convert to hex
hexes = ['#{:02x}{:02x}{:02x}'.format(p[0], p[1], p[2]) for p in pixels]
print('Image 1 bg hexes:', hexes)

im2 = Image.open(r'C:\Users\bvidy\.gemini\antigravity\brain\907ad312-1899-4b4b-9f76-e9e2373de5ca\.user_uploaded\media_1796063037525_decfa09f.jpg')
print('Image 2 size:', im2.size)
pixels2 = [im2.getpixel((50, 50)), im2.getpixel((50, 100)), im2.getpixel((200, 50))]
print('Image 2 bg pixels:', pixels2)
hexes2 = ['#{:02x}{:02x}{:02x}'.format(p[0], p[1], p[2]) for p in pixels2]
print('Image 2 bg hexes:', hexes2)
