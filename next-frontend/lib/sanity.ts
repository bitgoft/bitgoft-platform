import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: 'q6swyzqb', // <--- کد خود را اینجا بگذارید
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false, // برای تست false میگذاریم تا تغییرات را سریع ببینیم
})

// ابزار کمکی برای نمایش عکس‌ها
const builder = imageUrlBuilder(client)
export function urlFor(source: any) {
  return builder.image(source)
}