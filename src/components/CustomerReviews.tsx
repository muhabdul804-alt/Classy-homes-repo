import { useState } from 'react';

const reviews = [
  { name: 'Alebiosu Abdul-malik', text: 'I love their service', image: '/media/reviews/home-review-01.webp' },
  { name: 'badia fleur', text: "I was in the market looking for a home in Port harcout so I can have a place to stay anytime I'm there for work, I wasted a lot of time being anxious about the whole process because it was really a lot of paperwork and verifications in the process, ultimately I was going nowhere by myself so I decided to find help and asked a colleague living there already and she referred me to Classy Homes who helped me find what was right for me and was perfect for my budget, all in all the place is nice and I'm now enjoying it anytime I go to Port harcout for work or to simply relax and enjoy my new home. I really recommend them", image: '/media/reviews/home-review-02.webp' },
  { name: 'Umar Usman Abubakar', text: "I had a great experience working with them, can't say that for others I've worked with though, so I'm glad I chose to work with them this time around.", image: '/media/reviews/home-review-03.webp' },
] as const;

export const allReviews = 'https://www.google.com/maps/place/CLASSY+HOMES/data=!4m8!3m7!1s0x1069cde8e857480f:0x407b98d533d5580e!8m2!3d4.8485625!4d7.0515625!9m1!1b1!16s%2Fg%2F11_0j91dnt';
const leaveReview = 'https://g.page/r/CQ5Y1TPVmHtAEBM/review';
const aboutReview = 'https://maps.app.goo.gl/mvqEr499wvHGm7FV9';

export function ReviewCard({ review, image }: { review: { name: string; text: string }; image?: string }) {
  return <figure className="border border-line bg-white p-6">{image && <img src={image} alt={'Screenshot of a Google review from ' + review.name} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; }} className="mb-5 max-h-80 w-full object-contain object-left"/>}<p className="text-amber-600"><span aria-hidden="true">★★★★★</span><span className="sr-only">5 out of 5 stars</span></p><blockquote className="mt-4 text-ink-soft">{review.text}</blockquote><figcaption className="mt-4 font-semibold">{review.name}</figcaption><p className="text-sm text-ink-soft">Google review</p></figure>;
}

export function HomeReviews() {
  const [active, setActive] = useState(0);
  const move = (delta: number) => setActive((active + delta + reviews.length) % reviews.length);
  return <div className="mt-8 max-w-3xl"><ReviewCard review={reviews[active]} image={reviews[active].image}/><div className="mt-4 flex items-center gap-4"><button type="button" className="btn-ghost" aria-label="Previous review" onClick={() => move(-1)}>Previous</button><span aria-live="polite">{active + 1} / {reviews.length}</span><button type="button" className="btn-ghost" aria-label="Next review" onClick={() => move(1)}>Next</button></div><div className="mt-6 flex flex-wrap gap-4"><a className="btn-primary" href={allReviews} target="_blank" rel="noopener noreferrer">Read More Customer Reviews</a><a className="btn-ghost" href={leaveReview} target="_blank" rel="noopener noreferrer">Leave a Google Review</a></div></div>;
}

export function AboutReview() {
  return <div className="mt-6"><img src="/media/reviews/about-review.webp" alt="Customer review screenshot" loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; }} className="max-h-96 w-full object-contain object-left"/><a className="btn-ghost inline-block mt-4" href={aboutReview} target="_blank" rel="noopener noreferrer">Read This Review on Google</a></div>;
}
