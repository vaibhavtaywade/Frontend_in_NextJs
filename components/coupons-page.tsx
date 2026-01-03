"use client"
import { Search, History, Heart, User, Menu, Compass } from "lucide-react"
import type React from "react"

import { Button } from "@/components/ui/button"
import { toast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { CouponCard } from "./coupon-card"
import { NavButton } from "./nav-button"
import { useState, useEffect, useRef } from "react"

export function CouponsPage() {
  const [activeTab, setActiveTab] = useState("coupons")
  const [isLoggedIn, setIsLoggedIn] = useState(false) // added login state to toggle Profile/Sign In label
  const couponsRef = useRef<HTMLDivElement>(null)
  const giftcardsRef = useRef<HTMLDivElement>(null)
  const paymentRef = useRef<HTMLDivElement>(null)

  const handleAction = (label: string) => {
    toast({
      title: "Success!",
      description: `${label} has been processed successfully.`,
    })
  }

  const scrollToSection = (sectionId: string) => {
    const refs: Record<string, React.RefObject<HTMLDivElement | null>> = {
      coupons: couponsRef,
      giftcards: giftcardsRef,
      payment: paymentRef,
    }

    const targetRef = refs[sectionId]
    if (targetRef?.current) {
      const yOffset = -130
      const y = targetRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: "smooth" })
      setActiveTab(sectionId)
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { id: "coupons", ref: couponsRef },
        { id: "giftcards", ref: giftcardsRef },
        { id: "payment", ref: paymentRef },
      ]

      for (const section of [...sections].reverse()) {
        if (section.ref.current) {
          const rect = section.ref.current.getBoundingClientRect()
          if (rect.top <= 160) {
            setActiveTab(section.id)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="mx-auto max-w-md bg-white min-h-screen shadow-xl relative">
      <Toaster />

      <div className="sticky top-0 z-40 bg-white border-b border-neutral-100">
        <header className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-[#8B4513]"
            >
              <path
                d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9 22V12H15V22"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-serif font-bold tracking-[0.2em] text-lg text-[#8B4513]">SPACEZ</span>
          </div>
          <Button variant="ghost" size="icon" className="text-neutral-600">
            <Menu className="w-6 h-6" />
          </Button>
        </header>

        <div className="px-6 pb-2">
          <h1 className="text-xl font-bold text-neutral-900">Offers</h1>
          <p className="text-[11px] text-neutral-500 mt-0.5">
            {activeTab === "payment"
              ? "Book directly with us to get exclusive benefits"
              : "Sign in to unlock exclusive additional rewards"}
          </p>
        </div>

        <div className="px-6">
          <div className="flex gap-8 h-12 overflow-x-auto no-scrollbar relative">
            {[
              { id: "coupons", label: "Coupons" },
              { id: "giftcards", label: "Giftcards" },
              { id: "payment", label: "Payment Offers" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => scrollToSection(tab.id)}
                className={`whitespace-nowrap px-0 py-3 text-[11px] font-bold border-b-2 transition-all outline-none relative ${
                  activeTab === tab.id ? "border-neutral-900 text-neutral-900" : "border-transparent text-neutral-400"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="pb-24">
        <div className="px-6 pt-6">
          <Button
            className="w-full bg-[#B36B3F] hover:bg-[#965a35] text-white py-6 rounded-md font-medium text-sm transition-all"
            onClick={() => {
              setIsLoggedIn(true)
              handleAction("Signed In")
            }}
          >
            Sign in
          </Button>
        </div>

        <div className="mt-8 space-y-12">
          {/* Coupons Section */}
          <section id="coupons" ref={couponsRef} className="px-6 scroll-mt-48">
            <h2 className="text-sm font-bold text-neutral-800 mb-6">Sitewide coupons:</h2>
            <div className="space-y-6">
              <CouponCard
                code="LONGSTAY"
                value="₹1,500"
                accentColor="bg-[#B36B3F]"
                description="15% off when you book for 5 days or more and 20% off when you book for 30 days or more."
                onAction={() => handleAction("Coupon copied")}
              />
              <CouponCard
                code="EARLYBIRD"
                value="₹3,000"
                accentColor="bg-[#B36B3F]"
                description="15% off when you book for 5 days or more and 20% off when you book for 30 days or more."
                onAction={() => handleAction("Coupon copied")}
              />
              <CouponCard
                code="RUSHDEAL"
                value="Flat 10%"
                accentColor="bg-[#B36B3F]"
                description="15% off when you book for 5 days or more and 20% off when you book for 30 days or more."
                onAction={() => handleAction("Coupon copied")}
              />
            </div>

            <div className="mt-12">
              <h2 className="text-sm font-bold text-neutral-800 mb-6">Bonus gift cards:</h2>
              <div className="bg-[#FFFAF5] rounded-lg p-6 border border-[#F5E6D3] flex flex-col items-center gap-4 relative overflow-hidden">
                <div className="flex items-center justify-between w-full relative z-10">
                  <div className="max-w-[150px]">
                    <p className="text-[11px] font-bold text-[#8B4513] mb-1">Assured vouchers up to</p>
                    <div className="flex items-center gap-1">
                      <span className="text-xl font-bold text-[#8B4513]">₹1000</span>
                      <span className="text-xl">✨</span>
                    </div>
                    <p className="text-[10px] text-neutral-500 mt-1">of trending brands</p>
                  </div>
                  <div className="relative h-16 w-24">
                    <div className="absolute top-0 right-0 bg-[#F97316] text-white text-[8px] px-2 py-1.5 rounded shadow-sm font-bold rotate-[-4deg] border border-white/20">
                      ₹400 Gift card
                    </div>
                    <div className="absolute bottom-0 left-0 bg-[#2563EB] text-white text-[8px] px-2 py-1.5 rounded shadow-sm font-bold rotate-[4deg] border border-white/20">
                      ₹500 Gift card
                    </div>
                  </div>
                </div>
                <Button
                  className="w-full bg-[#B36B3F] hover:bg-[#965a35] text-white rounded-md py-6 mt-2 font-medium text-sm"
                  onClick={() => handleAction("Gift cards claimed")}
                >
                  Claim gift cards »
                </Button>
              </div>
            </div>

            <div className="mt-12">
              <h2 className="text-sm font-bold text-neutral-800 mb-6">Payment offers:</h2>
              <div className="bg-[#FFFAF5] rounded-lg p-6 border border-[#F5E6D3] relative overflow-hidden flex items-center gap-4">
                <div className="flex-1">
                  <p className="text-[11px] text-[#8B4513] mb-1">Save more on your bookings</p>
                  <h3 className="text-lg font-bold text-[#8B4513] leading-tight mb-0.5">upto 15% Off</h3>
                  <p className="text-[10px] text-neutral-500 mb-4">on select payment methods</p>
                </div>
                <div className="w-20 h-20 relative">
                  <img src="/phone-and-credit-card-illustration.jpg" alt="Offers" className="object-contain" />
                </div>
              </div>
              <Button
                className="w-full bg-[#B36B3F] hover:bg-[#965a35] text-white rounded-md py-6 mt-4 font-medium text-sm"
                onClick={() => handleAction("Offers unlocked")}
              >
                Unlock offers »
              </Button>
            </div>
          </section>

          {/* Giftcards Section - "Bonus gift cards: Collect multiple of these" from Image 4 */}
          <section id="giftcards" ref={giftcardsRef} className="px-6 scroll-mt-48 pt-4">
            <div className="mb-8">
              <h2 className="text-sm font-bold text-neutral-800 mb-1">Bonus gift cards:</h2>
              <p className="text-[10px] text-neutral-500">Collect multiple of these</p>
            </div>
            <div className="space-y-6">
              <CouponCard
                code="MYNTRA"
                value="₹1500"
                accentColor="bg-[#D81B60]"
                description="Get this gift voucher on booking above ₹2000"
                onAction={() => handleAction("Myntra voucher collected")}
                actionLabel="Collect"
                logo={
                  <div className="w-8 h-8 flex items-center justify-center bg-white rounded-sm overflow-hidden">
                    <img src="/myntra-logo.jpg" alt="Myntra" className="w-6 h-6 object-contain" />
                  </div>
                }
              />
              <CouponCard
                code="HAMMER"
                value="₹1000"
                accentColor="bg-black"
                description="Get this gift voucher on booking above ₹1500"
                onAction={() => handleAction("Hammer voucher collected")}
                actionLabel="Collect"
                logo={
                  <div className="w-8 h-8 flex items-center justify-center bg-black rounded-sm overflow-hidden p-1">
                    <span className="text-[6px] text-white font-bold leading-none text-center">HAMMER</span>
                  </div>
                }
              />
            </div>
          </section>

          {/* Payment Offers Section from Image 3 & 4 */}
          <section id="payment" ref={paymentRef} className="px-6 scroll-mt-48 pt-4">
            <h2 className="text-sm font-bold text-neutral-800 mb-6">Payment offers:</h2>
            <div className="flex border border-neutral-100 rounded-lg overflow-hidden bg-white shadow-sm">
              <div className="bg-[#2563EB] w-14 flex items-center justify-center p-2 relative overflow-hidden shrink-0">
                <div className="absolute top-0 bottom-0 right-0 w-2 flex flex-col justify-around py-0.5">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div key={i} className="w-3 h-3 rounded-full bg-white -mr-1.5" />
                  ))}
                </div>
                <span className="text-white font-bold whitespace-nowrap -rotate-90 text-lg tracking-wide">10% OFF</span>
              </div>
              <div className="flex-1 p-5 pl-4 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 flex items-center justify-center bg-white border border-neutral-100 rounded-sm">
                    <div className="w-6 h-6 border-2 border-[#E11D48] flex items-center justify-center">
                      <div className="w-3 h-3 bg-[#004D99]" />
                    </div>
                  </div>
                  <h3 className="font-bold text-[13px] text-neutral-900 tracking-tight">HDFC BANK</h3>
                </div>
                <p className="text-[11px] text-neutral-500 mb-4">Get 10% off on booking above ₹1500</p>
                <button className="text-[11px] font-bold text-neutral-900 border-b border-neutral-900 w-fit pb-0.5 self-start">
                  Read more
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-neutral-100 px-6 py-3 flex justify-between items-center z-50">
        <NavButton icon={<Search className="w-5 h-5" />} label="Explore" />
        <NavButton icon={<History className="w-5 h-5" />} label="Offers" active />
        <NavButton icon={<Compass className="w-5 h-5" />} label="Bookings" />
        <NavButton icon={<Heart className="w-5 h-5" />} label="Wishlist" />
        <NavButton icon={<User className="w-5 h-5" />} label={isLoggedIn ? "Profile" : "Sign In"} />
      </nav>
    </div>
  )
}
