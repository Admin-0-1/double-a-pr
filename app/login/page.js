import SignInForm from '@/components/SignInForm'

export const metadata = { title: 'Sign in — Double A PR' }
export const dynamic = 'force-dynamic'

export default async function LoginPage({ searchParams }) {
  const params = await searchParams
  return <SignInForm next={params.next} />
}
