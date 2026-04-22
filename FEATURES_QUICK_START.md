# New Features - Quick Start Guide

## 5 Minutes to See All New Features

### 1. View Example Photo (Automatic)
When you load the app, you'll see:
- **Gallery displays by default** (with example wedding photo)
- Beautiful masonry grid layout
- Ready to interact immediately

### 2. Try Downloading a Photo
- Hover over any photo card
- Click the **download icon** (↓) in the top-right
- Photo downloads to your device

### 3. Try the Filter
- Look at gallery header
- Click **"My Uploads"** button
- See it says "(0)" because the example photo is not yours
- Click **"All Photos"** to see everything again

### 4. Upload Your First Photo
- Look at the **bottom of the page** (sticky footer)
- Click "Share More Photos"
- Select a photo from your device
- (Optionally) add your name
- Click "Upload"
- Photo appears at top of gallery
- You can now delete it (see trash icon)

### 5. Delete Your Photo
- Find your uploaded photo
- Click the **trash icon** (🗑️) in bottom-right
- Confirm deletion
- Photo is removed instantly

---

## What Changed From v1

### Homepage Layout
```
v1: Blank upload screen
v2: Gallery + Sticky upload button
```

### Photo Cards
```
v1: Like button + Comments
v2: Like button + Comments + Download + Delete
```

### Gallery Controls
```
v1: No filtering
v2: "All Photos" / "My Uploads" filter tabs
```

---

## Icon Guide

| Icon | Action | What It Does |
|------|--------|-------------|
| ❤️ | Like | React to photo (other guests see count) |
| 💬 | Comment | Add comment with optional name |
| ⬇️ | Download | Save photo to your device |
| 🗑️ | Delete | Remove YOUR photo (others can't delete it) |

---

## Scenarios

### "I want to download the wedding photos"
1. Go to gallery
2. For each photo you want: click ⬇️
3. All downloads to your device

### "I uploaded the wrong photo"
1. Find the photo you uploaded
2. Click 🗑️ trash icon
3. Confirm deletion
4. It's gone (you can re-upload correct one)

### "I want to see only photos I uploaded"
1. Click "My Uploads" filter
2. See your photos count
3. Click any photo to download/delete
4. Click "All Photos" to see everything

### "I want to react to someone else's photo"
1. Click ❤️ heart on their photo
2. Count increases
3. Other guests see your reaction

### "I want to leave a comment"
1. Click 💬 comment icon
2. Enter your name (optional)
3. Type message
4. Click "Post Comment"
5. Your comment appears immediately

---

## Technical Details (If Curious)

### Guest Identification
- Your browser gets a unique ID
- Used to identify "your" uploads
- Reset if you clear browser data
- Not stored on any server

### Photo Download
- Secure URL from Supabase
- Works offline (just needs initial load)
- No personal data sent
- Same as any image download

### Photo Delete
- Only you can delete your photos
- Confirmed by your name or session
- Cannot be undone (permanent)
- All reactions/comments removed too

---

## Troubleshooting

### "I don't see the example photo"
- Refresh the page
- Click "All Photos" filter
- Check your internet connection

### "Download button not working"
- Check browser popup blocker
- Try different browser
- Check internet connection

### "Can't delete photo"
- Only visible on YOUR photos
- Check if name matches
- Try a different photo

### "Filter not working"
- Refresh page
- Check if you have photos uploaded
- Try "All Photos" filter

---

## What's Next?

- Upload more photos
- Get friends to upload
- React to each other's photos
- Leave comments
- Download favorites

Enjoy your wedding gallery! 🎉

---

**For detailed information, see:** `FEATURES.md`
**For all changes, see:** `CHANGELOG.md`
