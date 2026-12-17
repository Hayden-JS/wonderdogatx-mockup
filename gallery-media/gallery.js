/* =====================================================================
   WONDER DOG ATX — GALLERY LIST
   Every photo/video on the Gallery page comes from this list.
   The page shows items in THIS ORDER, left to right, top to bottom
   (item 1 = top-left, item 2 = next column, and so on).
   To add something: copy a template line and paste it where you want
   it to appear. Keep it mostly photos near the top.

   type:     "photo"     -> a picture in gallery-media/photos/
             "video"     -> an .mp4 in gallery-media/videos/ (add a poster photo)
             "youtube"   -> a YouTube video (paste the ID after "v=" in the link)
             "instagram" -> an Instagram post or reel link
   category: pick one: "Graduations", "Group Classes", "Training Recaps",
             "Events", "Team"  (a new name automatically becomes a new filter)
   caption:  short sentence shown under the item
   date:     "YYYY-MM-DD" (optional)
   ===================================================================== */
window.WD_GALLERY = [

  // ---- TEMPLATES: copy a line, paste it below, delete the "//" at the start, fill it in ----
  // { type: "photo",     src: "gallery-media/photos/FILE.jpg", category: "Training Recaps", caption: "", date: "" },
  // { type: "video",     src: "gallery-media/videos/FILE.mp4", poster: "gallery-media/photos/FILE.jpg", category: "Training Recaps", caption: "" },
  // { type: "youtube",   id: "VIDEO_ID", category: "Training Recaps", caption: "" },
  // { type: "instagram", url: "https://www.instagram.com/p/POST_ID/", poster: "gallery-media/photos/FILE.jpg", category: "Events", caption: "" },
  // ---- Each line ends with a comma. ----

  // ===== TOP OF PAGE: photos only (first 3 rows) =====
  { type: "photo", src: "gallery-media/photos/E00BD88C-8CA8-47A4-BD5A-F55C0531FF67.webp", category: "Dogs", caption: "Rosie and Dash with the Austin skyline." },
  { type: "photo", src: "gallery-media/photos/IMG_0221.webp", category: "Graduations", caption: "Quincy, graduation day! (5/22/25)" },
  { type: "photo", src: "gallery-media/photos/IMG_2459.webp", category: "Group Classes", caption: "The whole crew at group class under the oaks." },
  { type: "photo", src: "gallery-media/photos/IMG_9334.webp", category: "Team", caption: "Samantha and Hazel by the famous atx statue downtown" },
  { type: "photo", src: "gallery-media/photos/C02C5A4B-3F64-421F-BF4A-F62A5F8E9EF7.webp", category: "Graduations", caption: "Cap on, tongue out: another Wonder Dog graduate!" },
  { type: "photo", src: "gallery-media/photos/IMG_2455.webp", category: "Dogs", caption: "Three fluffy friends in the bluebonnets." },
  { type: "photo", src: "gallery-media/photos/courtney-with-hazel-and-samantha.jpg", category: "Team", caption: "Courtney with her dogs, Hazel and Samantha." },
  { type: "photo", src: "gallery-media/photos/IMG_2449.webp", category: "Group Classes", caption: "Group class by Lady Bird Lake with the skyline." },
  { type: "photo", src: "gallery-media/photos/IMG_6227.webp", category: "Training Recaps", caption: "Too cool for school." },

  // ===== MOSTLY PHOTOS: 2 photos, then 1 video =====
  { type: "photo", src: "gallery-media/photos/IMG_1898.webp", category: "Team", caption: "Puppy playing in a park tube" },
  { type: "photo", src: "gallery-media/photos/IMG_2454.webp", category: "Graduations", caption: "Graduation day with the Austin skyline behind." },
  { type: "video", src: "gallery-media/videos/IMG_4548.mp4", category: "Group Classes", caption: "Rock-solid place with distractions." },
  { type: "photo", src: "gallery-media/photos/9206015361905818354.webp", category: "Events", caption: "Field trip to the garden center." },
  { type: "video", src: "gallery-media/videos/IMG_6284.mp4", category: "Dogs", caption: "Zoomies and a happy roll in the grass." },
  { type: "photo", src: "gallery-media/photos/IMG_1401.webp", category: "Dogs", caption: "Pure joy on the trail." },
  { type: "video", src: "gallery-media/videos/IMG_4330.mp4", category: "Group Classes", caption: "On-leash cone obstacle course, outdoor group training" },
  { type: "instagram", url: "https://www.instagram.com/p/DcBQ4EsEiS5/", category: "Graduations", caption: "Congratulations Boosie, you're a Wonder Dog! Graduation day with Jesse.", date: "2026-08-14" },
  { type: "photo", src: "gallery-media/photos/IMG_0226.webp", category: "Dogs", caption: "A perfect down-stay with the Austin skyline behind." },
  { type: "photo", src: "gallery-media/photos/IMG_0222.webp", category: "Training Recaps", caption: "Playground confidence training." },
  { type: "photo", src: "gallery-media/photos/IMG_2456.webp", category: "Events", caption: "Group outing at the colorful park arch." },
  { type: "video", src: "gallery-media/videos/IMG_6600.mp4", category: "Training Recaps", caption: "Loose-leash walking on the overlook." },
  { type: "photo", src: "gallery-media/photos/2F73F8D6-6834-4EC8-BF15-AD8FFA756B05.webp", category: "Dogs", caption: "Rosie and Dash at the Texas Capitol." },
  { type: "video", src: "gallery-media/videos/IMG_6114.mp4", category: "Group Classes", caption: "Ball pit confidence work." },
  { type: "photo", src: "gallery-media/photos/IMG_2676.webp", category: "Graduations", caption: "Quincy and family celebrating graduation in Austin." },
  { type: "video", src: "gallery-media/videos/IMG_1930.mp4", category: "Training Recaps", caption: "Loose-leash walk on the trail downtown." },
  { type: "photo", src: "gallery-media/photos/IMG_3303.webp", category: "Training Recaps", caption: "Polite greetings by the lake." },
  { type: "photo", src: "gallery-media/photos/IMG_1484.webp", category: "Group Classes", caption: "Group class under the oaks." },
  { type: "photo", src: "gallery-media/photos/FullSizeRender.webp", category: "Dogs", caption: "Calm and settled on the boardwalk downtown." },
  { type: "photo", src: "gallery-media/photos/2026-08-14-boosie-graduation.jpg", category: "Graduations", caption: "Jesse and Boosie with their graduation certificate.", date: "2026-08-14" },
  { type: "video", src: "gallery-media/videos/IMG_2060.mp4", category: "Dogs", caption: "Playtime with the pups at home." },
  { type: "photo", src: "gallery-media/photos/A9CA86B7-165D-455D-B079-974D259E3A93.webp", category: "Training Recaps", caption: "Calm down-stays on the trail." },
  { type: "video", src: "gallery-media/videos/IMG_6110.mp4", category: "Group Classes", caption: "Group class by the pond: ball pit and place work." },
  { type: "photo", src: "gallery-media/photos/IMG_0227.webp", category: "Team", caption: "Courtney with her two Wonder Dogs." },

  // ===== EVEN MIX: photo, video, photo, video =====
  { type: "photo", src: "gallery-media/photos/IMG_2215.webp", category: "Graduations", caption: "Another proud graduate and family." },
  { type: "video", src: "gallery-media/videos/IMG_6089.mp4", category: "Training Recaps", caption: "Neighborhood walk training." },
  { type: "photo", src: "gallery-media/photos/IMG_9245.webp", category: "Training Recaps", caption: "A relaxed down at the picnic tables." },
  { type: "video", src: "gallery-media/videos/IMG_4549.mp4", category: "Group Classes", caption: "Holding place while the handler walks away." },
  { type: "photo", src: "gallery-media/photos/IMG_2450.webp", category: "Events", caption: "The pack among the plants at the garden center." },
  { type: "video", src: "gallery-media/videos/IMG_5755.mp4", category: "Group Classes", caption: "Pack walk on the trail." },
  { type: "photo", src: "gallery-media/photos/IMG_1128.webp", category: "Dogs", caption: "Couch cuddles after training." },
  { type: "video", src: "gallery-media/videos/IMG_4333.mp4", category: "Group Classes", caption: "Place or Stay command while ignoring other dogs" },
  { type: "photo", src: "gallery-media/photos/C2F2422D-3590-44D4-9C60-13C176A00B6B.webp", category: "Training Recaps", caption: "A happy family and their pup at the park." },
  { type: "video", src: "gallery-media/videos/IMG_6064.mp4", category: "Training Recaps", caption: "A polite sit at home." },
  { type: "photo", src: "gallery-media/photos/IMG_0224.webp", category: "Training Recaps", caption: "Off-leash on the trail." },
  { type: "video", src: "gallery-media/videos/IMG_5590.mp4", category: "Group Classes", caption: "Hoop work and sits at group class." },
  { type: "photo", src: "gallery-media/photos/IMG_2453.webp", category: "Group Classes", caption: "Group class in the park." },
  { type: "video", src: "gallery-media/videos/IMG_2059.mp4", category: "Dogs", caption: "Couch playtime." },
  { type: "photo", src: "gallery-media/photos/DBDA2B8B-EF90-4461-8A97-6CC09FBF9758.webp", category: "Training Recaps", caption: "A lakeside training session." },
  { type: "video", src: "gallery-media/videos/IMG_4546.mp4", category: "Group Classes", caption: "Place and recall at group class." },
  { type: "photo", src: "gallery-media/photos/IMG_7291.webp", category: "Group Classes", caption: "Group class day at the park." },
  { type: "video", src: "gallery-media/videos/IMG_5962.mp4", category: "Training Recaps", caption: "Calm leash manners in the driveway." },
  { type: "photo", src: "gallery-media/photos/IMG_1938.webp", category: "Training Recaps", caption: "Place training at home." },
  { type: "video", src: "gallery-media/videos/IMG_6116.mp4", category: "Group Classes", caption: "Staying calm on place next to the ball pit." },
  { type: "photo", src: "gallery-media/photos/IMG_2447.webp", category: "Events", caption: "Indoor field trip with the pack." },
  { type: "video", src: "gallery-media/videos/IMG_4331.mp4", category: "Training Recaps", caption: "Handling obstacle course distractions with ease!" },
  { type: "photo", src: "gallery-media/photos/group-class-austin.jpg", category: "Group Classes", caption: "The pack at one of our Austin group classes." },
  { type: "video", src: "gallery-media/videos/IMG_4584.mp4", category: "Group Classes", caption: "Place work at the park." },
  { type: "photo", src: "gallery-media/photos/IMG_0223.webp", category: "Group Classes", caption: "Group class in the park." },
  { type: "video", src: "gallery-media/videos/IMG_6135.mp4", category: "Group Classes", caption: "Hoop and place work by the pond." },
  { type: "photo", src: "gallery-media/photos/IMG_2446.webp", category: "Group Classes", caption: "Handlers and their pups after class." },
  { type: "video", src: "gallery-media/videos/IMG_4543.mp4", category: "Dogs", caption: "Treat time for good pups." },
  { type: "photo", src: "gallery-media/photos/IMG_8264.webp", category: "Group Classes", caption: "The whole pack at group class." },

  // ===== LEFT OFF (duplicates) =====
  // IMG_2451.webp is the same garden-center shot as 9206015361905818354.webp:
  //{ type: "photo", src: "gallery-media/photos/IMG_2451.webp", category: "Events", caption: "Field trip to the garden center." },
  // IMG_4333 / IMG_4331 / IMG_4330 .mov lines removed: the .mp4 versions above replace them (your .mov captions moved onto them).

];
