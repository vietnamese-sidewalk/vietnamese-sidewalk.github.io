// Story data + map hotspot positions (percentages relative to the map image).
// Tweak `x` / `y` to nudge a clickable point over its pin on the illustration.
window.SIDEWALK_DATA = [
  {
    id: "tra-da",
    nameVi: "Trà đá vỉa hè",
    nameEn: "Sidewalk Iced Tea",
    teaser: "A 5,000 VND drink. A family history. A small corner where strangers slowly became familiar faces.",
    hotspot: { x: 18.5, y: 12.5 },
    model: "assets/3d_model/tra_da.glb",
    video: "assets/video/tra_da_via_he.mp4",
    title: "The Smallest Cup, The Longest Story",
    sub: "A family's 30-year connection with Hanoi's sidewalks",
    opening: [
      "Every morning, beside the hospital gate, a familiar scene appears.",
      "A small table. A few plastic stools. A pot of tea.",
      "For many people, it is only a place to sit for a few minutes. But for one family, this corner has carried three decades of life."
    ],
    space: "Explore the preserved digital scan of the tea stall — the tea pot, the stools, the small serving space, and the surrounding street environment. A simple corner that carried decades of memories.",
    interviewIntro: "Watch the vendor share his own story. Through his voice, expressions, and memories, visitors learn how his family became connected with sidewalk commerce, how the stall supported generations, what the sidewalk means beyond income, and how he views the changes around him.",
    story: [
      "Before this stall existed, his family was already connected to Hanoi's street economy. His mother once sold clothes at Đồng Xuân Market, continuing a tradition built by generations of small traders.",
      "The tea stall became another chapter of that story. Its customers were mostly patients and families from outside Hanoi, waiting for medical results and looking for an affordable drink and a moment of rest.",
      "The secret was simple: a cup of tea for 5,000 VND. Affordable because there was no rent. Accessible because everyone could sit."
    ],
    reflection: "The sidewalk was not only a workplace. It was a small social space where people recognized each other. A café can sell tea — but it cannot recreate the feeling of sharing a plastic chair with strangers who slowly become familiar faces."
  },
  {
    id: "nuoc-mia",
    nameVi: "Xe nước mía",
    nameEn: "Sugarcane Juice Cart",
    teaser: "Twenty-six years in one corner of Hanoi. A livelihood built on a street that is slowly changing.",
    hotspot: { x: 62, y: 16.5 },
    model: "assets/3d_model/nuoc_mia.glb",
    video: "assets/video/xe_nuoc_mia.mp4",
    title: "26 Years in One Corner of Hanoi",
    sub: "A livelihood with nowhere else to go",
    opening: [
      "The sound of sugarcane being pressed once blended into the rhythm of Hanoi's streets.",
      "A machine turning. Ice falling into a glass. A familiar customer waiting nearby.",
      "For 26 years, this small cart stood at the same place."
    ],
    space: "Explore the preserved sugarcane cart. The machine, tools, and surrounding environment reveal a working space built through years of routine.",
    interviewIntro: "Listen to the vendor describe her 26 years selling at the same location, how customers and neighboring vendors became a community, how the street changed over time, and why continuing this work remains necessary.",
    story: [
      "Before, the street was full of movement. During lunch hours, workers gathered. Vendors talked with each other. The sidewalk became a small community.",
      "Over time, fewer customers came. The street became quieter.",
      "The change was not only about losing sales. It was about losing the relationships built between people sharing the same corner of the city."
    ],
    reflection: "For many people, sidewalk work is temporary. For her, it is her entire working life. There is no retirement plan waiting. Only the decision to continue."
  },
  {
    id: "banh-com",
    nameVi: "Gánh bán bánh cốm",
    nameEn: "The Bánh Cốm Carrier",
    teaser: "A woman, a bicycle, and twenty-three years carrying Hanoi's autumn taste.",
    hotspot: { x: 62, y: 63 },
    model: "assets/3d_model/ganh_banh_com.glb",
    video: "assets/video/ganh_banh_com.mp4",
    title: "Carrying the Taste of Hanoi",
    sub: "A 23-year journey following the seasons",
    opening: [
      "Before Hanoi wakes up, she is already working.",
      "At 2 a.m., while the city sleeps, her day begins."
    ],
    space: "Explore the objects of her daily journey — the carrying basket, the tools of her trade, the mobile selling space. A small setup carrying decades of knowledge.",
    interviewIntro: "Her story reveals how she started selling cốm, her daily routine and sacrifices, how Hanoi's taste has changed, and how traditional food survives through adaptation.",
    story: [
      "For 23 years, she has carried cốm — one of Hanoi's autumn memories.",
      "The work requires more than physical strength. It requires knowledge. Knowing when customers change. Knowing what people want. Knowing how traditions survive in a changing city."
    ],
    reflection: "Her work is not simply selling food. It is preserving a tradition while constantly adapting to a changing Hanoi. When these spaces disappear, decades of experience may disappear with them."
  },
  {
    id: "cho-coc",
    nameVi: "Chợ cóc",
    nameEn: "The Pop-up Market",
    teaser: "A disappearing market where survival depends on finding a place to stand.",
    hotspot: { x: 16.5, y: 60.5 },
    embedHtml: `<iframe width="90%" height="500px" allowFullScreen="true" allow="accelerometer; magnetometer; gyroscope; xr-spatial-tracking" style="display:block; margin:20px auto; border:0 none; max-width:880px;border-radius:8px; box-shadow: 0 1px 1px rgba(0,0,0,0.11),0 2px 2px rgba(0,0,0,0.11),0 4px 4px rgba(0,0,0,0.11),0 6px 8px rgba(0,0,0,0.11),0 8px 16px rgba(0,0,0,0.11);" src="https://panoraven.com/en/embed/wOPXhg1riJ"></iframe>`,
    video: "assets/video/cho_coc.mp4",
    title: "A Market Without a Place",
    sub: "The struggle of finding somewhere to belong",
    opening: [
      "A chợ cóc can appear overnight.",
      "A few baskets. A few sellers. A few customers.",
      "Then disappear."
    ],
    space: "Explore the temporary market environment in this 360° view — the baskets, the goods, the arrangement of a small street market. A space that exists because people continue to create it.",
    interviewIntro: "Hear the vendor explain why she chose this work, how the market supports her daily life, the uncertainty of finding a place to sell, and her hopes for the future.",
    story: [
      "For more than ten years, she sold vegetables in these small informal markets.",
      "She does not sell because she wants disorder. She sells because this is the work she knows.",
      "Every morning begins with the same question: Will there still be a place to stand today?"
    ],
    reflection: "Her request is not to stop the city from changing. She only asks for one thing: a place to work before the old place disappears."
  }
];
