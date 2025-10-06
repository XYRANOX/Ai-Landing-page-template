import React from "react"

const testimonials = [
    {
        name: "Sarah Johnson",
        role: "Product Designer",
        feedback:
            "This AI tool completely transformed my workflow. The results are fast, creative, and beyond expectations.",
        image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
        name: "David Kim",
        role: "Developer",
        feedback:
            "Integration was seamless — I had it running with my app in less than an hour. Amazing support too!",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
        name: "Emily Carter",
        role: "Marketing Strategist",
        feedback:
            "The generated visuals and text are top-notch. It’s like having an entire creative team powered by AI.",
        image: "https://randomuser.me/api/portraits/women/45.jpg",
    },
]

const TestimonialsSection = () => {
    return (
        <section className="w-full py-24 px-4 sm:px-6 lg:px-8 col-center gap-16 bg-[#050015]/60">
            <div className="text-center">
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                    What Our Users Say
                </h2>
                <p className="text-white/70 max-w-2xl mx-auto">
                    See how creators and professionals are using our AI tools to make their ideas real.
                </p>
            </div>

            <div className="relative grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-5xl">

                {/* Vertical dividers for larger screens */}
                <div className="hidden sm:block absolute top-0 bottom-0 sm:left-1/2 lg:left-[33.33%] w-[2px] bg-gradient-to-b from-transparent via-green-500 to-transparent"></div>
                <div className="hidden lg:block absolute top-0 bottom-0 left-[66.66%] w-[2px] bg-gradient-to-b from-transparent via-green-500 to-transparent"></div>

                {testimonials.map((t, i) => (
                    <div
                        key={i}
                        className="w-full col gap-6 justify-between border border-white/10 rounded-xl sm:border-none p-4"
                    >
                        <p className="text-white/70 text-md">{t.feedback}</p>

                        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent" />

                        <div className="flex items-center justify-start gap-2">
                            <img
                                src={t.image}
                                alt={t.name}
                                className="w-16 h-16 rounded-full border-2 border-green-500"
                            />
                            <div className="col">
                                <h3 className="text-white font-semibold">{t.name}</h3>
                                <span className="text-white/50 text-xs">{t.role}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </section>
    )
}

export default TestimonialsSection
