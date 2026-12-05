export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://al-irfan-interiors-nextjs.vercel.app";

export const businessInfo = {
  name: "Al Irfan Interiors",
  owner: "Irfan Ul Haq",
  locationShort: "G-13/2, Islamabad, near Tallal Chowk",
  locationFull: "G-13/2, Islamabad, near Tallal Chowk, Pakistan",
  locality: "G-13/2, Islamabad",
  region: "Islamabad Capital Territory",
  country: "Pakistan",
  serviceAreas: ["Islamabad", "Rawalpindi"],
  phoneDisplay: "0333 9118712",
  phoneHref: "tel:+923339118712",
  whatsappBase: "https://wa.me/923339118712",
  tiktok: "https://www.tiktok.com/@alirfaninterior",
  website: SITE_URL,
  defaultOgImage: "/images/premium/living-room.webp",
};

export const whatsapp = businessInfo.whatsappBase;

export function getWhatsAppUrl(message) {
  if (!message) return businessInfo.whatsappBase;
  return `${businessInfo.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const services = [
  {
    slug: "wallpapers",
    number: "01",
    title: "Wallpapers",
    category: "Wall Decor",
    heading: "Wallpapers in Islamabad & Rawalpindi",
    shortDescription:
      "3D, floral, geometric, marble-effect, and modern wallpaper designs for bedrooms, living rooms, and offices.",
    description:
      "Explore modern, 3D, floral, geometric, and marble-effect wallpapers for homes and offices.",
    detail:
      "Transform plain walls into standout interior features with our curated wallpaper collection. From subtle textured patterns for calm bedrooms to bold 3D and marble-effect designs for living rooms and commercial reception areas, Al Irfan Interiors helps you pick designs that suit your lighting, furniture, and room proportions.",
    seoTitle: "Wallpapers in Islamabad & Rawalpindi | Modern & 3D Wallpaper Designs",
    seoDescription:
      "Explore 3D, floral, geometric, marble-effect, and modern wallpapers in Islamabad and Rawalpindi at Al Irfan Interiors, G-13/2 near Tallal Chowk. Enquire on WhatsApp for designs and pricing.",
    keywords: [
      "wallpapers in Islamabad",
      "wallpapers in Rawalpindi",
      "wallpaper designs in Islamabad",
      "3D wallpapers Islamabad",
      "bedroom wallpaper designs",
    ],
    image: "/images/premium/wallpaper.webp",
    imageAlt: "Modern textured wallpaper feature wall in a contemporary living space",
    whatsappMessage:
      "Hello Al Irfan Interiors, I am interested in your wallpaper designs. Please share available options and pricing.",
    designStyles: [
      {
        title: "3D Wallpapers",
        copy: "Layered geometric and architectural patterns that create visual depth on feature walls behind sofas or TV consoles.",
      },
      {
        title: "Floral Wallpapers",
        copy: "Soft botanical and floral prints that bring warmth and gentle movement to bedrooms, lounges, and dressing areas.",
      },
      {
        title: "Geometric Wallpapers",
        copy: "Clean lines, metallic accents, and structured motifs well suited to modern drawing rooms, hallways, and offices.",
      },
      {
        title: "Marble-Effect Wallpapers",
        copy: "Stone-inspired veining in neutral, cream, grey, and gold tones for an understated, upscale wall finish without heavy masonry.",
      },
      {
        title: "Modern & Textured Wallpapers",
        copy: "Linen, plaster, and matte textured finishes that add quiet sophistication across full rooms without overwhelming your decor.",
      },
    ],
    roomIdeas: [
      {
        room: "Bedroom Wallpaper Ideas",
        copy: "Place a soft floral, warm linen-textured, or muted geometric wallpaper behind the headboard wall to anchor the bed while keeping side walls calm and restful.",
      },
      {
        room: "Living Room Wallpaper Ideas",
        copy: "Use marble-effect, 3D, or subtle metallic-accent designs on the main seating or dining wall so the room feels welcoming and well-framed.",
      },
      {
        room: "Office Wallpaper Ideas",
        copy: "Choose crisp geometric patterns or matte stone and fabric textures that look professional on video calls and stay easy on the eyes during long workdays.",
      },
    ],
    guidanceTitle: "Wallpaper Selection & Installation Guidance",
    guidancePoints: [
      "Check wall condition first: smooth, dry, and properly primed surfaces help wallpapers sit flat and last longer.",
      "Match pattern scale to room size: lighter tones and fine textures open up compact rooms, while bolder 3D or marble designs suit wider feature walls.",
      "Enquire with your approximate wall width and height on WhatsApp so we can guide you on roll estimates, available catalogues, and installation enquiries.",
    ],
    gallery: [
      {
        src: "/images/wallpapers/3d-wallpapers.jpg",
        alt: "3D geometric wallpaper design for a modern feature wall in Islamabad",
        label: "3D Wallpaper",
      },
      {
        src: "/images/wallpapers/floral-wallpapers.jpg",
        alt: "Floral wallpaper design suited for bedrooms and serene living areas",
        label: "Floral Design",
      },
      {
        src: "/images/wallpapers/geometric-wallpapers.jpg",
        alt: "Modern geometric wallpaper pattern for living rooms and offices",
        label: "Geometric Pattern",
      },
      {
        src: "/images/wallpapers/marble-wallpapers.jpg",
        alt: "Marble-effect wallpaper finish with refined stone veining",
        label: "Marble Effect",
      },
      {
        src: "/images/wallpapers/modern-wallpapers.jpg",
        alt: "Contemporary modern wallpaper design for residential interiors",
        label: "Modern Style",
      },
      {
        src: "/images/wallpapers/textured-wallpapers.jpg",
        alt: "Subtle textured wallpaper finish for warm everyday spaces",
        label: "Textured Finish",
      },
    ],
    faqs: [
      {
        question: "How can I see available wallpaper designs and prices in Islamabad?",
        answer:
          "You can message Al Irfan Interiors on WhatsApp to request design options and a quotation based on your wall size, or visit our shop in G-13/2, Islamabad, near Tallal Chowk to view catalogues in person.",
      },
      {
        question: "Which wallpaper style works best behind a bedroom headboard?",
        answer:
          "Soft textured, floral, and subtle geometric wallpapers are popular choices behind headboards because they add warmth and focus without making the room feel busy.",
      },
      {
        question: "Do you provide guidance on how many wallpaper rolls my room needs?",
        answer:
          "Yes. Share your wall height and width on WhatsApp or during a shop visit, and we will help you estimate the rolls needed and discuss available options.",
      },
      {
        question: "Do you serve customers in both Islamabad and Rawalpindi?",
        answer:
          "Yes, Al Irfan Interiors serves residential and commercial customers across Islamabad and Rawalpindi.",
      },
    ],
    relatedSlugs: ["wall-paneling", "wall-pictures", "window-blinds"],
    relatedBlogSlugs: [
      "best-wallpaper-designs-for-modern-homes-in-islamabad",
      "interior-decoration-ideas-for-small-bedrooms",
    ],
  },
  {
    slug: "wall-paneling",
    number: "02",
    title: "Wall Paneling",
    category: "Wall Decor",
    heading: "Wall Paneling in Islamabad & Rawalpindi",
    shortDescription:
      "PVC, wooden, fluted, and 3D wall panels for modern TV walls, bedrooms, and living rooms.",
    description:
      "PVC, wooden, fluted, and 3D wall panels that add architectural depth and character to your walls.",
    detail:
      "Wall paneling gives interiors a structured, tailored appearance that paint alone cannot achieve. At Al Irfan Interiors, we offer PVC, wooden, fluted, and 3D decorative paneling options suited to TV media walls, living room feature walls, bedrooms, and contemporary offices in Islamabad and Rawalpindi.",
    seoTitle: "Wall Paneling in Islamabad | PVC, Wooden & Fluted Wall Panels",
    seoDescription:
      "Discover PVC wall panels, wooden wall paneling, fluted panels, and 3D wall designs in Islamabad and Rawalpindi at Al Irfan Interiors, G-13/2 near Tallal Chowk.",
    keywords: [
      "wall paneling in Islamabad",
      "PVC wall panels Islamabad",
      "wooden wall panels in Islamabad",
      "fluted wall panels",
      "TV wall paneling Islamabad",
    ],
    image: "/images/premium/wall-paneling.webp",
    imageAlt: "Contemporary fluted wooden wall paneling in a warm living room",
    whatsappMessage:
      "Hello Al Irfan Interiors, I am interested in wall paneling options (PVC, wooden, or fluted panels). Please share designs and quotation details.",
    designStyles: [
      {
        title: "PVC Wall Paneling",
        copy: "Practical, lightweight, and easy-to-wipe paneling options available in wood-grain, marble, and solid matte finishes.",
      },
      {
        title: "Wooden Wall Paneling",
        copy: "Warm timber-tone paneling that adds natural richness and acoustic softness to lounges, bedrooms, and executive offices.",
      },
      {
        title: "Fluted Wall Panels",
        copy: "Vertical slatted profiles that draw the eye upward, making ceilings feel taller and framing TV units or entryways cleanly.",
      },
      {
        title: "3D Wall Panels",
        copy: "Sculpted dimensional panels that pair well with warm concealed LED strip lighting for dramatic accent walls.",
      },
    ],
    roomIdeas: [
      {
        room: "TV Wall Paneling",
        copy: "Combine vertical fluted panels on the sides with a smooth marble-look or matte center backing to frame your television and hide everyday visual clutter.",
      },
      {
        room: "Bedroom Wall Paneling",
        copy: "Use half-height or full-height wooden or fabric-style paneling behind the bed for a calm, hotel-inspired headboard wall.",
      },
      {
        room: "Living Room Wall Paneling",
        copy: "Introduce decorative paneling on the primary seating wall or dining backdrop to create a refined focal point that ties flooring and furniture together.",
      },
    ],
    guidanceTitle: "Choosing the Right Wall Paneling",
    guidancePoints: [
      "Pair paneling finishes with your existing flooring and curtain or blind tones so the room feels cohesive.",
      "Vertical fluted panels work especially well in rooms with standard ceiling heights by adding an elongated visual line.",
      "Send us a photo of your wall and rough dimensions on WhatsApp to discuss suitable PVC, wooden, or 3D panel options and pricing.",
    ],
    gallery: [
      {
        src: "/images/wall-paneling/pvc-wall-paneling.jpg",
        alt: "PVC wall paneling design for modern residential interiors in Islamabad",
        label: "PVC Wall Panels",
      },
      {
        src: "/images/wall-paneling/wooden-slat-paneling.jpg",
        alt: "Wooden slat and fluted wall paneling for TV walls and lounges",
        label: "Fluted Wood Panels",
      },
      {
        src: "/images/wall-paneling/decorative-wall-panels.jpg",
        alt: "3D decorative wall panels creating texture and architectural depth",
        label: "3D Decorative Panels",
      },
      {
        src: "/images/wall-paneling/fabric-wall-paneling.jpg",
        alt: "Soft upholstered and fabric-inspired bedroom wall paneling",
        label: "Bedroom Paneling",
      },
      {
        src: "/images/wall-paneling/wall-paneling.jpg",
        alt: "Contemporary living room wall paneling finish by Al Irfan Interiors",
        label: "Feature Wall Design",
      },
    ],
    faqs: [
      {
        question: "What is the difference between PVC wall panels and wooden wall paneling?",
        answer:
          "PVC panels are lightweight, moisture-resistant, and easy to clean, making them practical for everyday spaces. Wooden and fluted wood-tone panels offer a warmer, architectural feel often chosen for TV walls, lounges, and bedrooms.",
      },
      {
        question: "Can wall paneling be used for a modern TV media wall?",
        answer:
          "Yes. Combining fluted wall panels with a clean center surface or marble-look finish is one of the most popular TV wall design approaches for homes in Islamabad and Rawalpindi.",
      },
      {
        question: "How is wall paneling priced?",
        answer:
          "Pricing depends on the panel material, design profile, and wall dimensions. Contact Al Irfan Interiors on WhatsApp with your approximate wall measurements for a quotation.",
      },
      {
        question: "Where can I inspect wall paneling samples in Islamabad?",
        answer:
          "You can visit Al Irfan Interiors at G-13/2, Islamabad, near Tallal Chowk, or message us on WhatsApp to discuss available samples and appointments.",
      },
    ],
    relatedSlugs: ["wallpapers", "wooden-flooring", "wall-pictures"],
    relatedBlogSlugs: [
      "modern-wall-paneling-ideas-for-living-rooms",
      "modern-tv-wall-design-ideas",
    ],
  },
  {
    slug: "wall-pictures",
    number: "03",
    title: "Wall Pictures",
    category: "Wall Decor",
    heading: "Wall Pictures & Modern Wall Art in Islamabad",
    shortDescription:
      "Decorative wall pictures, framed modern wall art, and multi-panel arrangements for homes and offices.",
    description:
      "Decorative wall pictures and modern wall art arrangements that give every room a personal finishing touch.",
    detail:
      "Well-chosen wall pictures complete a room by connecting furniture colours, wall textures, and personal taste. Explore decorative wall pictures, framed prints, and balanced multi-panel art arrangements at Al Irfan Interiors for living rooms, bedrooms, dining spaces, and offices across Islamabad and Rawalpindi.",
    seoTitle: "Wall Pictures in Islamabad | Decorative & Modern Wall Art",
    seoDescription:
      "Shop decorative wall pictures and modern wall art in Islamabad and Rawalpindi at Al Irfan Interiors, G-13/2 near Tallal Chowk. Enquire on WhatsApp for styles and sizes.",
    keywords: [
      "wall pictures in Islamabad",
      "decorative wall pictures",
      "modern wall art Islamabad",
      "living room wall pictures",
      "bedroom wall art",
    ],
    image: "/images/premium/wall-art.webp",
    imageAlt: "Framed modern wall pictures arranged above a contemporary console",
    whatsappMessage:
      "Hello Al Irfan Interiors, I am interested in your decorative wall pictures and modern wall art. Please share available designs and pricing.",
    designStyles: [
      {
        title: "Modern Abstract & Minimal Art",
        copy: "Clean neutral compositions and contemporary brushwork that complement modern sofas, fluted walls, and warm lighting.",
      },
      {
        title: "Multi-Panel & Triptych Sets",
        copy: "Two-piece and three-piece coordinated wall picture sets ideal for wide sofa walls, dining areas, and staircase landings.",
      },
      {
        title: "Botanical & Nature Prints",
        copy: "Calm leafy and landscape themes that soften bedrooms, lounges, and reading corners.",
      },
      {
        title: "Statement Framed Pictures",
        copy: "Single oversized focal pieces framed in warm gold, matte black, or wood tones to anchor a room effortlessly.",
      },
    ],
    roomIdeas: [
      {
        room: "Living Room Wall Pictures",
        copy: "Hang a balanced set spanning roughly two-thirds the width of your sofa at eye level so the artwork feels grounded and proportionate.",
      },
      {
        room: "Bedroom Wall Pictures",
        copy: "Select calming tones—warm beige, muted sage, soft gold, or serene abstracts—above the headboard or opposite dresser wall.",
      },
      {
        room: "Office Wall Pictures",
        copy: "Use structured framed prints or subtle minimalist pieces in reception zones and meeting rooms to create a polished impression.",
      },
    ],
    guidanceTitle: "Arranging Wall Pictures Effectively",
    guidancePoints: [
      "Keep consistent spacing (usually 2 to 3 inches) between frames in multi-panel arrangements for a neat gallery finish.",
      "Coordinate frame colours with your door hardware, lamp bases, or curtain rods to tie the room together.",
      "Send us a photo of your blank wall on WhatsApp if you would like suggestions on sizes and layout styles.",
    ],
    gallery: [
      {
        src: "/images/wall-pictures/wall-pictures.jpg",
        alt: "Decorative wall pictures styled for a modern Islamabad living room",
        label: "Living Room Art",
      },
      {
        src: "/images/wall-pictures/wall-pictures2.jpg",
        alt: "Modern framed wall art arrangement with warm neutral tones",
        label: "Modern Framed Art",
      },
      {
        src: "/images/wall-pictures/wall-pictures3.jpg",
        alt: "Multi-panel decorative wall picture set for contemporary spaces",
        label: "Multi-Panel Set",
      },
      {
        src: "/images/wall-pictures/wall-pictures4.jpg",
        alt: "Minimalist decorative wall pictures suited for bedrooms and offices",
        label: "Bedroom & Office Art",
      },
    ],
    faqs: [
      {
        question: "What size wall pictures should I choose for my living room sofa wall?",
        answer:
          "A single large frame or a coordinated multi-panel set that covers about 60% to 75% of your sofa width usually looks balanced and intentional.",
      },
      {
        question: "Can I pair wall pictures with wallpaper or wall paneling?",
        answer:
          "Yes. Simple framed pictures look great over subtly textured wallpapers or between sections of decorative wall paneling—just avoid competing busy patterns.",
      },
      {
        question: "How do I enquire about available wall picture designs and pricing?",
        answer:
          "Message us on WhatsApp with the room type and preferred colour palette, or visit our shop in G-13/2, Islamabad, near Tallal Chowk.",
      },
    ],
    relatedSlugs: ["wallpapers", "wall-paneling", "window-blinds"],
    relatedBlogSlugs: [
      "interior-decoration-ideas-for-small-bedrooms",
      "best-wallpaper-designs-for-modern-homes-in-islamabad",
    ],
  },
  {
    slug: "window-blinds",
    number: "04",
    title: "Window Blinds",
    category: "Window Styling",
    heading: "Window Blinds in Islamabad & Rawalpindi",
    shortDescription:
      "Roller blinds, zebra blinds, and vertical blinds offering modern style, privacy, and daylight control.",
    description:
      "Roller, zebra, and vertical window blinds that balance daylight control, privacy, and clean modern styling.",
    detail:
      "Modern window blinds give you precise control over sunlight and privacy while keeping windows crisp and uncluttered. Al Irfan Interiors supplies roller blinds, zebra blinds, vertical blinds, and contemporary blind designs suited for bedrooms, living rooms, kitchens, and offices across Islamabad and Rawalpindi.",
    seoTitle: "Window Blinds in Islamabad & Rawalpindi | Roller, Zebra & Vertical Blinds",
    seoDescription:
      "Explore roller blinds, zebra blinds, and vertical window blinds in Islamabad and Rawalpindi at Al Irfan Interiors, G-13/2 near Tallal Chowk. Request a quote on WhatsApp.",
    keywords: [
      "window blinds in Islamabad",
      "blinds in Rawalpindi",
      "modern window blinds",
      "roller blinds Islamabad",
      "zebra blinds Islamabad",
    ],
    image: "/images/window-blinds/window-blinds.jpg",
    imageAlt: "Modern window blinds filtering natural daylight in a contemporary room",
    whatsappMessage:
      "Hello Al Irfan Interiors, I am interested in window blinds (roller, zebra, or vertical blinds). Please share available designs and pricing.",
    designStyles: [
      {
        title: "Roller Blinds",
        copy: "Sleek, minimal fabric blinds available in light-filtering and blackout options for clean, contemporary windows.",
      },
      {
        title: "Zebra Blinds (Day & Night)",
        copy: "Alternating sheer and solid horizontal bands that let you shift smoothly between soft daylight and full privacy.",
      },
      {
        title: "Vertical Blinds",
        copy: "Ideal for wide windows, sliding doors, and commercial offices, offering easy slat rotation to direct glare away from screens.",
      },
      {
        title: "Textured & Patterned Blind Fabrics",
        copy: "Neutral weaves, soft creams, warm greys, and subtle textures that complement wooden flooring and wall finishes.",
      },
    ],
    roomIdeas: [
      {
        room: "Bedroom Blinds",
        copy: "Blackout roller blinds or layered zebra blinds help block harsh morning sunlight and provide dependable night-time privacy.",
      },
      {
        room: "Office Blinds",
        copy: "Light-filtering roller and vertical blinds reduce screen glare while keeping workspaces bright and professional.",
      },
      {
        room: "Living Room Blinds",
        copy: "Zebra blinds and warm neutral roller fabrics soften afternoon heat in Islamabad summers while maintaining a tidy window profile.",
      },
    ],
    guidanceTitle: "Measuring & Choosing Window Blinds",
    guidancePoints: [
      "Decide whether you prefer an inside-recess mount for a flush look or an outside mount to maximize light coverage.",
      "Consider sun exposure: south- and west-facing rooms benefit from denser light-filtering or blackout blind fabrics.",
      "Share your approximate window measurements on WhatsApp so we can discuss fabric options, styles, and quotation details.",
    ],
    gallery: [
      {
        src: "/images/window-blinds/window-blinds1.jpg",
        alt: "Modern roller and zebra window blinds for living rooms in Islamabad",
        label: "Zebra & Roller Blinds",
      },
      {
        src: "/images/window-blinds/window-blinds2.jpg",
        alt: "Clean neutral window blinds providing soft daylight control",
        label: "Daylight Control",
      },
      {
        src: "/images/window-blinds/window-blinds3.jpg",
        alt: "Vertical and office-friendly window blinds for wide glass panels",
        label: "Office & Wide Windows",
      },
      {
        src: "/images/window-blinds/window-blinds4.jpg",
        alt: "Contemporary bedroom window blinds offering privacy and clean lines",
        label: "Bedroom Privacy",
      },
    ],
    faqs: [
      {
        question: "Which blinds are better for a living room: roller blinds or zebra blinds?",
        answer:
          "Zebra blinds are very popular for living rooms because their dual sheer-and-solid stripes let you adjust daylight without raising the blind completely. Roller blinds are ideal if you want a single seamless fabric sheet.",
      },
      {
        question: "Do you offer window blinds suitable for offices in Islamabad and Rawalpindi?",
        answer:
          "Yes, we offer vertical blinds, roller blinds, and zebra blinds in neutral tones well suited to offices, clinics, and commercial spaces.",
      },
      {
        question: "How do I get a price quote for window blinds?",
        answer:
          "Send your approximate window width and height along with your preferred blind style on WhatsApp, and we will share available options and a quotation.",
      },
    ],
    relatedSlugs: ["wallpapers", "wooden-flooring", "wall-paneling"],
    relatedBlogSlugs: [
      "how-to-choose-the-right-window-blinds",
      "interior-decoration-ideas-for-small-bedrooms",
    ],
  },
  {
    slug: "wooden-flooring",
    number: "05",
    title: "Wooden Flooring",
    category: "Flooring",
    heading: "Wooden Flooring in Islamabad & Rawalpindi",
    shortDescription:
      "Laminate and modern wooden flooring designs that bring warmth and timeless style to bedrooms and living rooms.",
    description:
      "Laminate and modern wood-look flooring solutions that add lasting warmth and comfort underfoot.",
    detail:
      "Wooden flooring instantly elevates the atmosphere of a home or office, adding warmth in winter and a clean, refined foundation year-round. At Al Irfan Interiors, we offer laminate flooring and modern wooden floor designs in light oak, warm walnut, and natural timber tones for customers in Islamabad and Rawalpindi.",
    seoTitle: "Wooden Flooring in Islamabad | Laminate & Modern Wood Floor Designs",
    seoDescription:
      "Explore wooden flooring and laminate flooring designs in Islamabad and Rawalpindi at Al Irfan Interiors, G-13/2 near Tallal Chowk. Enquire on WhatsApp for pricing.",
    keywords: [
      "wooden flooring in Islamabad",
      "laminate flooring Islamabad",
      "wooden floor designs",
      "bedroom wooden flooring",
      "wooden flooring Rawalpindi",
    ],
    image: "/images/premium/wood-flooring.webp",
    imageAlt: "Warm oak-tone wooden flooring in a modern residential interior",
    whatsappMessage:
      "Hello Al Irfan Interiors, I am interested in wooden flooring / laminate flooring designs. Please share available shades and quotation details.",
    designStyles: [
      {
        title: "Laminate Wooden Flooring",
        copy: "Interlocking wood-look planks combining natural grain aesthetics with practical everyday durability and straightforward upkeep.",
      },
      {
        title: "Light Oak & Scandinavian Tones",
        copy: "Airy pale wood finishes that reflect natural light and make compact bedrooms and lounges feel more spacious.",
      },
      {
        title: "Warm Walnut & Rich Timber Shades",
        copy: "Deep, classic wood tones that add formality and contrast to drawing rooms, dining areas, and executive offices.",
      },
      {
        title: "Matte Textured Wood Grain",
        copy: "Low-glare embossed finishes that capture the look of real timber while helping conceal everyday dust and footprints.",
      },
    ],
    roomIdeas: [
      {
        room: "Bedroom Flooring Ideas",
        copy: "Warm medium oak or honey-toned laminate flooring feels far more welcoming underfoot than cold tile, especially during Islamabad winters.",
      },
      {
        room: "Living Room Flooring Ideas",
        copy: "Run planks along the longest wall or toward the main natural light source to create an open, seamless flow across seating and dining zones.",
      },
      {
        room: "Home Office & Study Flooring",
        copy: "Pair matte wood-look flooring with protective chair mats and neutral window blinds for a calm, focused workspace.",
      },
    ],
    guidanceTitle: "Installation & Maintenance Tips",
    guidancePoints: [
      "Subfloor preparation matters: a clean, dry, and level base ensures smooth plank alignment and quiet footsteps.",
      "Avoid soaking laminate or wooden floors with excess water; use a dry microfiber mop or a lightly damp cloth for regular cleaning.",
      "Place felt pads under heavy furniture legs to keep the surface looking fresh over time, and contact us on WhatsApp to enquire about area estimates and installation.",
    ],
    gallery: [
      {
        src: "/images/wooden-flooring/wooden-flooring.jpg",
        alt: "Modern wooden laminate flooring installed in a bright residential space",
        label: "Laminate Flooring",
      },
      {
        src: "/images/wooden-flooring/wooden-flooring1.jpg",
        alt: "Warm natural timber tone wooden floor design for living rooms",
        label: "Warm Timber Tone",
      },
      {
        src: "/images/wooden-flooring/wooden-flooring2.jpg",
        alt: "Bedroom wooden flooring finish paired with contemporary decor",
        label: "Bedroom Flooring",
      },
      {
        src: "/images/wooden-flooring/wooden-flooring3.jpg",
        alt: "Textured wood-grain flooring planks for homes and offices in Islamabad",
        label: "Modern Wood Grain",
      },
    ],
    faqs: [
      {
        question: "Is laminate wooden flooring suitable for bedrooms and living rooms in Islamabad?",
        answer:
          "Yes. Laminate flooring is a popular choice for bedrooms, lounges, and offices in Islamabad and Rawalpindi because it offers warmth, attractive wood grain, and easy routine cleaning.",
      },
      {
        question: "How should I clean and maintain wooden laminate flooring?",
        answer:
          "Sweep or vacuum dust regularly and wipe with a slightly damp microfiber mop. Avoid standing water and harsh abrasive cleaners to keep the finish in good condition.",
      },
      {
        question: "How can I get a flooring quotation for my room?",
        answer:
          "Message Al Irfan Interiors on WhatsApp with your room length and width (or approximate square feet), and we will share available wood shades and pricing.",
      },
    ],
    relatedSlugs: ["wall-paneling", "wallpapers", "window-blinds"],
    relatedBlogSlugs: [
      "wooden-flooring-designs-for-modern-homes",
      "modern-wall-paneling-ideas-for-living-rooms",
    ],
  },
  {
    slug: "artificial-grass",
    number: "06",
    title: "Artificial Grass",
    category: "Outdoor Living",
    heading: "Artificial Grass in Islamabad & Rawalpindi",
    shortDescription:
      "Lush, low-maintenance artificial grass for lawns, balconies, rooftops, terraces, and garden decoration.",
    description:
      "Fresh, low-maintenance artificial grass for lawns, balconies, rooftops, terraces, and garden decoration.",
    detail:
      "Enjoy a tidy green outdoor space all year without mowing, watering, or muddy patches. Al Irfan Interiors offers artificial grass options for residential lawns, apartment balconies, rooftop terraces, and decorative garden spaces across Islamabad and Rawalpindi.",
    seoTitle: "Artificial Grass in Islamabad & Rawalpindi | Lawns, Balconies & Rooftops",
    seoDescription:
      "Shop artificial grass in Islamabad and Rawalpindi for lawns, balconies, rooftops, and gardens at Al Irfan Interiors, G-13/2 near Tallal Chowk. Enquire on WhatsApp.",
    keywords: [
      "artificial grass in Islamabad",
      "artificial grass in Rawalpindi",
      "artificial grass for lawns",
      "balcony artificial grass",
      "rooftop artificial grass Islamabad",
    ],
    image: "/images/premium/artificial-grass.webp",
    imageAlt: "Lush green artificial grass installed on a clean outdoor terrace and lawn",
    whatsappMessage:
      "Hello Al Irfan Interiors, I am interested in artificial grass for my lawn, balcony, or rooftop. Please share available options and pricing.",
    designStyles: [
      {
        title: "Artificial Grass for Lawns",
        copy: "Natural-looking green turf designed to keep home lawns neat and inviting through hot summers and winter months.",
      },
      {
        title: "Balcony Artificial Grass",
        copy: "Soft underfoot turf that turns bare concrete apartment or upper-floor balconies into cozy morning tea and seating corners.",
      },
      {
        title: "Rooftop & Terrace Grass",
        copy: "Durable outdoor turf options suited to rooftop lounges, family sitting zones, and open terraces.",
      },
      {
        title: "Garden & Decorative Grass",
        copy: "Versatile turf for pathways, courtyard borders, wall accents, and outdoor play corners.",
      },
    ],
    roomIdeas: [
      {
        room: "Balcony & Terrace Makeovers",
        copy: "Pair artificial grass with potted plants, warm string lights, and compact outdoor chairs for an instant greenery upgrade.",
      },
      {
        room: "Rooftop Sitting Areas",
        copy: "Define a rooftop lounge with artificial grass beside stone tiles or planters to soften hard surfaces and create a welcoming family space.",
      },
      {
        room: "Home Lawns & Courtyards",
        copy: "Use artificial turf in shaded or high-traffic lawn areas where natural grass struggles to grow evenly.",
      },
    ],
    guidanceTitle: "Installation & Care Guidance",
    guidancePoints: [
      "Ensure proper surface drainage on rooftops, balconies, and lawns so rainwater flows away cleanly.",
      "Brush the turf occasionally with a stiff-bristle broom to keep blades upright and remove fallen leaves or dust.",
      "Share your outdoor area measurements and a photo on WhatsApp to enquire about pile options, availability, and installation.",
    ],
    gallery: [
      {
        src: "/images/artificial-grass/modern-lawn-grass.jpg",
        alt: "Modern residential lawn finished with lush green artificial grass in Islamabad",
        label: "Lawn Turf",
      },
      {
        src: "/images/artificial-grass/artificial-grass.jpg",
        alt: "Natural-looking artificial grass for balconies and terraces",
        label: "Balcony Grass",
      },
      {
        src: "/images/artificial-grass/artificial-grass1.jpg",
        alt: "Rooftop artificial grass creating a green outdoor lounge",
        label: "Rooftop Terrace",
      },
      {
        src: "/images/artificial-grass/artificial-grass2.jpg",
        alt: "Decorative artificial grass for garden corners and courtyards",
        label: "Garden Decoration",
      },
      {
        src: "/images/artificial-grass/artificial-grass3.jpg",
        alt: "Close-up texture of soft green outdoor artificial turf",
        label: "Lush Green Pile",
      },
      {
        src: "/images/artificial-grass/artificial-grass4.jpg",
        alt: "Outdoor artificial grass setup for family spaces in Islamabad and Rawalpindi",
        label: "Outdoor Living",
      },
    ],
    faqs: [
      {
        question: "Can artificial grass be installed on concrete balconies and rooftops?",
        answer:
          "Yes. Artificial grass is widely used on tiled or concrete balconies and rooftops in Islamabad and Rawalpindi, provided the surface has proper drainage.",
      },
      {
        question: "How do I clean artificial grass outdoors?",
        answer:
          "Regularly sweep away dust and dry leaves with a broom and rinse lightly with water when needed to keep the turf fresh and clean.",
      },
      {
        question: "How do I request a price quote for artificial grass?",
        answer:
          "Send your approximate area dimensions (length and width) on WhatsApp, and Al Irfan Interiors will guide you on suitable options and pricing.",
      },
    ],
    relatedSlugs: ["wooden-flooring", "window-blinds", "wall-paneling"],
    relatedBlogSlugs: [
      "artificial-grass-ideas-for-balconies-and-rooftops",
    ],
  },
];

export const projectCategories = [
  "All",
  "Living Room",
  "Bedroom",
  "TV Wall Design",
  "Dining Area",
];

// Clearly labeled as Design Inspiration until verified completed customer project photos are added.
// To add completed projects in the future, add new objects below with `type: "completed"`.
export const projects = [
  {
    id: "living-room-feature",
    title: "Contemporary Living Room",
    category: "Living Room",
    type: "inspiration",
    description:
      "Balanced wall finishes, warm wood tones, and soft daylight styling for welcoming everyday living.",
    image: "/images/premium/living-room.webp",
    alt: "Contemporary living room interior design inspiration with warm neutral finishes",
    relatedServiceSlug: "wallpapers",
    relatedServiceLabel: "Wallpapers",
  },
  {
    id: "living-room-lounge",
    title: "Modern Drawing Room Styling",
    category: "Living Room",
    type: "inspiration",
    description:
      "Layered textures combining feature wall accents, framed art, and tailored window treatments.",
    image: "/images/projects/project-living-room.jpg",
    alt: "Modern living room interior inspiration featuring coordinated wall decor and seating",
    relatedServiceSlug: "window-blinds",
    relatedServiceLabel: "Window Blinds",
  },
  {
    id: "bedroom-calm-wall",
    title: "Serene Master Bedroom",
    category: "Bedroom",
    type: "inspiration",
    description:
      "Soft headboard wallpaper paired with calm tones for a restful personal retreat.",
    image: "/images/premium/wallpaper.webp",
    alt: "Bedroom design inspiration featuring refined textured wallpaper behind the bed",
    relatedServiceSlug: "wallpapers",
    relatedServiceLabel: "Wallpapers",
  },
  {
    id: "bedroom-warm-finish",
    title: "Warm Bedroom Sanctuary",
    category: "Bedroom",
    type: "inspiration",
    description:
      "Cozy bedroom concept pairing warm wall textures with natural timber-look flooring.",
    image: "/images/projects/project-bedroom.jpg",
    alt: "Cozy bedroom interior inspiration with warm wall finish and wooden flooring",
    relatedServiceSlug: "wooden-flooring",
    relatedServiceLabel: "Wooden Flooring",
  },
  {
    id: "tv-wall-fluted",
    title: "Fluted TV Feature Wall",
    category: "TV Wall Design",
    type: "inspiration",
    description:
      "Vertical wooden slat paneling with clean architectural lines to frame a modern media unit.",
    image: "/images/premium/wall-paneling.webp",
    alt: "Modern TV wall design inspiration with fluted wooden wall paneling",
    relatedServiceSlug: "wall-paneling",
    relatedServiceLabel: "Wall Paneling",
  },
  {
    id: "tv-wall-modern",
    title: "Contemporary Media Wall",
    category: "TV Wall Design",
    type: "inspiration",
    description:
      "Clean paneling and subtle contrast designed to keep the entertainment area neat and refined.",
    image: "/images/projects/project-tv-wall.jpg",
    alt: "Contemporary TV wall paneling design inspiration for modern lounges",
    relatedServiceSlug: "wall-paneling",
    relatedServiceLabel: "Wall Paneling",
  },
  {
    id: "dining-wood-floor",
    title: "Warm Dining Space",
    category: "Dining Area",
    type: "inspiration",
    description:
      "Timeless wood-look flooring paired with understated wall styling for family gatherings.",
    image: "/images/premium/wood-flooring.webp",
    alt: "Dining area interior inspiration with warm laminate wooden flooring",
    relatedServiceSlug: "wooden-flooring",
    relatedServiceLabel: "Wooden Flooring",
  },
  {
    id: "dining-art-accent",
    title: "Refined Dining Backdrop",
    category: "Dining Area",
    type: "inspiration",
    description:
      "Coordinated wall pictures and textured finishes creating an inviting dining atmosphere.",
    image: "/images/projects/project-dining-room.jpg",
    alt: "Dining room design inspiration with decorative wall finishes and warm lighting",
    relatedServiceSlug: "wall-pictures",
    relatedServiceLabel: "Wall Pictures",
  },
];

export const homeFaqs = [
  {
    question: "Where is Al Irfan Interiors located?",
    answer:
      "Our physical shop is located in G-13/2, Islamabad, Pakistan, near Tallal Chowk. You can visit us to explore designs or message us on WhatsApp before stopping by.",
  },
  {
    question: "Which areas does Al Irfan Interiors serve?",
    answer:
      "We serve residential and commercial customers across Islamabad and Rawalpindi.",
  },
  {
    question: "How do I get pricing for wallpapers, wall paneling, blinds, flooring, or artificial grass?",
    answer:
      "Pricing is provided through quotation based on the design, material, and area dimensions. Message us on WhatsApp at 0333 9118712 with your requirements and approximate measurements to receive a quote.",
  },
  {
    question: "Can I enquire about product availability, installation, and appointments on WhatsApp?",
    answer:
      "Yes. You can contact Irfan Ul Haq and the Al Irfan Interiors team directly on WhatsApp to ask about available designs, pricing, installation enquiries, and shop appointments.",
  },
  {
    question: "What interior furnishing products do you offer?",
    answer:
      "We offer wallpapers, wall paneling (PVC, wooden, fluted, and 3D), decorative wall pictures, window blinds (roller, zebra, and vertical), wooden laminate flooring, and artificial grass.",
  },
];

export function getServiceBySlug(slug) {
  return services.find((service) => service.slug === slug);
}
