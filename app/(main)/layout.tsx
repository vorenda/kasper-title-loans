import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { services, states, businessInfo } from '@/lib/data'

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Header
        services={services}
        states={states}
        businessName={businessInfo.name}
        phone={businessInfo.phone}
      />
      <main>{children}</main>
      <Footer
        services={services}
        states={states}
        businessName={businessInfo.name}
        phone={businessInfo.phone}
        email={businessInfo.email}
      />
    </>
  )
}
