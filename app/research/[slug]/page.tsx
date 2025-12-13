import { redirect } from 'next/navigation'

export default function ResearchRedirect({ params }: { params: { slug: string } }) {
  redirect('/')
}
