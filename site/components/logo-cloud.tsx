import { InfiniteSlider } from '@/components/motion-primitives/infinite-slider'
import { ProgressiveBlur } from '@/components/motion-primitives/progressive-blur'
import { WhatsApp } from '@/components/ui/svgs/whatsapp'
import { Google } from '@/components/ui/svgs/google'
import { VercelFull } from '@/components/ui/svgs/vercel'
import { Zapier } from '@/components/ui/svgs/zapier'
import { Stripe } from '@/components/ui/svgs/stripe'
import { GHL } from '@/components/ui/svgs/ghl'
import { Meta } from '@/components/ui/svgs/meta'

export const LogoCloud = () => {
    return (
        <section className="pb-16 md:pb-32">
            <div className="group relative mx-auto max-w-6xl px-6">
                <div className="flex flex-col items-center md:flex-row">
                    <div
                        className="inline md:max-w-44 md:border-r md:pr-6"
                        style={{ borderColor: '#1E2C31' }}
                    >
                        <p className="text-end text-sm" style={{ color: '#686875' }}>
                            Works with the tools clinics use
                        </p>
                    </div>
                    <div className="relative py-6 md:w-[calc(100%-11rem)]" style={{ fill: '#C8C8D0', color: '#C8C8D0' }}>
                        <InfiniteSlider speedOnHover={20} speed={40} gap={112}>
                            <WhatsApp height={22} width={22} />
                            <Google height={22} width={22} />
                            <GHL height={22} width={120} />
                            <Zapier height={22} width={80} />
                            <Stripe height={22} width={60} />
                            <Meta height={18} width={72} />
                            <VercelFull height={18} width={80} />
                            <WhatsApp height={22} width={22} />
                            <Google height={22} width={22} />
                            <Zapier height={22} width={80} />
                        </InfiniteSlider>

                        <div
                            aria-hidden
                            className="absolute inset-y-0 left-0 w-20"
                            style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.9), transparent)' }}
                        />
                        <div
                            aria-hidden
                            className="absolute inset-y-0 right-0 w-20"
                            style={{ background: 'linear-gradient(to left, rgba(0,0,0,0.9), transparent)' }}
                        />
                        <ProgressiveBlur
                            className="pointer-events-none absolute left-0 top-0 h-full w-20"
                            direction="left"
                            blurIntensity={1}
                        />
                        <ProgressiveBlur
                            className="pointer-events-none absolute right-0 top-0 h-full w-20"
                            direction="right"
                            blurIntensity={1}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

