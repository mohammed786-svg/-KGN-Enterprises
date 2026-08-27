export const business = {
  name: "KGN Enterprises",
  shortName: "KGN",
  monogram: "KGN",
  tagline: "Silica sand mining & processing for foundry and industry",
  subtitle:
    "High-quality graded silica sand — 21+ years of expertise serving casting and alloy industries.",
  owner: "Mr. Hussainsab Gokak",
  phone: "+91 99015 24019",
  phoneDisplay: "+91 99015 24019",
  phoneHref: "tel:+919901524019",
  whatsapp: "919901524019",
  whatsappUrl: "https://wa.me/919901524019",
  email: "Kgnenterprises786@gmail.com",
  emailHref: "mailto:Kgnenterprises786@gmail.com",
  address:
    "KGN Enterprises, Plot No #1, Gat No – 78, Turkewadi Phata, At-Po – Vaitakwadi, Tq- Chandgad, Dist- Kolhapur, Maharashtra – 416507",
  addressShort: "Turkewadi Phata, Vaitakwadi, Kolhapur – 416507",
  plantLocation: "Vaibhav Wadi, Kasarde, Maharashtra",
  plusCode: "V8RV+2XQ",
  city: "Vaitakwadi, Kolhapur, Maharashtra",
  hours: "Mon – Sat: 8:00 AM – 7:00 PM",
  years: "21+",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=V8RV%2B2XQ+Vaitakwadi+Maharashtra",
  mapsEmbed:
    "https://www.google.com/maps?q=V8RV+2XQ+Vaitakwadi+Maharashtra+416507&output=embed",
  overview: `KGN ENTERPRISES is a trusted name in the field of silica sand mining and processing, operating successfully for the past 21 years. Located in Vaibhav Wadi, Kasarde, Maharashtra, our plant specializes in delivering high-quality graded silica sand tailored for industrial and foundry applications.

Founded and managed by Mr. Hussainsab Gokak, KGN Enterprises has built a solid reputation for consistent quality, timely delivery, and long-standing client relationships in the western and southern industrial belts of India.`,
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Products" },
  { href: "/gallery", label: "Videos" },
  { href: "/contact", label: "Contact Us" },
] as const;

export const features = [
  {
    title: "Consistent quality",
    text: "Graded silica sand to foundry standards",
  },
  {
    title: "21+ years",
    text: "Expertise in mining & processing",
  },
  {
    title: "Dry & wet sand",
    text: "Processed for casting & alloy industries",
  },
  {
    title: "Timely dispatch",
    text: "Efficient logistics across western & southern India",
  },
] as const;

export const sandGrades = [
  {
    id: "white-class",
    title: "White class silica sand",
    description:
      "Premium white silica sand meticulously graded for industrial and foundry applications.",
    image: "/images/foundry-sand.jpg",
    tone: "from-[#f8fafc] to-[#e2e8f0]",
  },
  {
    id: "half-white-amber",
    title: "Half white & amber red silica sand",
    description:
      "Half white and amber red grades processed at our modern plant for casting needs.",
    image: "/images/construction-sand.jpg",
    tone: "from-[#fff7ed] to-[#fecaca]",
  },
] as const;

export const gradingSpecs = [
  { grade: "Coarse", afsMin: 30, afsMax: 40, afsLabel: "30 – 40", mid: 35 },
  { grade: "Medium", afsMin: 40, afsMax: 50, afsLabel: "40 – 50", mid: 45 },
  { grade: "Fine", afsMin: 50, afsMax: 65, afsLabel: "50 – 60 & above", mid: 58 },
] as const;

export const materialSpecs = [
  { name: "Clay content", value: "Max 1%", detail: "Maximum clay content" },
  { name: "Moisture (dry)", value: "Nil", detail: "Dry sand moisture" },
  { name: "Moisture (wet)", value: "3% – 4%", detail: "Wet sand moisture" },
] as const;

export const processingPoints = [
  {
    title: "Consistent particle size",
    text: "Controlled grading for reliable AFS performance.",
  },
  {
    title: "Superior finish for casting",
    text: "Sand tailored for high-quality casting surfaces.",
  },
  {
    title: "Quality-controlled processing",
    text: "Modern plant processes for dry and wet sand.",
  },
  {
    title: "Efficient logistics & dispatch",
    text: "Timely supply to foundries and alloy industries.",
  },
] as const;

export const services = [
  {
    id: "white-class",
    title: "White class silica sand",
    description:
      "High-quality white silica sand graded for foundry and industrial use.",
    image: "/images/foundry-sand.jpg",
  },
  {
    id: "half-white-amber",
    title: "Half white & amber red",
    description:
      "Half white and amber red silica sand processed to foundry standards.",
    image: "/images/construction-sand.jpg",
  },
  {
    id: "dry-wet",
    title: "Dry & wet sand supply",
    description:
      "Plant equipped to deliver both dry and wet sand for casting & alloy industries.",
    image: "/images/raw-materials.jpg",
  },
  {
    id: "custom-grading",
    title: "Custom grading",
    description:
      "Coarse, medium and fine AFS grades — custom grading on request.",
    image: "/images/loader-sand.jpg",
  },
] as const;

export const clients = [
  { name: "Aqua Alloys Pvt. Ltd.", place: "Shinoli" },
  { name: "Divya Metals", place: "Shinoli" },
  { name: "Shriram Steel", place: "Shinoli" },
  { name: "Alloy Steel", place: "Belgaum" },
  { name: "Akshay Steel", place: "Belgaum" },
  { name: "Big Casting", place: "Belgaum" },
  { name: "Pragathi Pvt. Ltd.", place: "Shimoga" },
  { name: "Reliance Industries Foundry", place: "Belgaum" },
  { name: "Abhishek Foundry", place: "Belgaum" },
  { name: "Allied Foundry", place: "Belgaum" },
  { name: "Mangal Foundry", place: "Belgaum" },
] as const;

export const videos = [
  {
    src: "/videos/process-01.mp4",
    title: "Plant operations",
    caption: "Silica sand processing at our modern plant",
  },
  {
    src: "/videos/process-02.mp4",
    title: "Material handling",
    caption: "On-site loading and material movement",
  },
  {
    src: "/videos/process-03.mp4",
    title: "Yard & stock",
    caption: "Graded sand stock ready for dispatch",
  },
  {
    src: "/videos/process-04.mp4",
    title: "Processing line",
    caption: "Quality-controlled sand processing",
  },
  {
    src: "/videos/process-05.mp4",
    title: "Site activity",
    caption: "Mining and plant support operations",
  },
  {
    src: "/videos/process-06.mp4",
    title: "Dispatch readiness",
    caption: "Timely supply for industrial clients",
  },
] as const;

export const fleet = [
  { id: "tipper", title: "Tipper truck", image: "/images/tipper.jpg" },
  { id: "tata-tipper", title: "Tata tipper", image: "/images/tata-tipper.jpg" },
  { id: "container", title: "Container truck", image: "/images/container.jpg" },
  { id: "jcb", title: "JCB / loader", image: "/images/jcb.jpg" },
] as const;

export const stats = [
  { value: "21+", label: "Years of expertise" },
  { value: "2", label: "Silica sand grades" },
  { value: "3", label: "AFS grading bands" },
  { value: "11+", label: "Foundry clients" },
] as const;

export const whyUs = [
  {
    title: "Consistent quality & supply",
    text: "Reliable graded silica sand for continuous foundry production.",
  },
  {
    title: "21+ years of expertise",
    text: "Proven mining and processing experience since our founding.",
  },
  {
    title: "Competitive pricing",
    text: "Fair rates without compromising foundry-grade quality.",
  },
  {
    title: "Custom grading on request",
    text: "Coarse, medium and fine AFS grades tailored to your needs.",
  },
  {
    title: "Wide industry trust",
    text: "Serving casting and alloy companies across western & southern India.",
  },
] as const;

export const gallery = [
  "/images/hero.jpg",
  "/images/foundry-sand.jpg",
  "/images/construction-sand.jpg",
  "/images/raw-materials.jpg",
  "/images/loader-sand.jpg",
  "/images/jcb.jpg",
] as const;

export function buildEnquiryMessage(payload: {
  name: string;
  phone: string;
  service?: string;
  message?: string;
}) {
  const lines = [
    `Hello ${business.name},`,
    `I would like to enquire about silica sand supply.`,
    "",
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
  ];
  if (payload.service) lines.push(`Product: ${payload.service}`);
  if (payload.message) lines.push(`Message: ${payload.message}`);
  return lines.join("\n");
}
