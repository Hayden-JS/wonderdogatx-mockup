/* =====================================================================
   WONDER DOG ATX — GALLERY LIST
   Every photo/video on the Gallery page comes from this list.
   To add something: copy one block, paste it at the TOP of the list,
   and change the details. Newest items go first.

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
  // ---- Each block ends with a comma. Newest items first. ----

{ type: "photo",     src: "gallery-media/photos/IMG_1898.jpeg", category: "Team", caption: "Puppy playing in a park tube", date: "" },

{ type: "photo",     src: "gallery-media/photos/IMG_9334.jpg", category: "Team", caption: "Samantha and Hazel by the famous atx statue downtown", date: "" },

{ type: "video",     src: "gallery-media/videos/IMG_4333.mov", category: "Group Classes", caption: "Place or Stay command while ignoring other dogs" },
   
{ type: "video",     src: "gallery-media/videos/IMG_4331.mov", category: "Group Classes", caption: "Handling obstacle course distractions with ease!" },

   
{ type: "video",     src: "gallery-media/videos/IMG_4330.mov", category: "Group Classes", caption: "On-leash cone obstacle course, outdoor group training" },

  { type: "instagram",
    url: "https://www.instagram.com/p/DcBQ4EsEiS5/",
    category: "Graduations",
    caption: "Congratulations Boosie, you're a Wonder Dog! Graduation day with Jesse.",
    date: "2026-08-14" },

  { type: "photo",
    src: "gallery-media/photos/2026-08-14-boosie-graduation.jpg",
    category: "Graduations",
    caption: "Jesse and Boosie with their graduation certificate.",
    date: "2026-08-14" },

  { type: "photo",
    src: "gallery-media/photos/group-class-austin.jpg",
    category: "Group Classes",
    caption: "The pack at one of our Austin group classes." },

  { type: "photo",
    src: "gallery-media/photos/courtney-with-hazel-and-samantha.jpg",
    category: "Team",
    caption: "Courtney with her dogs, Hazel and Samantha." },


];
