import LoginForm from '@/components/LoginForm'

export const metadata = { title: 'Sign in — Shiko PR' }
export const dynamic = 'force-dynamic'

export default function LoginPage({ searchParams }) {
  return <LoginForm next={searchParams.next} />
}
